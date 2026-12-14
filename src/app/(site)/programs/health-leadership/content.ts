/**
 * Copy for the Health Leadership landing page.
 * Source: docs/Oakvale Learning — Revised Website Copy (For Dr. Funke Review).md
 *
 * Values marked "to be confirmed" are still open on the pre-launch checklist
 * (CPD hours, fees, WhatsApp line). Update them here; the page picks them up.
 */

import { SITE } from "@/content/site";

/**
 * Flip to true once the three programmes are published on the learner app
 * (app.oakvaleltd.com). Until then the enrol buttons say "Register interest"
 * and open the interest form on this page, and the log-in link is hidden.
 */
export const enrolmentOpen = false;

export const LINKS = {
  programmes: "#programmes",
  /**
   * When enrolment is open: sign-up on the learner app, landing on this
   * programme's plans (programme ids match the LMS programme slugs).
   * Before then: the interest form, with this programme preselected.
   */
  enrol: (programmeId: string) =>
    enrolmentOpen
      ? `${SITE.appUrl}/signup?next=${encodeURIComponent(`/programmes?program=${programmeId}`)}`
      : `#register-${programmeId}`,
  register: "#register",
  /** No public lesson exists yet: the buttons stay hidden until this is set to its URL. */
  sampleLesson: "",
  login: `${SITE.appUrl}/login?next=${encodeURIComponent("/programmes")}`,
  /** Opens the contact form with the subject filled in. */
  partner: `/contact?subject=${encodeURIComponent("Partnership enquiry: Health Leadership programmes")}`,
  institutional: "#partner",
  /** Leave empty to hide the WhatsApp row until the official line is set up. */
  whatsapp: "",
  email: "hello@oakvaleltd.com",
};

export const TBC = "To be confirmed";

export const proofStrip = [
  { value: "UK CPD", label: "Accredited", detail: "Certified by the CPD Certification Service" },
  { value: 92, suffix: "%", label: "Greater career clarity", detail: "Reported by 2026 Lagos Pilot participants" },
  { value: 94, suffix: "%", label: "Rated 4 or 5 out of 5", detail: "Participant programme ratings" },
  { value: 3, label: "Lagos medical schools", detail: "Piloted across CMUL, LASUCOM & EkoUNIMED" },
] as const;

export const differentiators = [
  {
    title: "UK CPD Accreditation",
    body: "Structured continuing professional development certified by the CPD Certification Service.",
  },
  {
    title: "Grounded in Local Realities",
    body: "Practical exercises and applied projects built around real Nigerian and African healthcare scenarios.",
  },
  {
    title: "Global Standards, Local Application",
    body: "International frameworks adapted for resource-constrained health environments.",
  },
  {
    title: "African Healthcare Case Study Library",
    body: "12 months of access to real journeys, ventures and decisions from leaders shaping healthcare across Africa.",
  },
];

export type Programme = {
  id: string;
  number: string;
  short: string;
  title: string;
  tagline: string;
  description: string;
  modules: { title: string; body: string }[];
  cpdHours: string;
  fee: string;
};

