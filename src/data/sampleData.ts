/**
 * AdmitAI — SAMPLE DATA (frontend-only demo).
 *
 * ⚠️  EVERY record below is fictional sample data created for the client
 * pitch demo. No real students, no real phone numbers, no real fees.
 * The institute "Apex NEET Academy, Indore" is a SAMPLE institute.
 * When a real backend exists, this file is replaced by API calls —
 * the rest of the app reads data through the store (src/lib/store.tsx),
 * never directly from here, so the swap is localised.
 */
import type {
  AuditEvent,
  Batch,
  Campaign,
  Conversation,
  Counselor,
  Course,
  DemoBooking,
  DemoSlot,
  EnrolledStudent,
  Faculty,
  Faq,
  Institute,
  Lead,
  LeadSignals,
  Sequence,
  TimelineEvent,
} from '../types';

export const SAMPLE = true;

export const institute: Institute = {
  name: 'Apex NEET Academy',
  city: 'Indore, Madhya Pradesh',
  address: '3rd Floor, Sapphire Business Hub, AB Road, Vijay Nagar, Indore 452010',
  phone: '+91 98260 00000',
  whatsappNumber: '+91 98260 00000',
  whatsappConnected: false, // DEMO — not connected to real WhatsApp
  ownerName: 'Rohit Sharma',
};

// ---------------------------------------------------------------------------
// Counselors (sample staff)
// ---------------------------------------------------------------------------
export const counselors: Counselor[] = [
  { id: 'c1', name: 'Priya Sharma', role: 'Counselor', phone: '+91 98765 43210', email: 'priya@apexneet.demo', leadsAssigned: 42, demosBooked: 18, enrollments: 11, active: true },
  { id: 'c2', name: 'Rahul Verma', role: 'Counselor', phone: '+91 98765 43211', email: 'rahul@apexneet.demo', leadsAssigned: 38, demosBooked: 15, enrollments: 9, active: true },
  { id: 'c3', name: 'Ananya Patel', role: 'Manager', phone: '+91 98765 43212', email: 'ananya@apexneet.demo', leadsAssigned: 35, demosBooked: 14, enrollments: 8, active: true },
  { id: 'c0', name: 'Rohit Sharma', role: 'Owner', phone: '+91 98260 00000', email: 'rohit@apexneet.demo', leadsAssigned: 0, demosBooked: 0, enrollments: 0, active: true },
];

export const counselorName = (id: string) =>
  counselors.find((c) => c.id === id)?.name ?? 'Unassigned';

// ---------------------------------------------------------------------------
// Courses, batches, faculty, FAQs — the approved knowledge base (PRD §8.3)
// ---------------------------------------------------------------------------
export const courses: Course[] = [
  { id: 'neet', name: 'NEET UG', exam: 'NEET UG', duration: '1–2 years', mode: 'Offline + Online', description: 'Complete NEET UG preparation — Physics, Chemistry, Botany & Zoology — with NCERT-focused teaching, weekly tests and All-India test series.', feeRange: '₹85,000 – ₹1,20,000', published: true },
  { id: 'jee', name: 'JEE Main + Advanced', exam: 'JEE Main + Advanced', duration: '1–2 years', mode: 'Offline + Online', description: 'JEE Main + Advanced preparation — Physics, Chemistry, Maths — with problem-solving drills, rank-predictor tests and doubt-clearing labs.', feeRange: '₹90,000 – ₹1,25,000', published: true },
  { id: 'c11', name: 'Class 11', exam: 'Foundation (NEET/JEE)', duration: '1 year', mode: 'Offline', description: 'Class 11 foundation batch — school syllabus + early NEET/JEE orientation, so students build concepts from day one.', feeRange: '₹55,000 – ₹70,000', published: true },
  { id: 'c12', name: 'Class 12', exam: 'Board + NEET/JEE', duration: '1 year', mode: 'Offline', description: 'Class 12 batch covering board exams alongside NEET/JEE preparation, with dedicated board-practical support.', feeRange: '₹60,000 – ₹75,000', published: true },
  { id: 'dropper', name: 'Dropper Batch', exam: 'NEET UG / JEE', duration: '1 year', mode: 'Offline + Online', description: 'Dedicated dropper batch for repeaters — full revision, intensive test series and personal mentoring for one focused attempt.', feeRange: '₹75,000 – ₹95,000', published: true },
];

export const batches: Batch[] = [
  { id: 'b1', courseId: 'neet', name: 'NEET Morning — Arjuna', startDate: '2026-12-14', timing: 'Morning 7:00 – 10:00 AM', mode: 'Offline', seatsTotal: 60, seatsFilled: 41, status: 'Filling fast' },
  { id: 'b2', courseId: 'neet', name: 'NEET Evening — Lakshya', startDate: '2026-12-21', timing: 'Evening 4:00 – 7:00 PM', mode: 'Offline', seatsTotal: 60, seatsFilled: 28, status: 'Open' },
  { id: 'b3', courseId: 'jee', name: 'JEE Morning — Rankers', startDate: '2026-12-14', timing: 'Morning 7:00 – 10:00 AM', mode: 'Hybrid', seatsTotal: 50, seatsFilled: 33, status: 'Filling fast' },
  { id: 'b4', courseId: 'jee', name: 'JEE Evening — Achievers', startDate: '2027-01-04', timing: 'Evening 4:00 – 7:00 PM', mode: 'Offline', seatsTotal: 50, seatsFilled: 12, status: 'Open' },
  { id: 'b5', courseId: 'dropper', name: 'Dropper — Second Innings', startDate: '2026-12-07', timing: 'Morning 7:00 – 10:00 AM', mode: 'Offline', seatsTotal: 40, seatsFilled: 26, status: 'Filling fast' },
  { id: 'b6', courseId: 'c11', name: 'Class 11 — Foundation', startDate: '2027-01-04', timing: 'Evening 4:00 – 7:00 PM', mode: 'Offline', seatsTotal: 60, seatsFilled: 19, status: 'Open' },
  { id: 'b7', courseId: 'c12', name: 'Class 12 — Board + NEET', startDate: '2027-01-04', timing: 'Morning 7:00 – 10:00 AM', mode: 'Offline', seatsTotal: 60, seatsFilled: 22, status: 'Open' },
];

export const faculty: Faculty[] = [
  { id: 'f1', name: 'Dr. Meera Kulkarni', subject: 'Biology (Botany + Zoology)', qualification: 'M.Sc., Ph.D. (Botany)', experienceYears: 14, bio: 'NEET Biology specialist; 14 years teaching, known for NCERT line-by-line coverage and diagram-based revision.' },
  { id: 'f2', name: 'Prof. Suresh Agrawal', subject: 'Physics', qualification: 'M.Sc. Physics, IIT Delhi', experienceYears: 16, bio: 'Physics faculty for NEET & JEE; focuses on numerical problem-solving and concept-first teaching.' },
  { id: 'f3', name: 'Dr. Kavita Jain', subject: 'Chemistry', qualification: 'M.Sc., Ph.D. (Organic Chemistry)', experienceYears: 12, bio: 'Chemistry faculty covering Physical, Organic and Inorganic; runs the weekly reaction-mechanism clinics.' },
  { id: 'f4', name: 'Mr. Arjun Mehta', subject: 'Mathematics (JEE)', qualification: 'B.Tech, IIT Bombay', experienceYears: 10, bio: 'JEE Maths faculty; ex-IITian who teaches calculus and algebra through previous-year question patterns.' },
];

