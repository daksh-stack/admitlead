/**
 * AdmitAI — shared types (single source of truth).
 *
 * DEMO ONLY: every record in this app is SAMPLE data defined in
 * src/data/sampleData.ts. There is no backend. When a real backend is added,
 * these types should be mirrored by the API contract (see README.md
 * "How to upgrade to real backend") — the pages and store are written
 * against these types so the swap is a data-source change, not a rewrite.
 */

export type PipelineStage =
  | 'New enquiry'
  | 'Contacted'
  | 'Qualified'
  | 'Demo booked'
  | 'Demo attended'
  | 'Fee discussion'
  | 'Enrolled'
  | 'Lost'
  | 'Invalid';

export type LeadCategory = 'Hot' | 'Warm' | 'Cold' | 'Invalid' | 'Lost';

export type LeadSource =
  | 'Meta Ads'
  | 'Google'
  | 'Website'
  | 'Walk-in'
  | 'Referral';

export type CourseName =
  | 'NEET UG'
  | 'JEE Main + Advanced'
  | 'Class 11'
  | 'Class 12'
  | 'Dropper Batch';

export type ClassLevel = 'Class 10' | 'Class 11' | 'Class 12' | 'Dropper' | 'Other';

export type ConsentStatus = 'Opted in' | 'Opted out' | 'Pending';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  course: CourseName;
  classLevel: ClassLevel;
  targetYear: number;
  timing?: string;
  location: string;
  source: LeadSource;
  campaign: string;
  stage: PipelineStage;
  category: LeadCategory;
  /** 0–100, computed from the PRD §8.6 scoring signals. */
  score: number;
  /** Which scoring signals contributed to this lead's score (PRD §8.6). */
  scoreSignals: string[];
  counselorId: string;
  consent: ConsentStatus;
  optedOut: boolean;
  notes: string[];
  createdAt: string; // ISO date
  lastActivityAt: string; // ISO date
  /** Next action the counselor should take, shown on the dashboard. */
  nextAction: string;
}

export type MessageDirection = 'inbound' | 'outbound';
export type MessageSender = 'parent' | 'ai' | 'counselor';
export type DeliveryStatus = 'sent' | 'delivered' | 'read';

export interface ChatMessage {
  id: string;
  conversationId: string;
  sender: MessageSender;
  direction: MessageDirection;
  text: string;
  time: string; // ISO datetime
  status: DeliveryStatus;
  /** Which approved knowledge-base entry the AI answer came from (PRD §8.3). */
  source?: string;
  /** AI confidence, shown for audit (PRD §8.2). */
  confidence?: number;
}

export type Channel =
  | 'WhatsApp'
  | 'Website chat'
  | 'Instagram DM'
  | 'Email'
  | 'Voice (missed call)';

export interface Conversation {
  id: string;
  leadId: string;
  /** Channel this conversation arrived on. Absent = WhatsApp. */
  channel?: Channel;
  /** 'ai' = AdmitAI is handling, 'human' = counselor has taken over. */
  handledBy: 'ai' | 'human';
  unread: number;
  lastMessageAt: string;
  messages: ChatMessage[];
}

export interface Course {
  id: string;
  name: CourseName;
  exam: string;
  duration: string;
  mode: string;
  description: string;
  feeRange: string; // SAMPLE fee range, e.g. "₹85,000 – ₹1,20,000"
  published: boolean;
}

export interface Batch {
  id: string;
  courseId: string;
  name: string;
  startDate: string; // ISO date
  timing: string; // e.g. "Morning 7:00 – 10:00 AM"
  mode: 'Offline' | 'Online' | 'Hybrid';
  seatsTotal: number;
  seatsFilled: number;
  status: 'Open' | 'Filling fast' | 'Full';
}

export interface Faculty {
  id: string;
  name: string;
  subject: string;
  qualification: string;
  experienceYears: number;
  bio: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  language: 'English' | 'Hindi' | 'English + Hindi';
  published: boolean;
}

export type DemoStatus = 'Booked' | 'Attended' | 'No-show' | 'Rescheduled' | 'Cancelled';

export interface DemoSlot {
  id: string;
  courseId: string;
  date: string; // ISO date
  time: string;
  mode: 'Offline' | 'Online';
  capacity: number;
  booked: number;
}

export interface DemoBooking {
  id: string;
  leadId: string;
  slotId: string;
  courseId: string;
  date: string;
  time: string;
  mode: 'Offline' | 'Online';
  status: DemoStatus;
  remindersSent: string[]; // e.g. ["24h reminder", "2h reminder"]
}

export interface SequenceStep {
  id: string;
  dayOffset: number; // days after the trigger
  channel: 'WhatsApp';
  template: string;
  message: string;
}

export interface Sequence {
  id: string;
  name: string;
  trigger: string;
  active: boolean;
  enrolledLeads: number;
  steps: SequenceStep[];
}

export interface TimelineEvent {
  id: string;
  leadId: string;
  time: string; // ISO datetime
  actor: string; // "AdmitAI", counselor name, or "System"
  text: string;
}

export interface Counselor {
  id: string;
  name: string;
  role: 'Owner' | 'Manager' | 'Counselor' | 'Viewer';
  phone: string;
  email: string;
  leadsAssigned: number;
  demosBooked: number;
  enrollments: number;
  active: boolean;
}

/** Simulated per-lead intelligence signals (SAMPLE — see src/lib/intelligence.ts). */
export interface LeadSignals {
  intent: string;
  urgency: 'High' | 'Medium' | 'Low';
  budgetSignal: string;
  preferredMode: string;
  persona: 'parent' | 'student';
  objections: string[];
  engagementScore: number;
  lastActivityHours: number;
  channels: Channel[];
}

export interface Campaign {
  id: string;
  name: string;
  goal: string;
  audience: string;
  leads: number;
  enrolled: number;
  spendINR: number;
  roi: number;
  status: 'Active' | 'Paused' | 'Draft';
}

export interface EnrolledStudent {
  id: string;
  name: string;
  course: string;
  attendancePct: number;
  lastTestScore: number;
  lastActiveDays: number;
  flags: string[];
  upsell?: string;
  milestone?: string;
}

export interface AuditEvent {
  id: string;
  time: string;
  actor: string;
  action: string;
  detail: string;
}

export interface ContentDraft {
  id: string;
  type: string;
  courseName: string;
  text: string;
  createdAt: string;
  status: 'Draft' | 'Approved';
}

export interface Institute {
  name: string;
  city: string;
  address: string;
  phone: string;
  whatsappNumber: string;
  /** Demo honesty flag — never connected in this frontend-only build. */
  whatsappConnected: boolean;
  ownerName: string;
}
