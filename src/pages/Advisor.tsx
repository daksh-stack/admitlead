/**
 * Advisor page — route "/advisor".
 *
 * AI Growth Advisor (SIMULATED): a sample weekly review plus a
 * rule-based Q&A over the sample data. Answers are canned / computed
 * from sample figures in this file and src/data/sampleData.ts — no
 * live AI model is called.
 */
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lightbulb, MessageSquare, Sparkles } from 'lucide-react';
import { campaigns } from '../data/sampleData';
import { Btn, Card, CardHeader, SampleTag } from '../components/ui';

const WEEKLY_REVIEW =
  'Last week, Meta Campaign A generated 120 leads but only 3 enrollments. The main drop-off was after demo attendance: 41 students attended but only 6 enrolled. The most common objection was fees. Recommendation: test a 3-installment message and send faculty credibility content within 2 hours of the demo.';

interface AdvisorAnswer {
  text: string;
  linkToActions?: boolean;
}

function roiAnswer(): AdvisorAnswer {
  const best = campaigns.length
    ? campaigns.reduce((b, c) => (c.roi > b.roi ? c : b), campaigns[0])
    : null;
  if (best) {
    return {
      text: `${best.name} produced the best ROI in the sample data at ${best.roi}x — ${best.leads} leads and ${best.enrolled} enrollments. In short: the NEET Dropper campaign returned 3.2x, ahead of the other sample campaigns, so its audience and creative are the pattern to reuse first.`,
    };
  }
  return {
    text: 'The NEET Dropper campaign produced the best ROI in the sample data at 3.2x.',
  };
}

const ANSWERS: Record<string, AdvisorAnswer> = {
  roi: roiAnswer(),
  jee: {
    text: 'Sample analysis: JEE enrollments are falling mainly at two points — demo attendance and follow-up delay. Fewer JEE demo-bookers are attending, and attended demos are being followed up later than the 2-hour window that works for NEET. Recommendation: send the demo reminder sequence earlier for JEE, and have the counselor call within 2 hours of attendance with faculty credibility content.',
  },
  counselor: {
    text: 'Priya Sharma needs coaching first in the sample data: she carries the largest assigned load and has the most overdue follow-ups, especially post-demo fee conversations that slipped past the same-day window. Recommendation: shadow one fee call this week and clear the overdue list before new leads are assigned.',
  },
  promote: {
    text: 'Promote NEET Dropper next month. The Dropper batch is filling, the NEET Dropper campaign has the best sample ROI (3.2x), and dropper parents decide faster because the target exam is within 12 months. Keep the early-bird and demo-weekend angle, with counselor approval on any discount.',
  },
  forecast: {
    text: 'Estimate from the sample funnel: if enquiry volume and the current enquiry → demo → enrollment rates hold, expect admissions next month to stay in a similar range to this month, with Dropper and NEET UG contributing most enrollments. This is an estimate computed from sample data — not a guarantee — and it drops quickly if demo attendance slips.',
  },
  today: {
    text: 'Start with the highest expected-value open leads in the Next-Best-Action list: Hot, demo-attended leads in fee discussion first, then demo-booked leads due a reminder today. Opted-out leads are marked "Do not contact" and must be skipped. Open the ranked list to work through them in order.',
    linkToActions: true,
  },
};

const QUESTIONS: { label: string; key: keyof typeof ANSWERS; keywords: string[] }[] = [
  { label: 'Which campaign produced the best ROI?', key: 'roi', keywords: ['roi', 'campaign', 'best'] },
  { label: 'Why are JEE enrollments falling?', key: 'jee', keywords: ['jee', 'falling', 'enrollment'] },
  { label: 'Which counselor needs coaching?', key: 'counselor', keywords: ['counselor', 'coaching', 'coach'] },
  { label: 'Which course should we promote next month?', key: 'promote', keywords: ['promote', 'course', 'next month'] },
  { label: 'What will admissions look like next month?', key: 'forecast', keywords: ['admissions', 'forecast', 'look like', 'predict'] },
  { label: 'Which leads should my team call today?', key: 'today', keywords: ['call today', 'leads', 'today', 'call'] },
];

const FALLBACK =
  'I can answer from sample admissions data — try one of the suggested questions.';

function answerFor(text: string): AdvisorAnswer {
  const q = text.toLowerCase();
  // Most specific matches first.
  if (q.includes('call') && q.includes('today')) return ANSWERS.today;
  if (q.includes('jee')) return ANSWERS.jee;
  if (q.includes('roi') || (q.includes('campaign') && q.includes('best'))) return ANSWERS.roi;
  if (q.includes('counselor') || q.includes('coaching') || q.includes('coach')) return ANSWERS.counselor;
  if (q.includes('promote')) return ANSWERS.promote;
  if (q.includes('admission') || q.includes('forecast') || q.includes('next month')) {
    return q.includes('promote') || q.includes('course') ? ANSWERS.promote : ANSWERS.forecast;
  }
  if (q.includes('lead')) return ANSWERS.today;
  return { text: FALLBACK };
}

export default function Advisor() {
  const [answer, setAnswer] = useState<AdvisorAnswer | null>(null);
  const [asked, setAsked] = useState('');
  const [input, setInput] = useState('');

  const ask = (question: string) => {
    setAsked(question);
    setAnswer(answerFor(question));
  };

  const submit = () => {
    if (!input.trim()) return;
    ask(input.trim());
    setInput('');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">AI Growth Advisor</h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Weekly review and plain-language answers over your admissions data.{' '}
          <SampleTag>Simulated</SampleTag>
        </p>
      </div>

      <Card>
        <CardHeader
          title="Weekly review"
          subtitle="Sample narrative for last week"
          right={<SampleTag />}
        />
        <div className="p-5">
          <p className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
            <span>{WEEKLY_REVIEW}</span>
          </p>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="flex items-center gap-2 text-[15px] font-semibold text-slate-900">
          <Sparkles className="h-4 w-4 text-emerald-600" />
          Ask the advisor
        </h2>
        <p className="mt-1 text-xs text-slate-500">
          Simulated answer — computed from sample data. No live AI model is called in this demo.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {QUESTIONS.map((q) => (
            <button
              key={q.label}
              type="button"
              onClick={() => ask(q.label)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                asked === q.label
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 ring-1 ring-inset ring-slate-200 hover:bg-slate-50'
              }`}
            >
              {q.label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') submit();
            }}
            placeholder="Ask about ROI, JEE enrollments, counselors, forecasts…"
            className="h-10 min-w-64 flex-1 rounded-lg border border-slate-200 px-3.5 text-sm text-slate-800 focus:border-emerald-500 focus:outline-none"
          />
          <Btn onClick={submit} disabled={!input.trim()}>
            <MessageSquare className="h-4 w-4" />
            Ask
          </Btn>
        </div>

        {answer && (
          <div className="mt-5 rounded-lg bg-slate-50 p-5 ring-1 ring-inset ring-slate-200/60">
            <p className="text-xs font-medium text-emerald-700">
              Simulated answer — computed from sample data
            </p>
            {asked && <p className="mt-1 text-xs text-slate-500">Q: {asked}</p>}
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{answer.text}</p>
            {answer.linkToActions && (
              <Link
                to="/actions"
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-emerald-700"
              >
                Open Next-Best-Action list <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}
