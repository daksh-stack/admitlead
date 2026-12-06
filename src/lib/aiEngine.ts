/**
 * AdmitAI — SIMULATED AI counselor (rule-based, frontend-only demo).
 *
 * ⚠️  THIS IS NOT A REAL LLM. There is no model, no API call, no backend.
 * It matches keywords against the institute's approved knowledge base
 * (courses, batches, FAQs in src/data/sampleData.ts) and follows the PRD
 * qualification flow and escalation rules (PRD §8.2):
 *
 *  Qualification order:  course → class → target year → timing → location
 *  → offer demo slots.
 *
 *  Escalation triggers (hand over to a counselor, never answer):
 *   - discount / refund / installment exception / custom plan
 *   - anger / complaint / urgency ("angry", "complaint", "worst", "urgent", "call me now")
 *   - "STOP" / "unsubscribe" → immediately stop automation + mark opted out
 *   - any fee/discount question the knowledge base cannot answer exactly
 *
 *  The engine NEVER invents fees, discounts, results, ranks or guarantees.
 *  If an answer is not in the approved knowledge base it says so and
 *  offers a counselor. Every reply carries a `source` citation so the
 *  demo can show the PRD's "every AI answer is traceable" requirement.
 *
 * UPGRADE PATH: replace `generateReply` with a call to a real LLM gateway
 * (see README "How to upgrade to real backend") — keep the same
 * AiReply return shape so the Inbox page does not change.
 */
import { batches, courses, demoSlots, faqs } from '../data/sampleData';
import type { DemoSlot } from '../types';

/** Partial qualification collected so far in a conversation. */
export interface Qualification {
  course?: string;
  classLevel?: string;
  targetYear?: number;
  timing?: string;
  location?: string;
  name?: string;
}

export interface AiReply {
  reply: string;
  qualification: Qualification;
  /** Score delta to apply to the lead (PRD §8.6 signals). */
  scoreDelta: number;
  /** New scoring-signal labels to record on the lead. */
  scoreSignals: string[];
  /** True when a counselor must take over (PRD §8.2 escalation rules). */
  escalate: boolean;
  escalationReason?: string;
  /** Knowledge-base citation, e.g. "Source: FAQ — Fees". */
  source: string;
  /** True when the reply offers demo slots (UI shows clickable slot buttons). */
  offersSlots: boolean;
  slots?: DemoSlot[];
  /** True when the parent opted out — all automation must stop. */
  optedOut: boolean;
}

const lower = (s: string) => s.toLowerCase();

const hasAny = (text: string, words: string[]) =>
  words.some((w) => lower(text).includes(w));

const courseFromText = (text: string): string | undefined => {
  const t = lower(text);
  if (t.includes('neet')) return 'NEET UG';
  if (t.includes('jee') || t.includes('iit')) return 'JEE Main + Advanced';
  if (t.includes('dropper')) return 'Dropper Batch';
  if (t.includes('class 11') || t.includes('11th')) return 'Class 11';
  if (t.includes('class 12') || t.includes('12th')) return 'Class 12';
  return undefined;
};

const classFromText = (text: string): string | undefined => {
  const t = lower(text);
  if (t.includes('dropper')) return 'Dropper';
  if (t.includes('class 11') || t.includes('11th')) return 'Class 11';
  if (t.includes('class 12') || t.includes('12th')) return 'Class 12';
  if (t.includes('class 10') || t.includes('10th')) return 'Class 10';
  return undefined;
};

const timingFromText = (text: string): string | undefined => {
  const t = lower(text);
  if (t.includes('morning')) return 'Morning 7-10am';
  if (t.includes('evening')) return 'Evening 4-7pm';
  return undefined;
};

const yearFromText = (text: string): number | undefined => {
  const m = text.match(/20(26|27|28)/);
  return m ? parseInt(m[0], 10) : undefined;
};

/** Next missing qualification question, in PRD order. */
function nextQuestion(q: Qualification): string | null {
  if (!q.course)
    return 'Which course is the student preparing for — NEET UG, JEE Main + Advanced, or a Dropper batch?';
  if (!q.classLevel)
    return 'Is the student in Class 11, Class 12, or a dropper?';
  if (!q.targetYear)
    return 'Which year is the target exam — 2027 or 2028?';
  if (!q.timing)
    return 'Which batch timing suits you better — Morning 7:00–10:00 AM or Evening 4:00–7:00 PM?';
  if (!q.location)
    return 'And which area of Indore are you located in? (e.g. Vijay Nagar, Palasia, Rau)';
  return null;
}

