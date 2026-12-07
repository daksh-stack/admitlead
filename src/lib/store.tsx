/**
 * AdmitAI — app store (frontend-only demo).
 *
 * State lives in React context + useReducer and is persisted to
 * localStorage under key `admitai-demo-v1`, so the demo feels working
 * across page reloads (stage moves, bookings, notes, KB edits all stick).
 *
 * UPGRADE PATH: this is the seam where a real backend plugs in. Replace
 * the reducer's persistence with API calls (GET/POST/PATCH) against the
 * same state shape — pages only ever call `useStore()` actions, so they
 * do not need to change. See README "How to upgrade to real backend".
 */
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  type ReactNode,
} from 'react';
import {
  batches,
  conversations,
  counselors,
  courses,
  demoBookings,
  demoSlots,
  faqs,
  faculty,
  institute,
  leads,
  sequences,
  timelineEvents,
} from '../data/sampleData';
import type {
  Batch,
  ChatMessage,
  Conversation,
  ContentDraft,
  Counselor,
  Course,
  DemoBooking,
  DemoSlot,
  DemoStatus,
  Faq,
  Faculty,
  Lead,
  PipelineStage,
  Sequence,
  TimelineEvent,
} from '../types';

export const STORAGE_KEY = 'admitai-demo-v1';

export interface AppState {
  leads: Lead[];
  conversations: Conversation[];
  demoBookings: DemoBooking[];
  demoSlots: DemoSlot[];
  courses: Course[];
  batches: Batch[];
  faculty: Faculty[];
  faqs: Faq[];
  sequences: Sequence[];
  counselors: Counselor[];
  timeline: TimelineEvent[];
  contentDrafts: ContentDraft[];
}

const seedState = (): AppState => ({
  leads,
  conversations,
  demoBookings,
  demoSlots,
  courses,
  batches,
  faculty,
  faqs,
  sequences,
  counselors,
  timeline: timelineEvents,
  contentDrafts: [],
});

const loadState = (): AppState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw) as AppState;
    // Guard against stale shapes from an older demo build.
    if (!parsed.leads || !parsed.conversations) return seedState();
    return { ...seedState(), ...parsed };
  } catch {
    return seedState();
  }
};

// ---------------------------------------------------------------------------
// Actions
// ---------------------------------------------------------------------------
export type Action =
  | { type: 'UPDATE_LEAD_STAGE'; leadId: string; stage: PipelineStage; actor?: string }
  | { type: 'UPDATE_LEAD_SCORE'; leadId: string; delta: number; signals: string[] }
  | { type: 'ADD_NOTE'; leadId: string; note: string; actor?: string }
  | { type: 'ADD_MESSAGE'; conversationId: string; message: ChatMessage }
  | { type: 'BOOK_DEMO'; booking: DemoBooking }
  | { type: 'SET_DEMO_STATUS'; bookingId: string; status: DemoStatus }
  | { type: 'ASSIGN_COUNSELOR'; leadId: string; counselorId: string }
  | { type: 'TOGGLE_SEQUENCE'; sequenceId: string }
  | { type: 'CLONE_SEQUENCE'; sequenceId: string }
  | { type: 'UPDATE_FAQ'; faqId: string; patch: Partial<Faq> }
  | { type: 'UPDATE_COURSE'; courseId: string; patch: Partial<Course> }
  | { type: 'ADD_LEAD'; lead: Lead; conversation?: Conversation }
  | { type: 'SET_HANDLED_BY'; conversationId: string; handledBy: 'ai' | 'human' }
  | { type: 'SET_OPTED_OUT'; leadId: string }
  | { type: 'MARK_READ'; conversationId: string }
  | { type: 'ADD_CONTENT_DRAFT'; draft: ContentDraft }
  | { type: 'SET_CONTENT_DRAFT_STATUS'; id: string; status: ContentDraft['status'] }
  | { type: 'RESET_DEMO' };

const categoryForScore = (score: number, stage: PipelineStage): Lead['category'] => {
  if (stage === 'Enrolled') return 'Hot';
  if (stage === 'Lost') return 'Lost';
  if (stage === 'Invalid') return 'Invalid';
  if (score >= 75) return 'Hot';
  if (score >= 45) return 'Warm';
  return 'Cold';
};

