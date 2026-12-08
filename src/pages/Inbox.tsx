/**
 * Inbox — WhatsApp conversations + Try-the-AI demo chat (frontend-only).
 *
 * No backend, no real WhatsApp. The "AI" is the RULE-BASED simulated
 * engine in src/lib/aiEngine.ts — every AI message is labelled
 * "AdmitAI (simulated)" and carries its knowledge-base source citation.
 */
import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  AtSign,
  Bot,
  Globe,
  Mail,
  MessageCircle,
  MessageSquareText,
  PhoneMissed,
  RotateCcw,
  Search,
  Send,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../lib/store';
import { generateReply } from '../lib/aiEngine';
import type { Qualification } from '../lib/aiEngine';
import { Btn, SampleTag, Ticks } from '../components/ui';
import { counselorName } from '../data/sampleData';
import { getSignals, intelligenceProfile, nextBestAction } from '../lib/intelligence';
import type { ChatMessage, ClassLevel, Conversation, CourseName, DemoSlot, Lead } from '../types';

type ChannelName = 'WhatsApp' | 'Website chat' | 'Instagram DM' | 'Email' | 'Voice (missed call)';

const CHANNEL_FILTERS: Array<'All' | ChannelName> = [
  'All',
  'WhatsApp',
  'Website chat',
  'Instagram DM',
  'Email',
  'Voice (missed call)',
];

/** Conversation.channel is optional in the contract — absent means WhatsApp. */
const channelOf = (c: Conversation): ChannelName =>
  ((c as Conversation & { channel?: ChannelName }).channel ?? 'WhatsApp') as ChannelName;

function ChannelIcon({ channel, size = 11 }: { channel: ChannelName; size?: number }) {
  switch (channel) {
    case 'Website chat':
      return <Globe size={size} />;
    case 'Instagram DM':
      return <AtSign size={size} />;
    case 'Email':
      return <Mail size={size} />;
    case 'Voice (missed call)':
      return <PhoneMissed size={size} />;
    default:
      return <MessageCircle size={size} />;
  }
}

function ChannelChip({ channel }: { channel: ChannelName }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
      <ChannelIcon channel={channel} />
      {channel}
    </span>
  );
}

const makeId = () => `m-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const formatTime = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ''
    : d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
};

const formatSlotDate = (iso: string) => {
  const d = new Date(`${iso}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
};

const QUICK_REPLIES = [
  { label: 'Share fee details', text: 'Could you please share the fee details for the course?' },
  { label: 'Book a demo slot', text: 'I would like to book a free demo class. What slots are available?' },
  { label: 'Share batch timings', text: 'Could you please share the batch timings?' },
];

const TRY_AI_GREETING: ChatMessage = {
  id: 'm-try-greeting',
  conversationId: 'try-ai',
  sender: 'ai',
  direction: 'outbound',
  text: 'Namaste! 🙏 I am AdmitAI (simulated), the admissions assistant for Apex NEET Academy, Indore. I can help with courses, batches, fees, faculty and booking a free demo class. To start — which course is the student preparing for: NEET UG, JEE, or a Dropper batch?',
  time: new Date().toISOString(),
  status: 'delivered',
  source: 'Qualification flow — greeting',
};

/** Local Try-the-AI message: a store message plus the slot offer attached to it. */
type TryMessage = ChatMessage & { slots?: DemoSlot[]; scoreSignals?: string[] };

