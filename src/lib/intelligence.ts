/**
 * AdmitAI — SIMULATED intelligence — deterministic rules over sample signals,
 * NOT a real ML model.
 *
 * Every function here is a transparent, deterministic rule applied to the
 * SAMPLE signals in src/data/sampleData.ts (leadSignals). There is no
 * machine learning, no backend and no real prediction — the numbers exist
 * only so the demo can show what an intelligence layer would surface.
 * When a real backend exists, these functions are replaced by API calls
 * returning the same shapes.
 */
import { leadSignals } from '../data/sampleData';
import type { CourseName, Lead, LeadSignals } from '../types';

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

// ---------------------------------------------------------------------------
// Signals
// ---------------------------------------------------------------------------
export function getSignals(lead: Lead): LeadSignals {
  const known = leadSignals[lead.id];
  if (known) return known;
  // Fallback derived from the lead's own fields (for leads added in-demo).
  const feeAsked = lead.scoreSignals.some((s) => /fee|installment/i.test(s));
  return {
    intent: lead.nextAction || `Enquiry for ${lead.course}`,
    urgency: lead.category === 'Hot' ? 'High' : lead.category === 'Warm' ? 'Medium' : 'Low',
    budgetSignal: feeAsked ? 'Asked about fees or installment' : 'No budget discussion yet',
    preferredMode: lead.timing ?? 'Not specified',
    persona: 'parent',
    objections: feeAsked ? ['Fees'] : [],
    engagementScore: lead.score,
    lastActivityHours:
      lead.category === 'Hot' ? 6 : lead.category === 'Warm' ? 30 : 72,
    channels: ['WhatsApp'],
  };
}

// ---------------------------------------------------------------------------
// Intelligence profile
// ---------------------------------------------------------------------------
export interface IntelligenceProfile {
  signals: LeadSignals;
  conversionProbability: number;
  riskLevel: 'High' | 'Medium' | 'Low';
  coldInHours: number | null;
  bestContactWindow: string;
  recommendedPitchAngle: string;
}

const pitchAngleFor = (signals: LeadSignals): string => {
  if (
    signals.objections.includes('Fees') ||
    /installment|discount/i.test(signals.budgetSignal)
  ) {
    return 'Affordability + installment flexibility';
  }
  if (signals.objections.includes('Faculty')) return 'Faculty trust';
  if (signals.objections.includes('Results')) {
    return 'Faculty credibility & small batch (no result guarantees)';
  }
  return 'Batch-start urgency';
};

export function intelligenceProfile(lead: Lead): IntelligenceProfile {
  const signals = getSignals(lead);

  let conversionProbability: number;
  if (lead.stage === 'Enrolled') {
    conversionProbability = 100;
  } else if (lead.optedOut || lead.stage === 'Lost' || lead.stage === 'Invalid') {
    conversionProbability = lead.optedOut || lead.stage === 'Invalid' ? 0 : 3; // 0..5
  } else {
    const stageBonus =
      lead.stage === 'Demo attended' || lead.stage === 'Fee discussion' ? 8 : 0;
    conversionProbability = clamp(
      Math.round(lead.score * 0.7 + signals.engagementScore * 0.3 + stageBonus),
      0,
      100,
    );
  }

  let riskLevel: IntelligenceProfile['riskLevel'];
  if (lead.optedOut || lead.stage === 'Enrolled') {
    riskLevel = 'Low';
  } else if (
    lead.stage === 'Lost' ||
    lead.stage === 'Invalid' ||
    signals.lastActivityHours >= 48 ||
    (lead.category === 'Cold' && signals.lastActivityHours >= 24)
  ) {
    riskLevel = 'High';
  } else if (signals.lastActivityHours >= 24 || lead.category !== 'Hot') {
    riskLevel = 'Medium';
  } else {
    riskLevel = 'Low';
  }

  const coldInHours =
    lead.optedOut || lead.stage === 'Enrolled' || lead.stage === 'Lost' || lead.stage === 'Invalid'
      ? null
      : Math.max(0, 48 - signals.lastActivityHours);

  const bestContactWindow =
    signals.persona === 'parent' ? 'Today, 6–8 PM' : 'Today, 4–6 PM';

  return {
    signals,
    conversionProbability,
    riskLevel,
    coldInHours,
    bestContactWindow,
    recommendedPitchAngle: pitchAngleFor(signals),
  };
}

// ---------------------------------------------------------------------------
// Next best action
// ---------------------------------------------------------------------------
export interface NextBestAction {
  leadId: string;
  action: string;
  reason: string;
  bestTime: string;
  pitchAngle: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  expectedValueINR: number;
}

/** SAMPLE fee midpoints per course, from the knowledge-base fee ranges. */
const FEE_MIDPOINT_INR: Record<CourseName, number> = {
  'NEET UG': 102500,
  'JEE Main + Advanced': 107500,
  'Class 11': 62500,
  'Class 12': 67500,
  'Dropper Batch': 85000,
};