export const faqs: Faq[] = [
  { id: 'faq1', question: 'What are the fees for NEET coaching?', answer: 'Our NEET UG course fee range is ₹85,000 – ₹1,20,000 depending on the batch and mode. Exact fees, installments and any scholarship are confirmed by our counselor after a demo class — the AI never quotes a final discounted fee.', language: 'English', published: true },
  { id: 'faq2', question: 'When do the new batches start?', answer: 'New NEET and JEE batches start on 14 December 2026 (morning) and 21 December 2026 (evening). The Dropper batch started on 7 December 2026 and still has seats. Class 11 and 12 batches start 4 January 2027.', language: 'English', published: true },
  { id: 'faq3', question: 'What are the class timings?', answer: 'Morning batch: 7:00 – 10:00 AM. Evening batch: 4:00 – 7:00 PM, Monday to Saturday. Sunday is reserved for weekly tests and doubt sessions.', language: 'English', published: true },
  { id: 'faq4', question: 'Where is the institute located?', answer: 'Apex NEET Academy, 3rd Floor, Sapphire Business Hub, AB Road, Vijay Nagar, Indore 452010. We are 5 minutes from Vijay Nagar Square; parking is available in the basement.', language: 'English', published: true },
  { id: 'faq5', question: 'Can I take a demo class before joining?', answer: 'Yes — every student can attend one free demo class for their course. You can book a slot here on WhatsApp; we will confirm the date, time and classroom, and send a reminder before the demo.', language: 'English', published: true },
  { id: 'faq6', question: 'Do you provide study material and test series?', answer: 'Yes. Printed NCERT-aligned modules, daily practice papers, weekly tests and an All-India test series are included in the course. Previous-year question banks are part of the material.', language: 'English', published: true },
  { id: 'faq7', question: 'Is there a hostel or transport facility?', answer: 'We do not run our own hostel, but we have partnered PGs within 1 km of the centre. A list of verified PGs is available at the front desk. There is no institute transport; the centre is on the AB Road bus route.', language: 'English', published: true },
  { id: 'faq8', question: 'NEET ki taiyari kab se shuru karni chahiye? (When should NEET preparation start?)', answer: 'NEET ki taiyari ideally Class 11 se shuru karni chahiye, lekin Dropper batch mein bhi ek saal mein poori taiyari possible hai. Hamare counselor aapke liye sahi batch suggest kar sakte hain.', language: 'English + Hindi', published: true },
  { id: 'faq9', question: 'What is the refund policy?', answer: 'Refund and installment questions are handled directly by our counselor, because they depend on the batch and the date of joining. I have flagged this for our counselor — they will call you within 2 working hours.', language: 'English', published: true },
  { id: 'faq10', question: 'Do you offer scholarships?', answer: 'Yes — scholarships are awarded on the basis of our entrance test and Class 10/12 board marks. The entrance test is held every Sunday at 10 AM. Exact scholarship slabs are confirmed by the counselor.', language: 'English', published: true },
];

// ---------------------------------------------------------------------------
// Demo slots & bookings (sample)
// ---------------------------------------------------------------------------
export const demoSlots: DemoSlot[] = [
  { id: 's1', courseId: 'neet', date: '2026-12-07', time: '7:00 – 10:00 AM', mode: 'Offline', capacity: 20, booked: 14 },
  { id: 's2', courseId: 'neet', date: '2026-12-07', time: '4:00 – 7:00 PM', mode: 'Offline', capacity: 20, booked: 9 },
  { id: 's3', courseId: 'jee', date: '2026-12-08', time: '7:00 – 10:00 AM', mode: 'Offline', capacity: 15, booked: 11 },
  { id: 's4', courseId: 'jee', date: '2026-12-08', time: '4:00 – 7:00 PM', mode: 'Online', capacity: 25, booked: 7 },
  { id: 's5', courseId: 'dropper', date: '2026-12-07', time: '7:00 – 10:00 AM', mode: 'Offline', capacity: 15, booked: 12 },
  { id: 's6', courseId: 'neet', date: '2026-12-09', time: '4:00 – 7:00 PM', mode: 'Offline', capacity: 20, booked: 5 },
  { id: 's7', courseId: 'c11', date: '2026-12-09', time: '4:00 – 7:00 PM', mode: 'Offline', capacity: 20, booked: 4 },
  { id: 's8', courseId: 'c12', date: '2026-12-10', time: '7:00 – 10:00 AM', mode: 'Offline', capacity: 20, booked: 6 },
];

export const demoBookings: DemoBooking[] = [
  { id: 'd1', leadId: 'l4', slotId: 's1', courseId: 'neet', date: '2026-12-07', time: '7:00 – 10:00 AM', mode: 'Offline', status: 'Booked', remindersSent: ['24h reminder'] },
  { id: 'd2', leadId: 'l5', slotId: 's3', courseId: 'jee', date: '2026-12-08', time: '7:00 – 10:00 AM', mode: 'Offline', status: 'Booked', remindersSent: ['24h reminder'] },
  { id: 'd3', leadId: 'l6', slotId: 's5', courseId: 'dropper', date: '2026-12-07', time: '7:00 – 10:00 AM', mode: 'Offline', status: 'Attended', remindersSent: ['24h reminder', '2h reminder'] },
  { id: 'd4', leadId: 'l7', slotId: 's2', courseId: 'neet', date: '2026-12-07', time: '4:00 – 7:00 PM', mode: 'Offline', status: 'No-show', remindersSent: ['24h reminder', '2h reminder'] },
  { id: 'd5', leadId: 'l8', slotId: 's1', courseId: 'neet', date: '2026-12-07', time: '7:00 – 10:00 AM', mode: 'Offline', status: 'Attended', remindersSent: ['24h reminder', '2h reminder'] },
  { id: 'd6', leadId: 'l9', slotId: 's6', courseId: 'neet', date: '2026-12-09', time: '4:00 – 7:00 PM', mode: 'Offline', status: 'Booked', remindersSent: [] },
  { id: 'd7', leadId: 'l10', slotId: 's4', courseId: 'jee', date: '2026-12-08', time: '4:00 – 7:00 PM', mode: 'Online', status: 'Rescheduled', remindersSent: ['24h reminder'] },
];