export const programmes: Programme[] = [
  {
    id: "clinical-enterprise",
    number: "01",
    short: "Clinical Enterprise",
    title: "Introduction to Clinical Enterprise",
    tagline: "Understand the business of healthcare. Build services that work.",
    description:
      "Designed for health professionals looking to understand how clinical organisations are structured, financed, regulated and managed for sustainable care delivery.",
    modules: [
      {
        title: "The Clinician-Entrepreneur",
        body: "Private healthcare landscape, regulation, financing and leadership foundations.",
      },
      {
        title: "Clinical Services as Systems",
        body: "Service design, supply chains, cost structures and performance measurement.",
      },
      {
        title: "Global Standards, Applied Locally",
        body: "International quality frameworks adapted for local clinical settings.",
      },
      {
        title: "Applied Project: Service Design Roadmap",
        body: "Diagnose the operational and financial challenges of a Lagos fertility clinic and design an actionable improvement roadmap.",
      },
    ],
    cpdHours: TBC,
    fee: TBC,
  },
  {
    id: "health-systems-leadership",
    number: "02",
    short: "Health Systems Leadership",
    title: "Introduction to Health Systems Leadership",
    tagline: "Understand the system. Influence how healthcare is delivered.",
    description:
      "Designed for health professionals seeking to understand the policies, institutions and financing structures that shape population health and system-wide performance.",
    modules: [
      {
        title: "The Clinician-Systems Leader",
        body: "Public health system structure, financing and performance gaps.",
      },
      {
        title: "Health Systems as Managed Entities",
        body: "Governance, workforce planning and financing via the WHO Health Systems Building Blocks Framework.",
      },
      {
        title: "Global Standards, Applied Locally",
        body: "Health reform lessons from Rwanda, Ghana and Ethiopia applied to practical policy design.",
      },
      {
        title: "Applied Project: Systems Change Proposal",
        body: "Design a multi-component intervention to strengthen sub-national maternal health services.",
      },
    ],
    cpdHours: TBC,
    fee: TBC,
  },
  {
    id: "digital-health-innovation",
    number: "03",
    short: "Digital Health Innovation",
    title: "Introduction to Digital Health Innovation",
    tagline: "Understand the technology. Champion better healthcare.",
    description:
      "Designed for health professionals exploring digital health systems, emerging technologies and innovation governance. No coding experience required.",
    modules: [
      {
        title: "The Clinician-Innovator",
        body: "African digital health landscape, data protection responsibilities and user-centred design.",
      },
      {
        title: "How Digital Health Systems Work",
        body: "Electronic health records, telemedicine, mobile health tools and data governance.",
      },
      {
        title: "Global Standards, Applied Locally",
        body: "Interoperability, WHO digital guidance and AI workflows for low-bandwidth and shared-device settings.",
      },
      {
        title: "Applied Project: Digital Health Solution Concept",
        body: "Diagnose and redesign an underperforming telemedicine service.",
      },
    ],
    cpdHours: TBC,
    fee: TBC,
  },
];

export const pathways = [
  {
    title: "Clinical Enterprise Pathways",
    audience: "For clinicians looking to build, manage or improve healthcare organisations.",
    roles: [
      "Private Clinic or Pharmacy Founder / Co-Founder",
      "Clinical Operations & Practice Management",
      "Healthcare Quality & Service Design",
      "Hospital & Diagnostic Centre Administration",
    ],
  },
  {
    title: "Health Systems Leadership Pathways",
    audience: "For professionals aiming to shape policy, financing and population health delivery.",
    roles: [
      "Public Health & NGO Programme Delivery",
      "Health Policy & Systems Advisory",
      "HMO, Health Insurance & Health Financing Roles",
      "Global Health & Development Fellowships",
    ],
  },
  {
    title: "Digital Health Innovation Pathways",
    audience: "For practitioners bridging clinical care, technology and modern service delivery.",
    roles: [
      "HealthTech Founder / Co-Founder",
      "HealthTech Clinical Advisor",
      "Digital Health Product & Implementation Roles",
      "Telemedicine & Virtual Care Operations",
      "Health Data Governance & Innovation Leads",
    ],
  },
];

export const journey = [
  {
    title: "Enrol Online",
    body: "Choose your programme and pay in naira (Paystack) or international currency (Stripe).",
  },
  {
    title: "Immediate Platform Access",
    body: "Receive your login details and study on smartphone, tablet or laptop with automatic progress saving.",
  },
  {
    title: "Eight Weeks of Guided Modules",
    body: "Complete four interactive modules released every two weeks (2–3 hours per week).",
  },
  {
    title: "Live Practitioner Masterclasses",
    body: "Attend live sessions with healthcare practitioners and industry experts across all three programmes.",
  },
  {
    title: "12-Month Case Study Library",
    body: "Access our growing library of African healthcare ventures, decisions and innovations for a full year.",
  },
  {
    title: "Real-World Applied Project",
    body: "Translate your learning into a practical roadmap, policy proposal or digital concept in Weeks 7–8.",
  },
  {
    title: "UK CPD Certification",
    body: "Complete programme requirements to receive your accredited UK CPD certificate.",
  },
];

export const pilotInstitutions = [
  "College of Medicine, University of Lagos (CMUL)",
  "Lagos State University College of Medicine (LASUCOM)",
  "Eko University of Medicine and Health Sciences (EkoUNIMED)",
];