function ChatBubble({
  msg,
  counselorLabel,
  slots,
  onBookSlot,
}: {
  msg: ChatMessage;
  counselorLabel: string;
  slots?: DemoSlot[];
  onBookSlot?: (slot: DemoSlot) => void;
}) {
  const inbound = msg.direction === 'inbound';
  const senderLabel =
    msg.sender === 'ai'
      ? 'AdmitAI (simulated)'
      : msg.sender === 'counselor'
        ? counselorLabel
        : 'Parent';
  return (
    <div className={`flex ${inbound ? 'justify-start' : 'justify-end'}`}>
      <div
        className={`max-w-[75%] rounded-xl px-3.5 py-2.5 shadow-sm ${
          inbound ? 'rounded-tl-none bg-white' : 'rounded-tr-none bg-emerald-100'
        }`}
      >
        <p className="mb-0.5 text-[11px] font-semibold text-emerald-700">
          {msg.sender === 'ai' && <Bot size={11} className="mr-1 inline" />}
          {senderLabel}
        </p>
        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-800">{msg.text}</p>
        {msg.sender === 'ai' && msg.source && (
          <p className="mt-1 text-[11px] text-slate-400">Source: {msg.source}</p>
        )}
        <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-slate-400">
          {formatTime(msg.time)}
          {!inbound && <Ticks status={msg.status} />}
        </p>
        {slots && slots.length > 0 && onBookSlot && (
          <div className="mt-2 flex flex-wrap gap-1.5 border-t border-emerald-200 pt-2">
            {slots.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={() => onBookSlot(slot)}
                className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-emerald-700"
              >
                {formatSlotDate(slot.date)} · {slot.time} · {slot.mode}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Inbox() {
  const [mode, setMode] = useState<'counselor' | 'try'>('counselor');

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-semibold tracking-tight text-slate-900">
            <MessageSquareText size={22} className="text-emerald-600" />
            Omnichannel Inbox
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Parent conversations across WhatsApp, website chat, Instagram, email and voice —
            handled by AdmitAI (simulated) — or try the AI yourself.
          </p>
        </div>
        <SampleTag>Sample data · Simulated WhatsApp</SampleTag>
      </div>

      {/* Mode tabs */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setMode('counselor')}
          className={`h-10 rounded-lg px-4 text-sm font-medium transition ${
            mode === 'counselor'
              ? 'bg-slate-900 text-white'
              : 'bg-white text-slate-600 ring-1 ring-inset ring-slate-300 hover:bg-slate-50'
          }`}
        >
          Counselor inbox
        </button>
        <button
          type="button"
          onClick={() => setMode('try')}
          className={`inline-flex h-10 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition ${
            mode === 'try'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-emerald-600 text-white opacity-80 hover:opacity-100'
          }`}
        >
          <Sparkles size={15} />
          Try the AI — chat as a parent
        </button>
      </div>

      {mode === 'counselor' ? <CounselorInbox /> : <TryAiChat />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Counselor inbox
// ---------------------------------------------------------------------------
function CounselorInbox() {
  const { state, dispatch } = useStore();
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState<'All' | ChannelName>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [simInput, setSimInput] = useState('');
  const [counselorInput, setCounselorInput] = useState('');
  const [humanHint, setHumanHint] = useState(false);
  const [aiTyping, setAiTyping] = useState(false);
  const [slotOffers, setSlotOffers] = useState<Record<string, DemoSlot[]>>({});
  const [escalations, setEscalations] = useState<Record<string, string>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const leadById = (leadId: string): Lead | undefined =>
    state.leads.find((l) => l.id === leadId);

  const filtered = state.conversations.filter((c) => {
    const lead = leadById(c.leadId);
    const matchesSearch =
      !search.trim() || lead?.name.toLowerCase().includes(search.trim().toLowerCase());
    const matchesChannel = channelFilter === 'All' || channelOf(c) === channelFilter;
    return matchesSearch && matchesChannel;
  });

  const selected =
    state.conversations.find((c) => c.id === selectedId) ??
    filtered[0] ??
    state.conversations[0];
  const lead = selected ? leadById(selected.leadId) : undefined;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [selected?.messages.length, aiTyping, selected?.id]);

  const selectConversation = (id: string) => {
    setSelectedId(id);
    setHumanHint(false);
    dispatch({ type: 'MARK_READ', conversationId: id });
  };

  const qualificationFor = (l: Lead): Qualification => ({
    course: l.course,
    classLevel: l.classLevel,
    targetYear: l.targetYear,
    timing: l.timing,
    location: l.location,
  });

  const sendParentReply = () => {
    if (!selected || !lead || !simInput.trim()) return;
    const text = simInput.trim();
    const convId = selected.id;
    const leadId = lead.id;
    const handledBy = selected.handledBy;
    const optedOut = lead.optedOut;
    setSimInput('');
    setHumanHint(false);

    dispatch({
      type: 'ADD_MESSAGE',
      conversationId: convId,
      message: {
        id: makeId(),
        conversationId: convId,
        sender: 'parent',
        direction: 'inbound',
        text,
        time: new Date().toISOString(),
        status: 'read',
      },
    });

    if (optedOut) return;
    if (handledBy === 'human') {
      setHumanHint(true);
      return;
    }

    setAiTyping(true);
    const prevQualification = qualificationFor(lead);
    window.setTimeout(() => {
      setAiTyping(false);
      const reply = generateReply(text, prevQualification);
      const aiMsgId = makeId();
      dispatch({
        type: 'ADD_MESSAGE',
        conversationId: convId,
        message: {
          id: aiMsgId,
          conversationId: convId,
          sender: 'ai',
          direction: 'outbound',
          text: reply.reply,
          time: new Date().toISOString(),
          status: 'delivered',
          source: reply.source,
        },
      });
      if (reply.scoreDelta !== 0 || reply.scoreSignals.length > 0) {
        dispatch({
          type: 'UPDATE_LEAD_SCORE',
          leadId,
          delta: reply.scoreDelta,
          signals: reply.scoreSignals,
        });
      }
      if (reply.optedOut) {
        dispatch({ type: 'SET_OPTED_OUT', leadId });
      }
      if (reply.escalate) {
        dispatch({ type: 'SET_HANDLED_BY', conversationId: convId, handledBy: 'human' });
        setEscalations((prev) => ({
          ...prev,
          [convId]: reply.escalationReason ?? 'Escalated to a counselor.',
        }));
      }
      if (reply.offersSlots && reply.slots && reply.slots.length > 0) {
        setSlotOffers((prev) => ({ ...prev, [aiMsgId]: reply.slots ?? [] }));
      }
    }, 700);
  };

  const sendCounselorReply = () => {
    if (!selected || !counselorInput.trim()) return;
    dispatch({
      type: 'ADD_MESSAGE',
      conversationId: selected.id,
      message: {
        id: makeId(),
        conversationId: selected.id,
        sender: 'counselor',
        direction: 'outbound',
        text: counselorInput.trim(),
        time: new Date().toISOString(),
        status: 'sent',
      },
    });
    setCounselorInput('');
  };

  const bookSlot = (slot: DemoSlot, aiMsgId: string) => {
    if (!selected || !lead) return;
    const course = state.courses.find((c) => c.id === slot.courseId);
    dispatch({
      type: 'BOOK_DEMO',
      booking: {
        id: `d-${Date.now()}`,
        leadId: lead.id,
        slotId: slot.id,
        courseId: slot.courseId,
        date: slot.date,
        time: slot.time,
        mode: slot.mode,
        status: 'Booked',
        remindersSent: [],
      },
    });
    setSlotOffers((prev) => {
      const next = { ...prev };
      delete next[aiMsgId];
      return next;
    });
    dispatch({
      type: 'ADD_MESSAGE',
      conversationId: selected.id,
      message: {
        id: makeId(),
        conversationId: selected.id,
        sender: 'ai',
        direction: 'outbound',
        text: `✅ Demo booked — ${course?.name ?? slot.courseId}, ${formatSlotDate(slot.date)} ${slot.time} (${slot.mode}). A confirmation was sent on WhatsApp (simulated).`,
        time: new Date().toISOString(),
        status: 'delivered',
        source: 'Demo booking — confirmed',
      },
    });
  };

  if (!selected || !lead) {
    return (
      <p className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-500">
        No conversations yet.
      </p>
    );
  }

  const counselorLabel = counselorName(lead.counselorId);
  const escalationReason = escalations[selected.id];

  // Counselor Copilot (simulated) for the selected conversation's lead.
  const copilotProfile = intelligenceProfile(lead);
  const copilotAction = nextBestAction(lead);
  const copilotReply = `Namaste ${lead.name} ji, ${copilotAction.pitchAngle} ${copilotAction.action} — ${copilotAction.bestTime} would suit best. Shall I confirm? (Draft — simulated, not sent)`;
  const copilotObjection = copilotProfile.signals.objections[0];
  const copilotTip = copilotObjection
    ? `Acknowledge "${copilotObjection}" first, answer only from the approved knowledge base, then offer a counselor call — never invent a discount or a result.`
    : 'No objection detected yet — keep the conversation on the next step and invite questions about fees, faculty or timings.';

  return (
    <div className="space-y-6">
    <div className="flex h-[640px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Conversation list */}
      <div className="flex w-80 shrink-0 flex-col border-r border-slate-200">
        <div className="border-b border-slate-100 p-4">
          <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2">
            <Search size={15} className="shrink-0 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by lead name…"
              className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </div>
          {/* Channel filter tabs */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {CHANNEL_FILTERS.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setChannelFilter(ch)}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                  channelFilter === ch
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-slate-600 ring-1 ring-inset ring-slate-200 hover:bg-slate-50'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
        <div className="nice-scroll flex-1 overflow-y-auto">
          {filtered.map((conv) => {
            const convLead = leadById(conv.leadId);
            if (!convLead) return null;
            const last = conv.messages[conv.messages.length - 1];
            const active = conv.id === selected.id;
            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => selectConversation(conv.id)}
                className={`flex w-full items-start gap-3 border-b border-slate-100 px-4 py-3.5 text-left transition ${
                  active ? 'bg-emerald-50' : 'hover:bg-slate-50'
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                  {convLead.name.charAt(0)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-slate-900">
                      {convLead.name}
                    </span>
                    <span className="shrink-0 text-[11px] text-slate-400">
                      {last ? formatTime(last.time) : ''}
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-slate-500">
                    {last?.text ?? 'No messages yet'}
                  </span>
                  <span className="mt-1.5 flex items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                        conv.handledBy === 'ai'
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-sky-100 text-sky-700'
                      }`}
                    >
                      {conv.handledBy === 'ai' ? 'AI' : 'Human'}
                    </span>
                    {conv.unread > 0 && (
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                        {conv.unread}
                      </span>
                    )}
                    <ChannelChip channel={channelOf(conv)} />
                  </span>
                </span>
              </button>
            );
          })}
          {filtered.length === 0 && (
            <p className="p-4 text-sm text-slate-500">No conversations match “{search}”.</p>
          )}
        </div>
      </div>

      {/* Chat pane */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
          <div>
            <p className="text-sm font-semibold text-slate-900">{lead.name}</p>
            <p className="text-xs text-slate-500">
              {lead.phone} · {lead.course} · {lead.classLevel}
            </p>
            <p className="mt-1 text-[11px] font-medium text-slate-400">
              Unified profile — same student across all channels
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {getSignals(lead).channels.map((ch) => (
                <ChannelChip key={ch} channel={ch as ChannelName} />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => dispatch({ type: 'SET_HANDLED_BY', conversationId: selected.id, handledBy: 'ai' })}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                selected.handledBy === 'ai' ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              AI handling
            </button>
            <button
              type="button"
              onClick={() => dispatch({ type: 'SET_HANDLED_BY', conversationId: selected.id, handledBy: 'human' })}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                selected.handledBy === 'human' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              Take over
            </button>
          </div>
        </div>
        {selected.handledBy === 'human' && (
          <p className="border-b border-sky-100 bg-sky-50 px-5 py-2 text-xs font-medium text-sky-700">
            Counselor has taken over — AI paused.
          </p>
        )}
        {escalationReason && (
          <p className="flex items-start gap-2 border-b border-amber-200 bg-amber-50 px-5 py-2 text-xs font-medium text-amber-800">
            <AlertTriangle size={14} className="mt-0.5 shrink-0" />
            Escalated to counselor: {escalationReason}
          </p>
        )}
        {lead.optedOut && (
          <p className="border-b border-slate-200 bg-slate-100 px-5 py-2 text-xs font-medium text-slate-600">
            This lead opted out — automation stopped (simulated). Do not message them.
          </p>
        )}

        <div ref={scrollRef} className="chat-bg nice-scroll flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {selected.messages.map((msg) => (
            <ChatBubble
              key={msg.id}
              msg={msg}
              counselorLabel={counselorLabel}
              slots={slotOffers[msg.id]}
              onBookSlot={(slot) => bookSlot(slot, msg.id)}
            />
          ))}
          {aiTyping && (
            <div className="flex justify-start">
              <div className="rounded-xl rounded-tl-none bg-white px-3.5 py-2.5 text-sm text-slate-500 shadow-sm">
                AdmitAI (simulated) is typing…
              </div>
            </div>
          )}
        </div>

        {/* Quick replies */}
        <div className="flex flex-wrap gap-2 border-t border-slate-100 px-5 pt-3.5">
          {QUICK_REPLIES.map((q) => (
            <button
              key={q.label}
              type="button"
              onClick={() => setSimInput(q.text)}
              className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200 hover:bg-emerald-50"
            >
              {q.label}
            </button>
          ))}
        </div>

        {/* Simulate parent reply */}
        <div className="flex items-center gap-2 px-5 py-3.5">
          <input
            value={simInput}
            onChange={(e) => setSimInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendParentReply();
            }}
            placeholder="Simulate parent reply…"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          />
          <Btn onClick={sendParentReply} disabled={!simInput.trim()}>
            <Send size={15} /> Send
          </Btn>
        </div>
        {humanHint && (
          <p className="px-5 pb-3 text-xs text-slate-500">
            Counselor has taken over — reply manually below.
          </p>
        )}
        {selected.handledBy === 'human' && (
          <div className="flex items-center gap-2 border-t border-slate-100 bg-slate-50 px-5 py-3.5">
            <input
              value={counselorInput}
              onChange={(e) => setCounselorInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') sendCounselorReply();
              }}
              placeholder={`Reply as ${counselorLabel}…`}
              className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
            <Btn variant="secondary" onClick={sendCounselorReply} disabled={!counselorInput.trim()}>
              <Send size={15} /> Send as counselor
            </Btn>
          </div>
        )}
      </div>
    </div>

    {/* Counselor Copilot (simulated) — compact, for the selected lead */}
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm transition-all hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2 px-6 py-5">
        <p className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
          <Sparkles size={18} className="text-emerald-600" />
          Counselor Copilot — {lead.name}
        </p>
        <SampleTag>Simulated</SampleTag>
      </div>
      <div className="grid gap-0 text-sm lg:grid-cols-2 lg:divide-x lg:divide-slate-100">
        <div className="border-t border-slate-100 px-6 py-5">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Suggested reply
          </p>
          <p className="rounded-lg bg-emerald-50 px-3.5 py-2.5 text-slate-700">{copilotReply}</p>
          <p className="mt-3 text-[13px] text-slate-500">
            Next best action: {copilotAction.action} · Risk: {copilotAction.riskLevel} · Best
            contact window: {copilotProfile.bestContactWindow}
          </p>
        </div>
        <div className="border-t border-slate-100 px-6 py-5">
          <p className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Objection-handling tip
          </p>
          <p className="text-slate-700">{copilotTip}</p>
          <p className="mt-3 text-[13px] text-slate-500">
            Conversion probability (simulated): {Math.round(copilotProfile.conversionProbability)}%
            · Engagement: {copilotProfile.signals.engagementScore}/100
          </p>
        </div>
      </div>
    </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Try the AI — standalone chat as a parent/student
// ---------------------------------------------------------------------------
function TryAiChat() {
  const { state, dispatch } = useStore();
  const [messages, setMessages] = useState<TryMessage[]>([TRY_AI_GREETING]);
  const [qualification, setQualification] = useState<Qualification>({});
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [demoBooked, setDemoBooked] = useState(false);
  const [bookedInfo, setBookedInfo] = useState<{ course: string; date: string; time: string } | null>(null);
  const [optedOut, setOptedOut] = useState(false);
  const [escalationReason, setEscalationReason] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [messages.length, typing, demoBooked]);

  const resetChat = () => {
    setMessages([TRY_AI_GREETING]);
    setQualification({});
    setInput('');
    setTyping(false);
    setDemoBooked(false);
    setBookedInfo(null);
    setOptedOut(false);
    setEscalationReason(null);
  };

  const sendVisitorMessage = () => {
    if (!input.trim() || typing) return;
    const text = input.trim();
    setInput('');
    const userMsg: TryMessage = {
      id: makeId(),
      conversationId: 'try-ai',
      sender: 'parent',
      direction: 'inbound',
      text,
      time: new Date().toISOString(),
      status: 'read',
    };
    setMessages((prev) => [...prev, userMsg]);
    if (optedOut) return;
    setTyping(true);
    const prevQualification = qualification;
    window.setTimeout(() => {
      setTyping(false);
      const reply = generateReply(text, prevQualification);
      setQualification(reply.qualification);
      const aiMsg: TryMessage = {
        id: makeId(),
        conversationId: 'try-ai',
        sender: 'ai',
        direction: 'outbound',
        text: reply.reply,
        time: new Date().toISOString(),
        status: 'delivered',
        source: reply.source,
        slots: reply.offersSlots ? reply.slots : undefined,
        scoreSignals: reply.scoreSignals,
      };
      setMessages((prev) => [...prev, aiMsg]);
      if (reply.optedOut) setOptedOut(true);
      if (reply.escalate) setEscalationReason(reply.escalationReason ?? 'Escalated to a counselor.');
    }, 700);
  };

  const bookSlot = (slot: DemoSlot, aiMsgId: string) => {
    if (demoBooked) return;
    const courseNames: CourseName[] = ['NEET UG', 'JEE Main + Advanced', 'Class 11', 'Class 12', 'Dropper Batch'];
    const courseName: CourseName =
      qualification.course !== undefined && courseNames.includes(qualification.course as CourseName)
        ? (qualification.course as CourseName)
        : 'NEET UG';
    const classLevels: ClassLevel[] = ['Class 10', 'Class 11', 'Class 12', 'Dropper', 'Other'];
    const classLevel: ClassLevel =
      qualification.classLevel !== undefined &&
      classLevels.includes(qualification.classLevel as ClassLevel)
        ? (qualification.classLevel as ClassLevel)
        : 'Class 12';
    const courseId =
      state.courses.find((c) => c.name === courseName)?.id ?? slot.courseId;
    const today = new Date().toISOString().slice(0, 10);
    const leadId = `l-${Date.now()}`;
    const conversationId = `conv-${Date.now()}`;
    const aiMsg = messages.find((m) => m.id === aiMsgId);

    const history: ChatMessage[] = messages.map((m) => ({
      id: m.id,
      conversationId,
      sender: m.sender,
      direction: m.direction,
      text: m.text,
      time: m.time,
      status: m.status,
      source: m.source,
    }));

    dispatch({
      type: 'ADD_LEAD',
      lead: {
        id: leadId,
        name: 'Demo Visitor',
        phone: '+91 98XXX XXXXX (sample)',
        course: courseName,
        classLevel,
        targetYear: qualification.targetYear ?? 2027,
        timing: qualification.timing,
        location: qualification.location ?? 'Indore',
        source: 'Website',
        campaign: 'Try-the-AI demo',
        stage: 'Demo booked',
        category: 'Warm',
        score: 60,
        scoreSignals: aiMsg?.scoreSignals ?? [],
        counselorId: 'c1',
        consent: 'Opted in',
        optedOut: false,
        notes: [],
        createdAt: today,
        lastActivityAt: today,
        nextAction: 'Demo booked via Try-the-AI',
      },
      conversation: {
        id: conversationId,
        leadId,
        handledBy: 'ai',
        unread: 0,
        lastMessageAt: new Date().toISOString(),
        messages: history,
      },
    });
    dispatch({
      type: 'BOOK_DEMO',
      booking: {
        id: `d-${Date.now()}`,
        leadId,
        slotId: slot.id,
        courseId,
        date: slot.date,
        time: slot.time,
        mode: slot.mode,
        status: 'Booked',
        remindersSent: [],
      },
    });
    setMessages((prev) => prev.map((m) => (m.id === aiMsgId ? { ...m, slots: undefined } : m)));
    setDemoBooked(true);
    setBookedInfo({ course: courseName, date: slot.date, time: slot.time });
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
        <p className="font-semibold">Try: &lsquo;Hi, I want NEET coaching for my daughter in Class 12&rsquo; → then ask about fees → then &lsquo;book a demo&rsquo; → try &lsquo;STOP&rsquo; or &lsquo;I want a discount&rsquo; to see escalation.</p>
        <p className="mt-1 text-xs text-emerald-700">
          This is a simulated, rule-based AI — not a real LLM, no real messages are sent.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <p className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
            <Bot size={16} className="text-emerald-600" />
            AdmitAI (simulated) — chat as a parent
          </p>
          <Btn variant="secondary" onClick={resetChat} className="px-2.5 py-1.5 text-xs">
            <RotateCcw size={13} /> Reset chat
          </Btn>
        </div>

        {escalationReason && (
          <p className="flex items-start gap-2 border-b border-amber-200 bg-amber-50 px-5 py-2 text-xs font-medium text-amber-800">
            <AlertTriangle size={14} className="mt-0.5 shrink-0" />
            Escalated to counselor: {escalationReason}
          </p>
        )}
        {optedOut && (
          <p className="border-b border-slate-200 bg-slate-100 px-5 py-2 text-xs font-medium text-slate-600">
            You opted out — automation stopped (simulated).
          </p>
        )}

        <div ref={scrollRef} className="chat-bg nice-scroll h-[480px] space-y-4 overflow-y-auto px-6 py-5">
          {messages.map((msg) => (
            <ChatBubble
              key={msg.id}
              msg={msg}
              counselorLabel="Priya Sharma"
              slots={demoBooked ? undefined : msg.slots}
              onBookSlot={demoBooked ? undefined : (slot) => bookSlot(slot, msg.id)}
            />
          ))}
          {typing && (
            <div className="flex justify-start">
              <div className="rounded-xl rounded-tl-none bg-white px-3.5 py-2.5 text-sm text-slate-500 shadow-sm">
                AdmitAI (simulated) is typing…
              </div>
            </div>
          )}
          {bookedInfo && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 shadow-sm">
              <p className="font-semibold">
                ✅ Demo booked — {bookedInfo.course}, {formatSlotDate(bookedInfo.date)} {bookedInfo.time}.
              </p>
              <p className="mt-0.5 text-xs">
                A confirmation was sent on WhatsApp (simulated). This lead now appears in the
                Counselor inbox and on the Demo Classes page.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 border-t border-slate-100 px-5 py-3.5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') sendVisitorMessage();
            }}
            placeholder="Type as a parent or student…"
            disabled={optedOut}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:bg-slate-50"
          />
          <Btn onClick={sendVisitorMessage} disabled={!input.trim() || typing || optedOut}>
            <Send size={15} /> Send
          </Btn>
        </div>
      </div>
    </div>
  );
}