// ---------------------------------------------------------------------------
// Follow-up sequences (PRD §8.5)
// ---------------------------------------------------------------------------
export const sequences: Sequence[] = [
  {
    id: 'seq1', name: 'New enquiry — no reply', trigger: 'New enquiry with no reply',
    active: true, enrolledLeads: 34,
    steps: [
      { id: 'seq1-s1', dayOffset: 1, channel: 'WhatsApp', template: 'followup_day1', message: 'Hi {name}, aapne {course} ke baare mein poocha tha. Kya aapko batch details bheju? (You asked about {course} — shall I send batch details?)' },
      { id: 'seq1-s2', dayOffset: 3, channel: 'WhatsApp', template: 'followup_day3', message: 'Hi {name}, hamara naya {course} batch 14 Dec se shuru ho raha hai. Ek free demo class book karna chahenge?' },
      { id: 'seq1-s3', dayOffset: 7, channel: 'WhatsApp', template: 'followup_day7', message: 'Hi {name}, ye hamari taraf se aakhri reminder hai. Agar aapko {course} ki jaankari chahiye to reply karein — hum madad ke liye yahin hain.' },
    ],
  },
  {
    id: 'seq2', name: 'Demo booked — reminders', trigger: 'Demo booked',
    active: true, enrolledLeads: 21,
    steps: [
      { id: 'seq2-s1', dayOffset: 0, channel: 'WhatsApp', template: 'demo_confirm', message: 'Demo class confirmed! {course} — {date}, {time} at Apex NEET Academy, Vijay Nagar, Indore. Please arrive 15 minutes early.' },
      { id: 'seq2-s2', dayOffset: -1, channel: 'WhatsApp', template: 'demo_reminder_24h', message: 'Reminder: aapki demo class kal {time} hai. Kal milte hain! (Your demo class is tomorrow at {time}.)' },
      { id: 'seq2-s3', dayOffset: 0, channel: 'WhatsApp', template: 'demo_reminder_2h', message: 'Reminder: aapki demo class aaj {time} hai. Classroom: 3rd Floor, Sapphire Business Hub.' },
    ],
  },
  {
    id: 'seq3', name: 'Demo attended — post-demo nurture', trigger: 'Demo attended',
    active: true, enrolledLeads: 18,
    steps: [
      { id: 'seq3-s1', dayOffset: 0, channel: 'WhatsApp', template: 'demo_thanks', message: 'Thank you for attending the demo, {name}! Kaisa laga aapko demo class? (How did you find the demo class?)' },
      { id: 'seq3-s2', dayOffset: 1, channel: 'WhatsApp', template: 'fee_details', message: 'Hi {name}, jaise vaada kiya tha — {course} ki fee details aur batch start dates yeh rahi. Koi sawaal ho to poochiye.' },
      { id: 'seq3-s3', dayOffset: 2, channel: 'WhatsApp', template: 'objection_handle', message: 'Hi {name}, kai parents ko fees ya timing ko lekar sawaal hote hain. Aapki koi chinta ho to bataiye — hum counselor se baat kara denge.' },
      { id: 'seq3-s4', dayOffset: 3, channel: 'WhatsApp', template: 'counselor_call_task', message: 'Counselor call task: {name} (Hot lead) — demo attended 3 days ago, no enrollment yet. Call today.' },
    ],
  },
  {
    id: 'seq4', name: 'Demo no-show — recovery', trigger: 'Demo no-show',
    active: true, enrolledLeads: 9,
    steps: [
      { id: 'seq4-s1', dayOffset: 0, channel: 'WhatsApp', template: 'noshow_2h', message: 'Hi {name}, aaj aapki demo class thi aur humne aapko miss kiya. Kya hum dobara slot book karein?' },
      { id: 'seq4-s2', dayOffset: 1, channel: 'WhatsApp', template: 'noshow_nextday', message: 'Hi {name}, demo reschedule karna ho to is message par reply karein — naye slots available hain.' },
    ],
  },
  {
    id: 'seq5', name: 'Fee discussion — follow-up', trigger: 'Fee discussion',
    active: false, enrolledLeads: 12,
    steps: [
      { id: 'seq5-s1', dayOffset: 1, channel: 'WhatsApp', template: 'fee_followup', message: 'Hi {name}, fees par koi sawaal ho to hamare counselor aapse baat kar sakte hain. Ek short call schedule karein?' },
      { id: 'seq5-s2', dayOffset: 3, channel: 'WhatsApp', template: 'fee_installment', message: 'Hi {name}, installment options ke baare mein jaanna chahenge? Counselor aapko poori details de sakte hain.' },
    ],
  },
];