export const pilotOutcomes = [
  { value: "92%", body: "gained greater clarity or refined their career direction." },
  { value: "94%", body: "rated the programmes 4 to 5 out of 5." },
  {
    value: "1 in 3",
    body: "became more open to building a healthcare career at home (up from 1 in 5 pre-pilot).",
  },
  { value: "7", body: "health sciences disciplines represented across the cohort." },
];

export const facultyEndorsement = {
  quote:
    "I do hope that this type of training will be available to more schools and more students, and that it can be taken further, because helping people in their career needs to start as early as possible.",
  name: "Professor Olufemi Fasanmade",
  role: "Dean, Faculty of Clinical Sciences, College of Medicine, University of Lagos",
};

export const participantVoices = [
  {
    programme: "Health Systems Leadership",
    quotes: [
      {
        quote:
          "It shifted my thinking from simply asking, ‘Where can I fit into healthcare?’ to ‘What can I contribute to making healthcare better?’",
        name: "Aishah A.",
        detail: "Nursing, 400L",
      },
      {
        quote:
          "Don’t just become a robot in the system. Understand how it works, pay attention to what happens around you and don’t be afraid to question things.",
        name: "Junia O.",
        detail: "Health Sciences, 400L",
      },
    ],
  },
  {
    programme: "Clinical Enterprise",
    quotes: [
      {
        quote: "Being a good clinician does not mean you can run a healthcare business successfully.",
        name: "Edna-Lorrine U.",
        detail: "Medicine, 500L",
      },
      {
        quote: "I now understand that a successful business starts with solving a real problem.",
        name: "Kabira M.",
        detail: "Health Sciences, 400L",
      },
    ],
  },
  {
    programme: "Digital Health Innovation",
    quotes: [
      {
        quote:
          "I now understand that not every solution people need is one they are willing to pay for, so it is essential to consider both the problem and the value of the proposed solution.",
        name: "Oluwabukunmi B.",
        detail: "Health Sciences, 400L",
      },
      {
        quote:
          "The hands-on capstone and case studies provided clear insight into how digital interventions move from design to field deployment.",
        name: "Hadiyatullahi A.",
        detail: "Nursing, 400L",
      },
    ],
  },
];

export const partnerOffers = [
  {
    title: "For Universities",
    body: "Curriculum enrichment (electives or co-curricular CPD), faculty development, student innovation incubators and the Oakvale Health Innovation Challenge.",
  },
  {
    title: "For Healthcare Employers",
    body: "Sponsored staff cohorts for hospitals, HMOs and health organisations, complete with learner progress and completion reporting.",
  },
  {
    title: "Industry Linkages",
    body: "Practitioner masterclasses, mentoring and structured industry exposure.",
  },
];

export const faqs = [
  {
    q: "Who can enrol?",
    a: "Health sciences students and qualified professionals across medicine, nursing, pharmacy, dentistry, physiotherapy, medical laboratory science, optometry, radiography, public health and allied health fields.",
  },
  {
    q: "Do I need a business or tech background?",
    a: "No. Every programme teaches from first principles for healthcare audiences. No coding is required for Digital Health Innovation.",
  },
  {
    q: "How long does each programme take?",
    a: "Eight weeks, requiring 2–3 hours per week, designed around clinical postings, academic schedules and work commitments.",
  },
  {
    q: "What is the African healthcare case study library?",
    a: "A growing collection of real stories, ventures and strategic decisions from African healthcare leaders, included for 12 months with enrolment.",
  },
  {
    q: "Is the certificate recognised?",
    a: "Yes. All three programmes are certified by the CPD Certification Service (UK).",
  },
  {
    q: "Can I study on my phone?",
    a: "Yes. The platform works on smartphones, tablets and laptops with automatic progress saving.",
  },
  {
    q: "How do I pay?",
    a: "Online in naira via Paystack, or in international currencies via Stripe.",
  },
  {
    q: "Can my university or employer enrol a group?",
    a: "Yes. Use the Partner with Oakvale enquiry form to arrange group cohorts, custom live sessions or the Health Innovation Challenge.",
  },
  {
    q: "Can I take more than one programme?",
    a: "Yes. Each programme stands alone, and all three complement one another.",
  },
];