export function generateReply(
  rawText: string,
  prev: Qualification,
): AiReply {
  const text = rawText.trim();
  const t = lower(text);
  const q: Qualification = { ...prev };
  const signals: string[] = [];
  let scoreDelta = 0;

  // --- 0. Opt-out: highest priority, PRD §8.2 / §9 compliance -----------
  if (hasAny(t, ['stop', 'unsubscribe', 'do not message', "don't message", 'remove me', 'opt out'])) {
    return {
      reply:
        'Understood. You have been unsubscribed — we will not send you any further messages. If you change your mind, just message us again. Thank you.',
      qualification: q,
      scoreDelta: 0,
      scoreSignals: ['Opted out — Disqualified'],
      escalate: false,
      source: 'Compliance — opt-out (STOP)',
      offersSlots: false,
      optedOut: true,
    };
  }

  // --- 1. Escalation: anger / complaint / urgency ------------------------
  if (hasAny(t, ['angry', 'complaint', 'worst', 'terrible', 'cheat', 'fraud', 'urgent', 'call me now', 'speak to human', 'talk to a person', 'manager'])) {
    return {
      reply:
        'I am sorry you are facing this. I have flagged your message for our counselor, who will call you within 2 working hours. Your conversation is being handed over to a human counselor now — they will have the full context of our chat.',
      qualification: q,
      scoreDelta: 0,
      scoreSignals: [],
      escalate: true,
      escalationReason: 'Anger / complaint / urgency — immediate human handoff (PRD §8.2)',
      source: 'Escalation — complaint/urgent → counselor',
      offersSlots: false,
      optedOut: false,
    };
  }

  // --- 2. Escalation: discount / refund / installment exception ----------
  if (hasAny(t, ['discount', 'refund', 'installment', 'emi', 'scholarship amount', 'concession', 'negotiat', 'reduce the fee', 'less fee'])) {
    return {
      reply:
        'Discounts, refunds and installment plans are decided by our counselor, because they depend on the batch and the date of joining. I have flagged this for our counselor — they will call you within 2 working hours with the exact options. Shall I also book a free demo class in the meantime?',
      qualification: q,
      scoreDelta: 15,
      scoreSignals: ['Asked about fees or installment (+15)'],
      escalate: true,
      escalationReason: 'Discount / refund / installment question — counselor decides (PRD §8.2)',
      source: 'Escalation — discount/refund → counselor',
      offersSlots: false,
      optedOut: false,
    };
  }

  // --- 3. Learn from this message (qualification fields) -----------------
  const course = courseFromText(text);
  if (course && !q.course) {
    q.course = course;
    scoreDelta += 20;
    signals.push('Currently in Class 11/12 or dropper (+20)');
  }
  const cls = classFromText(text);
  if (cls && !q.classLevel) q.classLevel = cls;
  const year = yearFromText(text);
  if (year && !q.targetYear) {
    q.targetYear = year;
    if (year <= 2027) {
      scoreDelta += 25;
      signals.push('Target exam within 12 months (+25)');
    }
  }
  const timing = timingFromText(text);
  if (timing && !q.timing) q.timing = timing;

  // --- 4. Knowledge-base answers (only from published entries) -----------
  // Fees — fee RANGE only, never a final/discounted figure.
  if (hasAny(t, ['fee', 'fees', 'price', 'cost', 'kitna', 'charges'])) {
    const courseObj = courses.find((c) => c.name === q.course) ?? courses[0];
    const question = nextQuestion(q);
    return {
      reply:
        `Our ${courseObj.name} course fee range is ${courseObj.feeRange}, depending on the batch and mode. The exact fee is confirmed by our counselor after a demo class — I never quote a final or discounted fee on chat.` +
        (question ? ` ${question}` : ''),
      qualification: q,
      scoreDelta: scoreDelta + 15,
      scoreSignals: [...signals, 'Asked about fees or installment (+15)'],
      escalate: false,
      source: 'FAQ — Fees',
      offersSlots: false,
      optedOut: false,
    };
  }

  // Batch start dates
  if (hasAny(t, ['batch', 'start', 'when does', 'new batch', 'kab se'])) {
    const list = batches
      .filter((b) => b.status !== 'Full')
      .slice(0, 3)
      .map((b) => {
        const c = courses.find((x) => x.id === b.courseId);
        return `• ${c?.name} — ${b.name}, starts ${b.startDate} (${b.timing})`;
      })
      .join('\n');
    scoreDelta += 10;
    signals.push('Asked about batch start date (+10)');
    const question = nextQuestion(q);
    return {
      reply:
        `Here are our upcoming batches:\n${list}` +
        (question ? `\n${question}` : ''),
      qualification: q,
      scoreDelta,
      scoreSignals: signals,
      escalate: false,
      source: 'Knowledge base — Batches',
      offersSlots: false,
      optedOut: false,
    };
  }

  // Faculty
  if (hasAny(t, ['teacher', 'faculty', 'who teaches', 'sir', 'madam', 'professor'])) {
    const match = faqs.find((f) => f.id === 'faq1');
    void match;
    return {
      reply:
        'Our faculty includes Dr. Meera Kulkarni (Biology, 14 yrs), Prof. Suresh Agrawal (Physics, IIT Delhi, 16 yrs), Dr. Kavita Jain (Chemistry, 12 yrs) and Mr. Arjun Mehta (JEE Maths, IIT Bombay, 10 yrs). Would you like to attend a free demo class to meet them?',
      qualification: q,
      scoreDelta,
      scoreSignals: signals,
      escalate: false,
      source: 'Knowledge base — Faculty',
      offersSlots: false,
      optedOut: false,
    };
  }

  // Location / directions
  if (hasAny(t, ['where', 'location', 'address', 'centre', 'center', 'direction', 'kahan'])) {
    return {
      reply:
        'We are at Apex NEET Academy, 3rd Floor, Sapphire Business Hub, AB Road, Vijay Nagar, Indore 452010 — 5 minutes from Vijay Nagar Square. Shall I book a free demo class for you at this centre?',
      qualification: q,
      scoreDelta,
      scoreSignals: signals,
      escalate: false,
      source: 'FAQ — Location',
      offersSlots: false,
      optedOut: false,
    };
  }

  // Demo / slot request — offer real (sample) slots for the known course.
  if (hasAny(t, ['demo', 'trial', 'free class', 'book', 'slot', 'visit'])) {
    const courseId =
      courses.find((c) => c.name === q.course)?.id ?? 'neet';
    const slots = demoSlots.filter((s) => s.courseId === courseId).slice(0, 3);
    const courseName = courses.find((c) => c.id === courseId)?.name ?? 'NEET UG';
    return {
      reply:
        `Great! Here are the available free demo slots for ${courseName}. Tap one to book it — I will confirm it here on WhatsApp:`,
      qualification: q,
      scoreDelta: scoreDelta + 10,
      scoreSignals: [...signals, 'Asked about batch start date (+10)'],
      escalate: false,
      source: 'Demo booking — available slots',
      offersSlots: true,
      slots,
      optedOut: false,
    };
  }

  // Greeting / hello
  if (hasAny(t, ['hi', 'hello', 'hey', 'namaste', 'namaskar']) && text.length < 30) {
    return {
      reply:
        'Namaste! 🙏 Welcome to Apex NEET Academy, Indore. I am AdmitAI, your admissions assistant. I can help with courses, batches, fees, faculty and booking a free demo class. To start — which course is the student preparing for: NEET UG, JEE, or a Dropper batch?',
      qualification: q,
      scoreDelta,
      scoreSignals: signals,
      escalate: false,
      source: 'Qualification flow — greeting',
      offersSlots: false,
      optedOut: false,
    };
  }

  // --- 5. Continue the qualification flow -------------------------------
  const question = nextQuestion(q);
  if (question) {
    return {
      reply: `Thank you! ${question}`,
      qualification: q,
      scoreDelta,
      scoreSignals: signals,
      escalate: false,
      source: 'Qualification flow — next step',
      offersSlots: false,
      optedOut: false,
    };
  }

  // --- 6. Fully qualified → offer demo slots ----------------------------
  const courseId = courses.find((c) => c.name === q.course)?.id ?? 'neet';
  const slots = demoSlots.filter((s) => s.courseId === courseId).slice(0, 3);
  return {
    reply:
      `Perfect — I have everything I need: ${q.course}, ${q.classLevel}, target ${q.targetYear}, ${q.timing ?? 'timing flexible'}, ${q.location ?? 'Indore'}. Here are the free demo slots for ${q.course}. Tap one to book:`,
    qualification: q,
    scoreDelta,
    scoreSignals: signals,
    escalate: false,
    source: 'Qualification complete — demo offer',
    offersSlots: true,
    slots,
    optedOut: false,
  };
}