// ---------------------------------------------------------------------------
// Leads — 18 sample leads across the 9 pipeline stages (PRD §8.7)
// Phones are fictional (+91 98XXX) sample numbers.
// ---------------------------------------------------------------------------
export const leads: Lead[] = [
  { id: 'l1', name: 'Aarav Gupta', phone: '+91 98260 11101', email: 'aarav.gupta@example.in', course: 'NEET UG', classLevel: 'Class 12', targetYear: 2027, timing: 'Morning 7-10am', location: 'Vijay Nagar, Indore', source: 'Meta Ads', campaign: 'NEET 2027 — Vijay Nagar', stage: 'New enquiry', category: 'Hot', score: 82, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Asked about fees or installment (+15)', 'Asked about batch start date (+10)', 'Requested counselor callback (+25)'], counselorId: 'c1', consent: 'Opted in', optedOut: false, notes: ['Father called after seeing Meta ad. Wants morning batch.'], createdAt: '2026-12-05', lastActivityAt: '2026-12-06', nextAction: 'Call today — Hot lead, asked for fee details' },
  { id: 'l2', name: 'Ishita Sharma', phone: '+91 98260 11102', course: 'JEE Main + Advanced', classLevel: 'Class 11', targetYear: 2028, timing: 'Evening 4-7pm', location: 'Palasia, Indore', source: 'Google', campaign: 'JEE Indore search', stage: 'New enquiry', category: 'Warm', score: 55, scoreSignals: ['Currently in Class 11/12 or dropper (+20)', 'Asked about batch start date (+10)'], counselorId: 'c2', consent: 'Opted in', optedOut: false, notes: [], createdAt: '2026-12-06', lastActivityAt: '2026-12-06', nextAction: 'Send course + batch details on WhatsApp' },
  { id: 'l3', name: 'Kabir Singh', phone: '+91 98260 11103', course: 'NEET UG', classLevel: 'Dropper', targetYear: 2027, location: 'Rau, Indore', source: 'Walk-in', campaign: 'Walk-in — Dec', stage: 'Contacted', category: 'Warm', score: 60, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Asked about batch start date (+10)'], counselorId: 'c1', consent: 'Opted in', optedOut: false, notes: ['Visited centre with mother. Interested in Dropper batch.'], createdAt: '2026-12-04', lastActivityAt: '2026-12-05', nextAction: 'Book demo slot for Dropper batch' },
  { id: 'l4', name: 'Meera Nair', phone: '+91 98260 11104', course: 'NEET UG', classLevel: 'Class 12', targetYear: 2027, timing: 'Morning 7-10am', location: 'Bengali Square, Indore', source: 'Meta Ads', campaign: 'NEET 2027 — Girls', stage: 'Demo booked', category: 'Hot', score: 78, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Asked about fees or installment (+15)', 'Asked about batch start date (+10)'], counselorId: 'c1', consent: 'Opted in', optedOut: false, notes: ['Demo booked for 7 Dec, 7 AM. Mother will accompany.'], createdAt: '2026-12-03', lastActivityAt: '2026-12-06', nextAction: 'Demo tomorrow 7 AM — 2h reminder due' },
  { id: 'l5', name: 'Arjun Patel', phone: '+91 98260 11105', course: 'JEE Main + Advanced', classLevel: 'Class 12', targetYear: 2027, timing: 'Morning 7-10am', location: 'Scheme 54, Indore', source: 'Website', campaign: 'Website form', stage: 'Demo booked', category: 'Hot', score: 75, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Asked about fees or installment (+15)', 'Asked about batch start date (+10)'], counselorId: 'c2', consent: 'Opted in', optedOut: false, notes: [], createdAt: '2026-12-03', lastActivityAt: '2026-12-05', nextAction: 'Demo 8 Dec, 7 AM — confirm attendance' },
  { id: 'l6', name: 'Sana Khan', phone: '+91 98260 11106', course: 'Dropper Batch', classLevel: 'Dropper', targetYear: 2027, timing: 'Morning 7-10am', location: 'Khajrana, Indore', source: 'Referral', campaign: 'Referral — Sana', stage: 'Demo attended', category: 'Hot', score: 92, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Attended demo class (+30)', 'Asked about fees or installment (+15)'], counselorId: 'c3', consent: 'Opted in', optedOut: false, notes: ['Loved the demo. Father asked about installment options — escalated to counselor.'], createdAt: '2026-12-01', lastActivityAt: '2026-12-06', nextAction: 'Counselor call — fee discussion, day 3 task' },
  { id: 'l7', name: 'Rohan Verma', phone: '+91 98260 11107', course: 'NEET UG', classLevel: 'Class 11', targetYear: 2028, location: 'Sudama Nagar, Indore', source: 'Meta Ads', campaign: 'NEET 2027 — Vijay Nagar', stage: 'Demo booked', category: 'Warm', score: 48, scoreSignals: ['Currently in Class 11/12 or dropper (+20)', 'Asked about batch start date (+10)', 'No response after 3 follow-ups (−20)'], counselorId: 'c2', consent: 'Opted in', optedOut: false, notes: ['Booked demo but did not attend on 7 Dec — no-show recovery sent.'], createdAt: '2026-12-02', lastActivityAt: '2026-12-06', nextAction: 'No-show recovery — offer reschedule' },
  { id: 'l8', name: 'Anaya Deshmukh', phone: '+91 98260 11108', course: 'NEET UG', classLevel: 'Class 12', targetYear: 2027, timing: 'Evening 4-7pm', location: 'Vijay Nagar, Indore', source: 'Google', campaign: 'NEET Indore search', stage: 'Fee discussion', category: 'Hot', score: 88, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Attended demo class (+30)', 'Asked about fees or installment (+15)'], counselorId: 'c1', consent: 'Opted in', optedOut: false, notes: ['Attended demo, discussing fee installments with Priya.'], createdAt: '2026-11-28', lastActivityAt: '2026-12-06', nextAction: 'Share installment plan + payment link' },
  { id: 'l9', name: 'Dev Malhotra', phone: '+91 98260 11109', course: 'NEET UG', classLevel: 'Class 12', targetYear: 2027, timing: 'Evening 4-7pm', location: 'LIG Colony, Indore', source: 'Meta Ads', campaign: 'NEET 2027 — Vijay Nagar', stage: 'Demo booked', category: 'Warm', score: 62, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Asked about batch start date (+10)'], counselorId: 'c3', consent: 'Opted in', optedOut: false, notes: [], createdAt: '2026-12-04', lastActivityAt: '2026-12-05', nextAction: 'Demo 9 Dec, 4 PM — 24h reminder due' },
  { id: 'l10', name: 'Tanvi Joshi', phone: '+91 98260 11110', course: 'JEE Main + Advanced', classLevel: 'Class 11', targetYear: 2028, timing: 'Evening 4-7pm', location: 'Annapurna, Indore', source: 'Website', campaign: 'Website form', stage: 'Qualified', category: 'Warm', score: 58, scoreSignals: ['Currently in Class 11/12 or dropper (+20)', 'Asked about fees or installment (+15)', 'Asked about batch start date (+10)'], counselorId: 'c2', consent: 'Opted in', optedOut: false, notes: ['Qualified by AI — wants evening JEE batch. Demo rescheduled once.'], createdAt: '2026-12-02', lastActivityAt: '2026-12-05', nextAction: 'Confirm rescheduled demo slot' },
  { id: 'l11', name: 'Yash Thakur', phone: '+91 98260 11111', course: 'JEE Main + Advanced', classLevel: 'Dropper', targetYear: 2027, location: 'Mhow, Indore', source: 'Referral', campaign: 'Referral — Yash', stage: 'Enrolled', category: 'Hot', score: 95, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Attended demo class (+30)', 'Asked about fees or installment (+15)', 'Requested counselor callback (+25)'], counselorId: 'c1', consent: 'Opted in', optedOut: false, notes: ['Enrolled in JEE Morning Rankers batch. Fee paid (sample).'], createdAt: '2026-11-20', lastActivityAt: '2026-12-03', nextAction: 'Welcome message + batch joining details' },
  { id: 'l12', name: 'Priya Nair', phone: '+91 98260 11112', course: 'Class 11', classLevel: 'Class 11', targetYear: 2028, location: 'Vijay Nagar, Indore', source: 'Walk-in', campaign: 'Walk-in — Dec', stage: 'Contacted', category: 'Cold', score: 30, scoreSignals: ['Currently in Class 11/12 or dropper (+20)', 'Asked about batch start date (+10)'], counselorId: 'c3', consent: 'Opted in', optedOut: false, notes: ['Just exploring for next year.'], createdAt: '2026-12-05', lastActivityAt: '2026-12-05', nextAction: 'Nurture — send foundation batch info' },
  { id: 'l13', name: 'Nikhil Rao', phone: '+91 98260 11113', course: 'NEET UG', classLevel: 'Class 12', targetYear: 2027, location: 'Rajendra Nagar, Indore', source: 'Meta Ads', campaign: 'NEET 2027 — Vijay Nagar', stage: 'Qualified', category: 'Warm', score: 65, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Asked about fees or installment (+15)'], counselorId: 'c2', consent: 'Opted in', optedOut: false, notes: [], createdAt: '2026-12-03', lastActivityAt: '2026-12-06', nextAction: 'Offer demo slots' },
  { id: 'l14', name: 'Sara Ali', phone: '+91 98260 11114', course: 'Class 12', classLevel: 'Class 12', targetYear: 2027, timing: 'Morning 7-10am', location: 'Old Palasia, Indore', source: 'Google', campaign: 'Class 12 search', stage: 'Fee discussion', category: 'Hot', score: 84, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Attended demo class (+30)', 'Requested counselor callback (+25)'], counselorId: 'c3', consent: 'Opted in', optedOut: false, notes: ['Mother wants to meet counselor in person before paying.'], createdAt: '2026-11-29', lastActivityAt: '2026-12-06', nextAction: 'Schedule centre visit with counselor' },
  { id: 'l15', name: 'Aditya Singh', phone: '+91 98260 11115', course: 'JEE Main + Advanced', classLevel: 'Class 12', targetYear: 2027, location: 'Bhawarkuan, Indore', source: 'Meta Ads', campaign: 'JEE 2027 — Indore', stage: 'Lost', category: 'Lost', score: 15, scoreSignals: ['No response after 3 follow-ups (−20)', 'Opted out — Disqualified'], counselorId: 'c2', consent: 'Opted out', optedOut: true, notes: ['Replied STOP on 4 Dec. All automation stopped immediately.'], createdAt: '2026-11-25', lastActivityAt: '2026-12-04', nextAction: 'None — opted out, do not message' },
  { id: 'l16', name: 'Kavya Iyer', phone: '+91 98260 11116', course: 'NEET UG', classLevel: 'Class 11', targetYear: 2028, location: 'Vijay Nagar, Indore', source: 'Referral', campaign: 'Referral — Kavya', stage: 'Enrolled', category: 'Hot', score: 90, scoreSignals: ['Currently in Class 11/12 or dropper (+20)', 'Attended demo class (+30)', 'Asked about fees or installment (+15)', 'Requested counselor callback (+25)'], counselorId: 'c1', consent: 'Opted in', optedOut: false, notes: ['Enrolled in NEET Evening Lakshya batch.'], createdAt: '2026-11-22', lastActivityAt: '2026-12-02', nextAction: 'Welcome message + batch joining details' },
  { id: 'l17', name: 'Vikram Yadav', phone: '+91 98260 11117', course: 'Dropper Batch', classLevel: 'Dropper', targetYear: 2027, timing: 'Morning 7-10am', location: 'Dewas Naka, Indore', source: 'Google', campaign: 'Dropper Indore search', stage: 'Demo attended', category: 'Warm', score: 70, scoreSignals: ['Target exam within 12 months (+25)', 'Currently in Class 11/12 or dropper (+20)', 'Attended demo class (+30)'], counselorId: 'c3', consent: 'Opted in', optedOut: false, notes: ['Attended dropper demo, comparing with another institute.'], createdAt: '2026-12-01', lastActivityAt: '2026-12-05', nextAction: 'Day-2 objection handling message due' },
  { id: 'l18', name: 'Riya Kapoor', phone: '+91 98260 11118', course: 'NEET UG', classLevel: 'Class 12', targetYear: 2027, location: 'Saket, Indore', source: 'Meta Ads', campaign: 'NEET 2027 — Vijay Nagar', stage: 'Invalid', category: 'Invalid', score: 0, scoreSignals: ['Opted out — Disqualified'], counselorId: 'c1', consent: 'Pending', optedOut: false, notes: ['Wrong number — belongs to a different family. Marked invalid.'], createdAt: '2026-12-06', lastActivityAt: '2026-12-06', nextAction: 'None — invalid lead' },
];

// ---------------------------------------------------------------------------
// Lead intelligence signals (SAMPLE — one entry per lead, derived from each
// lead's stage / score / notes above; consumed by src/lib/intelligence.ts)
// ---------------------------------------------------------------------------
export const leadSignals: Record<string, LeadSignals> = {
  l1: { intent: 'Wants NEET admission for son — asked fees and a discount', urgency: 'High', budgetSignal: 'Asked about discount', preferredMode: 'Morning batch (offline)', persona: 'parent', objections: ['Fees'], engagementScore: 88, lastActivityHours: 4, channels: ['WhatsApp', 'Voice (missed call)'] },
  l2: { intent: 'Exploring JEE coaching for Class 11, evening batch', urgency: 'Medium', budgetSignal: 'No budget discussion yet', preferredMode: 'Evening batch (offline)', persona: 'parent', objections: [], engagementScore: 62, lastActivityHours: 3, channels: ['WhatsApp'] },
  l3: { intent: 'Dropper interested in dedicated repeater batch after centre visit', urgency: 'Medium', budgetSignal: 'No budget discussion yet', preferredMode: 'Morning batch (offline)', persona: 'parent', objections: [], engagementScore: 65, lastActivityHours: 30, channels: ['WhatsApp', 'Voice (missed call)'] },
  l4: { intent: 'NEET demo booked — mother accompanying, morning batch', urgency: 'High', budgetSignal: 'Asked about fees', preferredMode: 'Morning batch (offline)', persona: 'parent', objections: [], engagementScore: 80, lastActivityHours: 5, channels: ['WhatsApp'] },
  l5: { intent: 'JEE demo booked for 8 Dec morning', urgency: 'High', budgetSignal: 'Asked about fees', preferredMode: 'Morning batch (offline)', persona: 'student', objections: [], engagementScore: 72, lastActivityHours: 28, channels: ['WhatsApp', 'Website chat'] },
  l6: { intent: 'Attended Dropper demo, loved it — ready to discuss payment', urgency: 'High', budgetSignal: 'Asked about installments', preferredMode: 'Morning batch (offline)', persona: 'parent', objections: ['Fees'], engagementScore: 92, lastActivityHours: 3, channels: ['WhatsApp'] },
  l7: { intent: 'Booked NEET demo but did not attend — needs reschedule', urgency: 'Medium', budgetSignal: 'No budget discussion yet', preferredMode: 'Not specified', persona: 'parent', objections: ['Timing'], engagementScore: 38, lastActivityHours: 26, channels: ['WhatsApp'] },
  l8: { intent: 'Attended demo, actively discussing fee installments', urgency: 'High', budgetSignal: 'Asked about installments', preferredMode: 'Evening batch (offline)', persona: 'parent', objections: ['Fees'], engagementScore: 90, lastActivityHours: 4, channels: ['WhatsApp'] },
  l9: { intent: 'NEET demo booked for 9 Dec evening', urgency: 'Medium', budgetSignal: 'No budget discussion yet', preferredMode: 'Evening batch (offline)', persona: 'parent', objections: [], engagementScore: 58, lastActivityHours: 30, channels: ['WhatsApp'] },
  l10: { intent: 'Qualified — wants JEE evening batch, demo rescheduled once', urgency: 'Medium', budgetSignal: 'Asked about fees', preferredMode: 'Evening batch', persona: 'student', objections: ['Timing'], engagementScore: 60, lastActivityHours: 32, channels: ['Website chat', 'WhatsApp'] },
  l11: { intent: 'Enrolled in JEE Morning Rankers batch', urgency: 'Low', budgetSignal: 'Fee paid (sample)', preferredMode: 'Morning batch (offline)', persona: 'student', objections: [], engagementScore: 85, lastActivityHours: 72, channels: ['WhatsApp'] },
  l12: { intent: 'Just exploring Class 11 foundation for next year', urgency: 'Low', budgetSignal: 'No budget discussion yet', preferredMode: 'Not specified', persona: 'parent', objections: [], engagementScore: 25, lastActivityHours: 30, channels: ['WhatsApp'] },
  l13: { intent: 'Asked NEET fees on Instagram at night — parent of Class 12 student', urgency: 'Medium', budgetSignal: 'Asked about fees', preferredMode: 'Not specified', persona: 'parent', objections: [], engagementScore: 68, lastActivityHours: 6, channels: ['Instagram DM', 'WhatsApp'] },
  l14: { intent: 'In fee discussion — mother wants to meet counselor in person before paying', urgency: 'High', budgetSignal: 'Asked about installments', preferredMode: 'Morning batch (offline)', persona: 'parent', objections: ['Fees'], engagementScore: 84, lastActivityHours: 5, channels: ['WhatsApp'] },
  l15: { intent: 'Opted out — replied STOP, do not contact', urgency: 'Low', budgetSignal: 'No budget discussion', preferredMode: 'Not specified', persona: 'parent', objections: [], engagementScore: 5, lastActivityHours: 58, channels: ['WhatsApp'] },
  l16: { intent: 'Enrolled in NEET Evening Lakshya batch', urgency: 'Low', budgetSignal: 'Fee paid (sample)', preferredMode: 'Evening batch (offline)', persona: 'parent', objections: [], engagementScore: 82, lastActivityHours: 96, channels: ['WhatsApp'] },
  l17: { intent: 'Attended Dropper demo, comparing with another institute', urgency: 'Medium', budgetSignal: 'No budget discussion yet', preferredMode: 'Morning batch (offline)', persona: 'student', objections: ['Comparing institutes'], engagementScore: 66, lastActivityHours: 30, channels: ['WhatsApp'] },
  l18: { intent: 'Invalid — wrong number, belongs to a different family', urgency: 'Low', budgetSignal: 'No budget discussion', preferredMode: 'Not specified', persona: 'parent', objections: [], engagementScore: 0, lastActivityHours: 8, channels: ['WhatsApp'] },
};

// ---------------------------------------------------------------------------
// WhatsApp conversations (sample threads, PRD §7 Journey 1)
// ---------------------------------------------------------------------------
export const conversations: Conversation[] = [
  {
    id: 'conv1', leadId: 'l1', channel: 'WhatsApp', handledBy: 'ai', unread: 2, lastMessageAt: '2026-12-06T10:24:00',
    messages: [
      { id: 'm1', conversationId: 'conv1', sender: 'parent', direction: 'inbound', text: 'Hi, I saw your ad. My son is in Class 12 and wants to prepare for NEET. What are the fees?', time: '2026-12-05T18:02:00', status: 'read' },
      { id: 'm2', conversationId: 'conv1', sender: 'ai', direction: 'outbound', text: 'Namaste! Welcome to Apex NEET Academy, Indore. 🙏 I can help you with NEET preparation details. First, may I know — is your son in Class 11, Class 12, or is he a dropper?', time: '2026-12-05T18:02:00', status: 'read', source: 'Qualification flow — Step 1 (course/class)', confidence: 0.98 },
      { id: 'm3', conversationId: 'conv1', sender: 'parent', direction: 'inbound', text: 'Class 12, target NEET 2027', time: '2026-12-05T18:05:00', status: 'read' },
      { id: 'm4', conversationId: 'conv1', sender: 'ai', direction: 'outbound', text: 'Thank you! For Class 12 students targeting NEET 2027, our batch starts 14 December. Which timing suits him better — Morning 7–10 AM or Evening 4–7 PM?', time: '2026-12-05T18:05:00', status: 'read', source: 'Knowledge base — Batches', confidence: 0.97 },
      { id: 'm5', conversationId: 'conv1', sender: 'parent', direction: 'inbound', text: 'Morning batch. And fees?', time: '2026-12-05T18:07:00', status: 'read' },
      { id: 'm6', conversationId: 'conv1', sender: 'ai', direction: 'outbound', text: 'Our NEET UG course fee range is ₹85,000 – ₹1,20,000 depending on the batch and mode. The exact fee and installment options are confirmed by our counselor after a demo class. Shall I book a free demo class for Aarav in the Morning batch?', time: '2026-12-05T18:07:00', status: 'read', source: 'FAQ — Fees', confidence: 0.96 },
      { id: 'm7', conversationId: 'conv1', sender: 'parent', direction: 'inbound', text: 'Yes, book for Monday 7 Dec morning. Also can I get some discount?', time: '2026-12-06T10:24:00', status: 'read' },
      { id: 'm8', conversationId: 'conv1', sender: 'ai', direction: 'outbound', text: 'Done — I have noted the demo request for Monday, 7 Dec, 7:00 AM (Morning batch). Our counselor Priya Sharma will confirm the slot shortly. On discounts — scholarship and fee decisions are made by our counselor, so I have flagged this for Priya. She will call you within 2 working hours. 🙏', time: '2026-12-06T10:24:00', status: 'delivered', source: 'Escalation — discount request → counselor', confidence: 1.0 },
    ],
  },
  {
    id: 'conv2', channel: 'WhatsApp', leadId: 'l6', handledBy: 'human', unread: 0, lastMessageAt: '2026-12-06T09:12:00',
    messages: [
      { id: 'm1', conversationId: 'conv2', sender: 'parent', direction: 'inbound', text: 'Hi, my daughter is a dropper. She gave NEET last year. Do you have a separate batch for droppers?', time: '2026-12-01T11:20:00', status: 'read' },
      { id: 'm2', conversationId: 'conv2', sender: 'ai', direction: 'outbound', text: 'Yes! We have a dedicated Dropper batch — "Second Innings" — starting 7 December, Morning 7–10 AM, offline at our Vijay Nagar centre. It is a full one-year revision + intensive test series batch for repeaters.', time: '2026-12-01T11:20:00', status: 'read', source: 'Knowledge base — Batches', confidence: 0.97 },
      { id: 'm3', conversationId: 'conv2', sender: 'parent', direction: 'inbound', text: 'Great. Can she attend a demo tomorrow?', time: '2026-12-01T11:25:00', status: 'read' },
      { id: 'm4', conversationId: 'conv2', sender: 'ai', direction: 'outbound', text: 'Of course! Demo booked for tomorrow, 7 Dec, 7:00 AM — Dropper batch, Apex NEET Academy, 3rd Floor, Sapphire Business Hub, AB Road, Vijay Nagar. Please arrive 15 minutes early. I will send a reminder 2 hours before. 👍', time: '2026-12-01T11:25:00', status: 'read', source: 'Demo booking — slot s5', confidence: 0.99 },
      { id: 'm5', conversationId: 'conv2', sender: 'parent', direction: 'inbound', text: 'She attended the demo today. She liked it. Can we pay fees in installments?', time: '2026-12-06T09:10:00', status: 'read' },
      { id: 'm6', conversationId: 'conv2', sender: 'counselor', direction: 'outbound', text: 'Hi, this is Ananya from Apex NEET Academy. So glad Sana liked the demo! Yes, installment options are available — I will call you at 4 PM today and share the plan. Is that a good time?', time: '2026-12-06T09:12:00', status: 'read' },
    ],
  },
  {
    id: 'conv3', channel: 'WhatsApp', leadId: 'l4', handledBy: 'ai', unread: 1, lastMessageAt: '2026-12-06T08:40:00',
    messages: [
      { id: 'm1', conversationId: 'conv3', sender: 'parent', direction: 'inbound', text: 'Namaste, mujhe NEET coaching ke baare mein jaanna hai. Meri beti Class 12 mein hai.', time: '2026-12-03T16:40:00', status: 'read' },
      { id: 'm2', conversationId: 'conv3', sender: 'ai', direction: 'outbound', text: 'Namaste! 🙏 Apex NEET Academy mein aapka swagat hai. Aapki beti NEET 2027 ke liye taiyari kar rahi hain? Class 12 ke liye hamara naya batch 14 December se shuru ho raha hai — Morning 7–10 AM ya Evening 4–7 PM, kaunsa timing theek rahega?', time: '2026-12-03T16:40:00', status: 'read', source: 'Qualification flow — Step 1 (Hindi)', confidence: 0.95 },
      { id: 'm3', conversationId: 'conv3', sender: 'parent', direction: 'inbound', text: 'Morning batch theek hai. Demo class kab hai?', time: '2026-12-03T16:55:00', status: 'read' },
      { id: 'm4', conversationId: 'conv3', sender: 'ai', direction: 'outbound', text: 'Demo class Monday, 7 Dec, 7:00 AM ko hai — Morning batch, Vijay Nagar centre. Main aapki booking confirm kar doon?', time: '2026-12-03T16:55:00', status: 'read', source: 'Demo booking — slot s1', confidence: 0.98 },
      { id: 'm5', conversationId: 'conv3', sender: 'parent', direction: 'inbound', text: 'Haan, confirm kar dijiye', time: '2026-12-06T08:40:00', status: 'read' },
      { id: 'm6', conversationId: 'conv3', sender: 'ai', direction: 'outbound', text: 'Confirmed! ✅ Demo class: Monday, 7 Dec, 7:00 AM, Apex NEET Academy, Vijay Nagar, Indore. Reminder 2 ghante pehle bhej diya jayega. Kripya 15 minute pehle pahunchein.', time: '2026-12-06T08:40:00', status: 'delivered', source: 'Demo booking — slot s1', confidence: 0.99 },
    ],
  },
  {
    id: 'conv4', channel: 'WhatsApp', leadId: 'l15', handledBy: 'ai', unread: 0, lastMessageAt: '2026-12-04T19:30:00',
    messages: [
      { id: 'm1', conversationId: 'conv4', sender: 'parent', direction: 'inbound', text: 'Hi, JEE coaching fees kya hai?', time: '2026-11-25T10:00:00', status: 'read' },
      { id: 'm2', conversationId: 'conv4', sender: 'ai', direction: 'outbound', text: 'Namaste! Our JEE Main + Advanced fee range is ₹90,000 – ₹1,25,000. May I know which class your son is in — Class 11, 12, or dropper?', time: '2026-11-25T10:00:00', status: 'read', source: 'FAQ — Fees', confidence: 0.96 },
      { id: 'm3', conversationId: 'conv4', sender: 'parent', direction: 'inbound', text: 'STOP. Do not message me again.', time: '2026-12-04T19:30:00', status: 'read' },
      { id: 'm4', conversationId: 'conv4', sender: 'ai', direction: 'outbound', text: 'Understood. You have been unsubscribed — we will not send you any further messages. If you change your mind, just message us again. Thank you.', time: '2026-12-04T19:30:00', status: 'delivered', source: 'Compliance — opt-out (STOP)', confidence: 1.0 },
    ],
  },
  {
    id: 'conv5', channel: 'WhatsApp', leadId: 'l8', handledBy: 'human', unread: 0, lastMessageAt: '2026-12-05T20:15:00',
    messages: [
      { id: 'm1', conversationId: 'conv5', sender: 'parent', direction: 'inbound', text: 'My daughter attended the demo yesterday. Who teaches Physics?', time: '2026-12-05T12:00:00', status: 'read' },
      { id: 'm2', conversationId: 'conv5', sender: 'ai', direction: 'outbound', text: 'Physics is taught by Prof. Suresh Agrawal (M.Sc. Physics, IIT Delhi) — 16 years of experience teaching NEET & JEE Physics. He focuses on numerical problem-solving and concept-first teaching.', time: '2026-12-05T12:00:00', status: 'read', source: 'Knowledge base — Faculty', confidence: 0.98 },
      { id: 'm3', conversationId: 'conv5', sender: 'parent', direction: 'inbound', text: 'Good. We are worried about fees — can we pay in 3 installments?', time: '2026-12-05T20:10:00', status: 'read' },
      { id: 'm4', conversationId: 'conv5', sender: 'counselor', direction: 'outbound', text: 'Hi, this is Priya Sharma, your counselor. Yes — 3 installments are possible for the NEET course. I will share the installment schedule on call tomorrow at 11 AM. Shall I confirm that call?', time: '2026-12-05T20:15:00', status: 'read' },
    ],
  },
  {
    id: 'conv6', channel: 'WhatsApp', leadId: 'l2', handledBy: 'ai', unread: 3, lastMessageAt: '2026-12-06T11:05:00',
    messages: [
      { id: 'm1', conversationId: 'conv6', sender: 'parent', direction: 'inbound', text: 'Hello, I want JEE coaching details for my son in Class 11.', time: '2026-12-06T10:58:00', status: 'read' },
      { id: 'm2', conversationId: 'conv6', sender: 'ai', direction: 'outbound', text: 'Hello! Welcome to Apex NEET Academy. For Class 11 students targeting JEE 2028, we have a Foundation + JEE batch. Which timing suits him — Morning 7–10 AM or Evening 4–7 PM?', time: '2026-12-06T10:58:00', status: 'read', source: 'Qualification flow — Step 1', confidence: 0.97 },
      { id: 'm3', conversationId: 'conv6', sender: 'parent', direction: 'inbound', text: 'Evening batch. Where is your centre located?', time: '2026-12-06T11:05:00', status: 'read' },
      { id: 'm4', conversationId: 'conv6', sender: 'ai', direction: 'outbound', text: 'We are at 3rd Floor, Sapphire Business Hub, AB Road, Vijay Nagar, Indore 452010 — 5 minutes from Vijay Nagar Square. Shall I book a free demo class for the Evening JEE batch?', time: '2026-12-06T11:05:00', status: 'delivered', source: 'FAQ — Location', confidence: 0.99 },
    ],
  },
  {
    id: 'conv7', leadId: 'l13', channel: 'Instagram DM', handledBy: 'ai', unread: 1, lastMessageAt: '2026-12-06T22:14:00',
    messages: [
      { id: 'm1', conversationId: 'conv7', sender: 'parent', direction: 'inbound', text: 'Hi, saw your NEET post. My daughter is in Class 12 — what are the fees?', time: '2026-12-06T22:11:00', status: 'read' },
      { id: 'm2', conversationId: 'conv7', sender: 'ai', direction: 'outbound', text: 'Namaste! 🙏 Our NEET UG fee range is ₹85,000 – ₹1,20,000 depending on the batch. For Class 12 targeting NEET 2027, the new batch starts 14 December — Morning 7–10 AM or Evening 4–7 PM.', time: '2026-12-06T22:12:00', status: 'read', source: 'FAQ — Fees', confidence: 0.95 },
      { id: 'm3', conversationId: 'conv7', sender: 'parent', direction: 'inbound', text: 'Evening batch. Can she try a demo class first?', time: '2026-12-06T22:14:00', status: 'read' },
      { id: 'm4', conversationId: 'conv7', sender: 'ai', direction: 'outbound', text: 'Yes — one free demo class is available. Instagram DMs are easy to miss at night, so shall I continue this on WhatsApp and book her demo there? Just confirm your WhatsApp number is the best one to reach you on.', time: '2026-12-06T22:14:00', status: 'delivered', source: 'Qualification flow — channel handoff (Instagram → WhatsApp)', confidence: 0.93 },
    ],
  },
  {
    id: 'conv8', leadId: 'l10', channel: 'Website chat', handledBy: 'ai', unread: 0, lastMessageAt: '2026-12-05T19:32:00',
    messages: [
      { id: 'm1', conversationId: 'conv8', sender: 'parent', direction: 'inbound', text: 'Hi, I am Tanvi, Class 11. I want JEE coaching — is there an evening batch? School gets over late.', time: '2026-12-05T19:30:00', status: 'read' },
      { id: 'm2', conversationId: 'conv8', sender: 'ai', direction: 'outbound', text: 'Hi Tanvi! Yes — our JEE Evening "Achievers" batch runs 4:00 – 7:00 PM and starts 4 January 2027, which suits school hours. Physics, Chemistry and Maths are covered with weekly tests.', time: '2026-12-05T19:31:00', status: 'read', source: 'Knowledge base — Batches', confidence: 0.96 },
      { id: 'm3', conversationId: 'conv8', sender: 'parent', direction: 'inbound', text: 'Good. Can I attend a demo before joining?', time: '2026-12-05T19:32:00', status: 'read' },
      { id: 'm4', conversationId: 'conv8', sender: 'ai', direction: 'outbound', text: 'Of course — there is an online JEE demo on 8 Dec, 4:00 – 7:00 PM. I have noted your interest; our counselor Rahul Verma will confirm the rescheduled slot with you on WhatsApp.', time: '2026-12-05T19:32:00', status: 'delivered', source: 'Demo booking — slot s4', confidence: 0.94 },
    ],
  },
  {
    id: 'conv9', leadId: 'l3', channel: 'Voice (missed call)', handledBy: 'ai', unread: 1, lastMessageAt: '2026-12-05T13:05:00',
    messages: [
      { id: 'm1', conversationId: 'conv9', sender: 'parent', direction: 'inbound', text: '📞 Missed call transcript (sample): Caller enquired about the Dropper batch for their son, asked when the next batch starts and whether a demo class is possible this week. Call dropped before a counselor could pick up.', time: '2026-12-05T13:02:00', status: 'read' },
      { id: 'm2', conversationId: 'conv9', sender: 'ai', direction: 'outbound', text: 'Namaste, this is Apex NEET Academy, Indore — sorry we missed your call. 🙏 Our Dropper batch "Second Innings" started 7 December (Morning 7–10 AM) and seats are still open. Shall our counselor call you back today to book a free demo slot for your son?', time: '2026-12-05T13:05:00', status: 'delivered', source: 'Missed-call follow-up — callback + demo offer', confidence: 0.92 },
    ],
  },
];

// ---------------------------------------------------------------------------
// Campaigns (SAMPLE — ROI contrast for the elite dashboard)
// ---------------------------------------------------------------------------
export const campaigns: Campaign[] = [
  { id: 'camp1', name: 'NEET Dropper — Indore', goal: 'Enrollments for Dropper batch', audience: 'Parents of NEET repeaters, Indore', leads: 64, enrolled: 11, spendINR: 185000, roi: 3.2, status: 'Active' },
  { id: 'camp2', name: 'NEET 2027 — Vijay Nagar', goal: 'Demo bookings for NEET 2027 batches', audience: 'Parents of Class 12 students, Vijay Nagar', leads: 96, enrolled: 13, spendINR: 240000, roi: 2.1, status: 'Active' },
  { id: 'camp3', name: 'JEE 2028 — Broad', goal: 'Enquiries for JEE 2028 foundation', audience: 'Broad Class 11 audience, Indore', leads: 58, enrolled: 3, spendINR: 150000, roi: 0.8, status: 'Paused' },
];

// ---------------------------------------------------------------------------
// Enrolled students (SAMPLE — retention / upsell view)
// ---------------------------------------------------------------------------
export const enrolledStudents: EnrolledStudent[] = [
  { id: 'es1', name: 'Yash Thakur', course: 'JEE Main + Advanced', attendancePct: 94, lastTestScore: 88, lastActiveDays: 1, flags: [], upsell: 'All-India Test Series' },
  { id: 'es2', name: 'Kavya Iyer', course: 'NEET UG', attendancePct: 97, lastTestScore: 92, lastActiveDays: 0, flags: [], milestone: 'Scored 92% in weekly test — good moment to request a testimonial/referral' },
  { id: 'es3', name: 'Ishaan Mehta', course: 'NEET UG', attendancePct: 62, lastTestScore: 54, lastActiveDays: 3, flags: ['Missed 3 classes'] },
  { id: 'es4', name: 'Ananya Rao', course: 'NEET UG', attendancePct: 78, lastTestScore: 41, lastActiveDays: 2, flags: ['Low test score'], upsell: 'Crash Course' },
  { id: 'es5', name: 'Rohan Desai', course: 'JEE Main + Advanced', attendancePct: 71, lastTestScore: 63, lastActiveDays: 6, flags: ['Inactive 6 days'] },
  { id: 'es6', name: 'Sneha Patil', course: 'Class 12', attendancePct: 89, lastTestScore: 76, lastActiveDays: 1, flags: [], upsell: 'All-India Test Series' },
];

// ---------------------------------------------------------------------------
// Audit log (SAMPLE — compliance / activity trail)
// ---------------------------------------------------------------------------
export const auditLog: AuditEvent[] = [
  { id: 'au1', time: '2026-12-06T10:24:00', actor: 'AdmitAI', action: 'AI reply sent', detail: 'Replied to Aarav Gupta (l1) on WhatsApp from FAQ — Fees (confidence 0.96).' },
  { id: 'au2', time: '2026-12-06T10:24:00', actor: 'AdmitAI', action: 'Escalation to counselor', detail: 'Discount question from Aarav Gupta (l1) escalated to Priya Sharma — AI cannot approve discounts.' },
  { id: 'au3', time: '2026-12-06T10:26:00', actor: 'Priya Sharma', action: 'Discount approval requested', detail: 'Discount request for Aarav Gupta (l1) routed to owner Rohit Sharma for approval.' },
  { id: 'au4', time: '2026-12-06T09:40:00', actor: 'Ananya Patel', action: 'Broadcast draft created — pending approval', detail: 'Sample broadcast draft for NEET 2027 parents created; not sent — awaiting owner approval.' },
  { id: 'au5', time: '2026-12-04T19:30:00', actor: 'System', action: 'Opt-out enforced', detail: 'Aditya Singh (l15) replied STOP — all automated messaging stopped immediately.' },
  { id: 'au6', time: '2026-12-06T10:24:00', actor: 'System', action: 'Stage change', detail: 'Aarav Gupta (l1): New enquiry → Contacted; marked Hot (score 82).' },
  { id: 'au7', time: '2026-12-01T11:25:00', actor: 'AdmitAI', action: 'Demo booked', detail: 'Demo booked for Sana Khan (l6) — Dropper batch, 7 Dec 7:00 AM (slot s5).' },
  { id: 'au8', time: '2026-12-05T15:10:00', actor: 'Ananya Patel', action: 'Knowledge-base edit', detail: 'FAQ "Do you offer scholarships?" reviewed and kept published (no fee figures changed).' },
];

// ---------------------------------------------------------------------------
// Activity timeline (immutable log, PRD §8.1)
// ---------------------------------------------------------------------------
export const timelineEvents: TimelineEvent[] = [
  { id: 't1', leadId: 'l1', time: '2026-12-05T18:02:00', actor: 'AdmitAI', text: 'Inbound WhatsApp message received (Meta Ads — NEET 2027). AI replied in 38 seconds.' },
  { id: 't2', leadId: 'l1', time: '2026-12-05T18:07:00', actor: 'AdmitAI', text: 'Qualification complete: NEET UG, Class 12, target 2027, Morning batch. Score +40 → 62.' },
  { id: 't3', leadId: 'l1', time: '2026-12-06T10:24:00', actor: 'AdmitAI', text: 'Escalated to Priya Sharma — discount question (PRD escalation rule).' },
  { id: 't4', leadId: 'l1', time: '2026-12-06T10:24:00', actor: 'System', text: 'Stage changed: New enquiry → Contacted. Lead marked Hot (score 82).' },
  { id: 't5', leadId: 'l6', time: '2026-12-01T11:25:00', actor: 'AdmitAI', text: 'Demo booked — Dropper batch, 7 Dec 7:00 AM (slot s5).' },
  { id: 't6', leadId: 'l6', time: '2026-12-06T09:10:00', actor: 'AdmitAI', text: 'Demo attended. Post-demo sequence started (Day 0 thank-you sent). Score +30 → 92.' },
  { id: 't7', leadId: 'l6', time: '2026-12-06T09:12:00', actor: 'Ananya Patel', text: 'Took over conversation — installment question escalated by AI.' },
  { id: 't8', leadId: 'l15', time: '2026-12-04T19:30:00', actor: 'System', text: 'Parent replied STOP. Opted out — all automated messaging stopped immediately. Lead marked Lost.' },
  { id: 't9', leadId: 'l11', time: '2026-12-03T14:00:00', actor: 'Priya Sharma', text: 'Enrollment confirmed — JEE Morning Rankers batch. Stage changed to Enrolled.' },
  { id: 't10', leadId: 'l7', time: '2026-12-06T08:00:00', actor: 'System', text: 'Demo no-show recorded. No-show recovery sequence started.' },
];

// ---------------------------------------------------------------------------
// Dashboard KPIs + scoring reference (PRD §8.6) — all SAMPLE
// ---------------------------------------------------------------------------
export const dashboardKpis = {
  totalEnquiries: 248,
  firstResponseSeconds: 38,
  demosBooked: 64,
  demoAttendancePct: 68,
  enrollments: 31,
  conversionPct: 18.4,
  counselorHoursSaved: 42,
  aiHandledPct: 84,
  humanHandoffPct: 16,
};

export const funnel = [
  { stage: 'Enquiries', count: 248 },
  { stage: 'Qualified', count: 172 },
  { stage: 'Demo booked', count: 64 },
  { stage: 'Demo attended', count: 44 },
  { stage: 'Enrolled', count: 31 },
];

export const leadsBySource = [
  { source: 'Meta Ads', count: 96, enrolled: 13 },
  { source: 'Google', count: 58, enrolled: 8 },
  { source: 'Website', count: 41, enrolled: 5 },
  { source: 'Walk-in', count: 29, enrolled: 3 },
  { source: 'Referral', count: 24, enrolled: 2 },
];

export const coursePerformance = [
  { course: 'NEET UG', enquiries: 132, demos: 38, enrolled: 19 },
  { course: 'JEE Main + Advanced', enquiries: 61, demos: 16, enrolled: 7 },
  { course: 'Dropper Batch', enquiries: 28, demos: 7, enrolled: 4 },
  { course: 'Class 11', enquiries: 15, demos: 2, enrolled: 1 },
  { course: 'Class 12', enquiries: 12, demos: 1, enrolled: 0 },
];

export const scoringTable = [
  { signal: 'Target exam within 12 months', points: '+25' },
  { signal: 'Currently in Class 11/12 or dropper', points: '+20' },
  { signal: 'Attended demo class', points: '+30' },
  { signal: 'Asked about fees or installment', points: '+15' },
  { signal: 'Asked about batch start date', points: '+10' },
  { signal: 'Requested counselor callback', points: '+25' },
  { signal: 'No response after 3 follow-ups', points: '−20' },
  { signal: 'Opted out', points: 'Disqualified' },
];

export const recentActivity = [
  { id: 'a1', time: '10:24 AM', text: 'Aarav Gupta asked for a discount — escalated to Priya Sharma' },
  { id: 'a2', time: '09:12 AM', text: 'Ananya Patel took over Sana Khan’s chat (installment question)' },
  { id: 'a3', time: '09:10 AM', text: 'Sana Khan attended demo — post-demo sequence started' },
  { id: 'a4', time: '08:40 AM', text: 'Meera Nair confirmed demo — Mon 7 Dec, 7:00 AM' },
  { id: 'a5', time: '08:00 AM', text: 'Rohan Verma marked demo no-show — recovery sequence started' },
];

export const trendDaily = [
  { day: 'Mon', enquiries: 28, demos: 9, enrolled: 4 },
  { day: 'Tue', enquiries: 34, demos: 11, enrolled: 5 },
  { day: 'Wed', enquiries: 31, demos: 8, enrolled: 3 },
  { day: 'Thu', enquiries: 39, demos: 12, enrolled: 6 },
  { day: 'Fri', enquiries: 42, demos: 10, enrolled: 5 },
  { day: 'Sat', enquiries: 45, demos: 9, enrolled: 5 },
  { day: 'Sun', enquiries: 29, demos: 5, enrolled: 3 },
];