export function nextBestAction(lead: Lead): NextBestAction {
  const profile = intelligenceProfile(lead);
  const { signals } = profile;
  const feeObjection = signals.objections.includes('Fees');

  let action: string;
  let reason: string;
  if (lead.optedOut) {
    action = 'Do not contact — opted out';
    reason = `${lead.name} opted out (replied STOP); all contact is blocked. Intent recorded: "${signals.intent}".`;
  } else if (lead.stage === 'Enrolled') {
    action = 'Send welcome + orientation, ask for referral after first milestone';
    reason = `${lead.name} is already enrolled (engagement ${signals.engagementScore}/100) — retention and referrals, not selling.`;
  } else if (lead.stage === 'Demo attended' && feeObjection) {
    action = 'Call today — send 3-installment plan';
    reason = `Demo attended, score ${lead.score}, but a Fees objection remains — budget signal: "${signals.budgetSignal}". Post-demo fee follow-up is time-sensitive.`;
  } else if (lead.stage === 'Demo attended') {
    action = 'Call today — post-demo follow-up overdue';
    reason = `Demo attended ${signals.lastActivityHours}h ago (engagement ${signals.engagementScore}/100) with no enrollment yet — follow up before the demo impression fades.`;
  } else if (lead.stage === 'Demo booked') {
    action = 'Send demo reminder + confirm attendance';
    reason = `Demo is booked and urgency is ${signals.urgency.toLowerCase()} — a reminder + confirmation reduces no-shows. Last activity ${signals.lastActivityHours}h ago.`;
  } else if (lead.score >= 75) {
    action = 'Call today';
    reason = `Hot lead — score ${lead.score} with engagement ${signals.engagementScore}/100 and intent: "${signals.intent}".`;
  } else if (signals.lastActivityHours >= 36 && lead.category === 'Warm') {
    action = 'Re-engage on WhatsApp — risk of going cold';
    reason = `Warm lead inactive for ${signals.lastActivityHours}h — approaching the 48h cold threshold. Intent so far: "${signals.intent}".`;
  } else if (signals.objections.includes('Comparing institutes')) {
    action = 'Send course-comparison one-pager + faculty content';
    reason = `Objection recorded: "Comparing institutes" — send the comparison one-pager and faculty content rather than a fee push.`;
  } else if (lead.classLevel === 'Class 11' || lead.category === 'Cold') {
    action = 'Invite to scholarship test / mark nurture';
    reason = `Lower immediate intent (category ${lead.category}, engagement ${signals.engagementScore}/100) — a scholarship-test invite keeps the lead warm without pressure.`;
  } else {
    action = 'Send fee plan + batch details';
    reason = `Intent: "${signals.intent}" (score ${lead.score}, engagement ${signals.engagementScore}/100) — fee plan + batch details is the natural next step.`;
  }

  const expectedValueINR = lead.optedOut
    ? 0
    : Math.round(((FEE_MIDPOINT_INR[lead.course] ?? 0) * profile.conversionProbability) / 100);

  return {
    leadId: lead.id,
    action,
    reason,
    bestTime: profile.bestContactWindow,
    pitchAngle: profile.recommendedPitchAngle,
    riskLevel: profile.riskLevel,
    expectedValueINR,
  };
}

export function allActions(leads: Lead[]): NextBestAction[] {
  return leads
    .map((lead) => {
      const nba = nextBestAction(lead);
      return {
        nba,
        // Sort key: expectedValueINR × conversionProbability (profile computed here).
        rankKey: nba.expectedValueINR * intelligenceProfile(lead).conversionProbability,
      };
    })
    .sort((a, b) => b.rankKey - a.rankKey)
    .map((entry) => entry.nba);
}

// ---------------------------------------------------------------------------
// Fee advice
// ---------------------------------------------------------------------------
export interface FeeAdvice {
  recommendation: string;
  rationale: string;
  requiresApproval: boolean;
}

export function feeOfferAdvice(lead: Lead): FeeAdvice {
  const signals = getSignals(lead);
  const searchable = [
    signals.budgetSignal,
    signals.intent,
    ...signals.objections,
    ...lead.notes,
    ...lead.scoreSignals,
  ]
    .join(' ')
    .toLowerCase();

  if (searchable.includes('discount')) {
    return {
      recommendation: 'Route discount request to owner for approval — AI/counselors cannot approve discounts',
      rationale:
        'A discount was explicitly requested. Per institute policy (sample), only the owner can approve a discount — the AI and counselors must never quote or promise one.',
      requiresApproval: true,
    };
  }

  const priceSensitive =
    signals.objections.includes('Fees') || /installment|fee/i.test(signals.budgetSignal);
  if (priceSensitive && signals.engagementScore >= 60) {
    return {
      recommendation: 'Offer the 3-installment plan (no discount)',
      rationale:
        'Installments convert better than a flat discount for price-sensitive, engaged parents (sample insight) — emphasize installment flexibility, do NOT offer a discount.',
      requiresApproval: false,
    };
  }

  if (searchable.includes('scholarship')) {
    return {
      recommendation: 'Invite to Sunday scholarship test',
      rationale:
        'Scholarship signals are present — the Sunday scholarship test is the approved route to a fee reduction, confirmed by the counselor after the test.',
      requiresApproval: false,
    };
  }

  return {
    recommendation: 'Present standard fee range from knowledge base',
    rationale:
      'No price-sensitivity, discount or scholarship signals — present the standard published fee range from the knowledge base and let the counselor confirm exact fees after a demo.',
    requiresApproval: false,
  };
}

// ---------------------------------------------------------------------------
// Formatting
// ---------------------------------------------------------------------------
export function formatINR(n: number): string {
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}