const log = (state: AppState, leadId: string, actor: string, text: string): TimelineEvent[] => [
  ...state.timeline,
  {
    id: `t-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    leadId,
    time: new Date().toISOString(),
    actor,
    text,
  },
];

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'UPDATE_LEAD_STAGE': {
      const lead = state.leads.find((l) => l.id === action.leadId);
      if (!lead) return state;
      return {
        ...state,
        leads: state.leads.map((l) =>
          l.id === action.leadId
            ? { ...l, stage: action.stage, category: categoryForScore(l.score, action.stage), lastActivityAt: new Date().toISOString().slice(0, 10) }
            : l,
        ),
        timeline: log(state, action.leadId, action.actor ?? 'Counselor', `Stage changed: ${lead.stage} → ${action.stage}.`),
      };
    }
    case 'UPDATE_LEAD_SCORE': {
      const lead = state.leads.find((l) => l.id === action.leadId);
      if (!lead) return state;
      const score = Math.max(0, Math.min(100, lead.score + action.delta));
      return {
        ...state,
        leads: state.leads.map((l) =>
          l.id === action.leadId
            ? { ...l, score, category: categoryForScore(score, l.stage), scoreSignals: [...new Set([...l.scoreSignals, ...action.signals])] }
            : l,
        ),
      };
    }
    case 'ADD_NOTE': {
      return {
        ...state,
        leads: state.leads.map((l) =>
          l.id === action.leadId ? { ...l, notes: [...l.notes, action.note] } : l,
        ),
        timeline: log(state, action.leadId, action.actor ?? 'Counselor', `Note added: ${action.note}`),
      };
    }
    case 'ADD_MESSAGE': {
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId
            ? {
                ...c,
                messages: [...c.messages, action.message],
                lastMessageAt: action.message.time,
                unread: action.message.sender === 'parent' ? c.unread + 1 : c.unread,
              }
            : c,
        ),
      };
    }
    case 'BOOK_DEMO': {
      return {
        ...state,
        demoBookings: [...state.demoBookings, action.booking],
        demoSlots: state.demoSlots.map((s) =>
          s.id === action.booking.slotId ? { ...s, booked: s.booked + 1 } : s,
        ),
        leads: state.leads.map((l) =>
          l.id === action.booking.leadId
            ? { ...l, stage: 'Demo booked', category: categoryForScore(l.score, 'Demo booked') }
            : l,
        ),
        timeline: log(state, action.booking.leadId, 'AdmitAI', `Demo booked — ${action.booking.date}, ${action.booking.time} (${action.booking.mode}).`),
      };
    }
    case 'SET_DEMO_STATUS': {
      const booking = state.demoBookings.find((b) => b.id === action.bookingId);
      if (!booking) return state;
      const extra =
        action.status === 'Attended'
          ? { scoreDelta: 30, signal: 'Attended demo class (+30)' }
          : { scoreDelta: 0, signal: '' };
      return {
        ...state,
        demoBookings: state.demoBookings.map((b) =>
          b.id === action.bookingId ? { ...b, status: action.status } : b,
        ),
        leads: state.leads.map((l) => {
          if (l.id !== booking.leadId) return l;
          const score = Math.max(0, Math.min(100, l.score + extra.scoreDelta));
          return {
            ...l,
            stage: action.status === 'Attended' ? 'Demo attended' : l.stage,
            score,
            category: categoryForScore(score, action.status === 'Attended' ? 'Demo attended' : l.stage),
            scoreSignals: extra.signal ? [...new Set([...l.scoreSignals, extra.signal])] : l.scoreSignals,
          };
        }),
        timeline: log(state, booking.leadId, 'Counselor', `Demo marked ${action.status} (${booking.date}, ${booking.time}).`),
      };
    }
    case 'ASSIGN_COUNSELOR': {
      return {
        ...state,
        leads: state.leads.map((l) =>
          l.id === action.leadId ? { ...l, counselorId: action.counselorId } : l,
        ),
        timeline: log(state, action.leadId, 'Manager', `Assigned to counselor.`),
      };
    }
    case 'TOGGLE_SEQUENCE': {
      return {
        ...state,
        sequences: state.sequences.map((s) =>
          s.id === action.sequenceId ? { ...s, active: !s.active } : s,
        ),
      };
    }
    case 'CLONE_SEQUENCE': {
      const seq = state.sequences.find((s) => s.id === action.sequenceId);
      if (!seq) return state;
      const copy: Sequence = {
        ...seq,
        id: `seq-${Date.now()}`,
        name: `${seq.name} (Copy)`,
        active: false,
        enrolledLeads: 0,
        steps: seq.steps.map((st) => ({ ...st, id: `${st.id}-copy-${Date.now()}` })),
      };
      return { ...state, sequences: [...state.sequences, copy] };
    }
    case 'UPDATE_FAQ': {
      return {
        ...state,
        faqs: state.faqs.map((f) => (f.id === action.faqId ? { ...f, ...action.patch } : f)),
      };
    }
    case 'UPDATE_COURSE': {
      return {
        ...state,
        courses: state.courses.map((c) => (c.id === action.courseId ? { ...c, ...action.patch } : c)),
      };
    }
    case 'ADD_LEAD': {
      return {
        ...state,
        leads: [action.lead, ...state.leads],
        conversations: action.conversation
          ? [action.conversation, ...state.conversations]
          : state.conversations,
        timeline: log(state, action.lead.id, 'AdmitAI', `Lead created via ${action.lead.source} (${action.lead.campaign}).`),
      };
    }
    case 'SET_HANDLED_BY': {
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId ? { ...c, handledBy: action.handledBy } : c,
        ),
      };
    }
    case 'SET_OPTED_OUT': {
      return {
        ...state,
        leads: state.leads.map((l) =>
          l.id === action.leadId
            ? { ...l, optedOut: true, consent: 'Opted out', category: 'Lost', stage: 'Lost' }
            : l,
        ),
        timeline: log(state, action.leadId, 'System', 'Parent replied STOP. Opted out — all automated messaging stopped immediately.'),
      };
    }
    case 'MARK_READ': {
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.conversationId ? { ...c, unread: 0 } : c,
        ),
      };
    }
    case 'ADD_CONTENT_DRAFT': {
      return { ...state, contentDrafts: [action.draft, ...state.contentDrafts] };
    }
    case 'SET_CONTENT_DRAFT_STATUS': {
      return {
        ...state,
        contentDrafts: state.contentDrafts.map((d) =>
          d.id === action.id ? { ...d, status: action.status } : d,
        ),
      };
    }
    case 'RESET_DEMO': {
      localStorage.removeItem(STORAGE_KEY);
      return seedState();
    }
    default:
      return state;
  }
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------
interface StoreContextValue {
  state: AppState;
  dispatch: React.Dispatch<Action>;
  institute: typeof institute;
  resetDemo: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage full/unavailable — demo keeps working in memory.
    }
  }, [state]);

  const value = useMemo<StoreContextValue>(
    () => ({
      state,
      dispatch,
      institute,
      resetDemo: () => dispatch({ type: 'RESET_DEMO' }),
    }),
    [state],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside <StoreProvider>');
  return ctx;
}
