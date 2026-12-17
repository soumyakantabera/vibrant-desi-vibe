export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  id?: string;
};

export type LegalDoc = {
  path: "/privacy" | "/terms" | "/refunds" | "/child-protection";
  eyebrow: string;
  h1: string;
  standfirst: string;
  updated: string;
  sections: LegalSection[];
};

export const LEGAL_UPDATED = "2026-10-08";
/** Terms and Refunds: billing promises 3 Nov 2026; ₹199 Demo Class 29 Nov 2026; Demo Class length 16 Dec 2026; course consultation, learners 16+ and India only 17 Dec 2026. */
export const BILLING_UPDATED = "2026-12-17";
/** Privacy: AI-assistant note (4 Nov 2026); course consultation, level check, voice notes, learners 16+ (17 Dec 2026). */
export const PRIVACY_UPDATED = "2026-12-17";

const YOUR_CHOICES: LegalSection = {
  heading: "Your choices",
  paragraphs: [
    "You may ask us to access, correct, delete, restrict or export personal information we hold, to object to a use that is only in our own interest, or to stop enrolment messages. These requests are open to learners in India and outside India. Message WhatsApp or email. We reply 10am–midnight IST every day and aim to answer within 30 days. Deleting a chat from our devices does not erase the copy on your phone or on WhatsApp/Meta. You may also complain to a data-protection or consumer authority where you live.",
  ],
};

const GRIEVANCE_OFFICER: LegalSection = {
  id: "grievance-officer",
  heading: "Grievance Officer",
  paragraphs: [
    "Our Grievance Officer is Soumyakanta Bera. Under the Consumer Protection (E-Commerce) Rules, 2020, you may send a complaint about this website, a consultation, enrolment, a fee or a refund to the Grievance Officer. The same officer receives privacy complaints. We acknowledge complaints within 48 hours and aim to resolve them within 30 days.",
  ],
  bullets: [
    "Name: Soumyakanta Bera",
    "Address: 108 Shri Krishna Nagar, Kolkata 700056, West Bengal, India",
    "Email: info@learnwithsmile.app",
    "Phone / WhatsApp: +91 96744 79949",
  ],
};

/** Same wording on privacy, terms and refunds. */
const SCHEDULE_AND_LATENESS: LegalSection = {
  heading: "Weekly schedule, lateness and refunds",
  paragraphs: [
    "You follow the weekly schedule we send on WhatsApp. A missed class can be moved only inside that same week, and only if a teacher and a free slot exist. We do not promise a make-up seat.",
    "A class from this week cannot be pushed to next week. Next week runs only on next week’s schedule. A missed class that was not moved inside the same week is treated as delivered.",
    "Tell us the times you can attend before we send that week’s schedule. If you do not, or if you ask to change after the schedule is already sent, that is not a refund. We do not hold a seat for times you never gave us.",
    "Joining late is your responsibility, not the teacher’s. The class starts at the time on the schedule. Minutes you miss because you joined late are not taught again and are not refunded.",
    "If something is wrong — slot, teacher, batch, fee, or a class we did not hold — tell us on WhatsApp in that same week. A problem you never raise is not a refund. We cannot review what you did not tell us.",
  ],
};

export const LEGAL: Record<LegalDoc["path"], LegalDoc> = {
  "/privacy": {
    path: "/privacy",
    eyebrow: "Privacy",
    h1: "Privacy Policy",
    standfirst:
      "This page explains what personal information Learn With Smile collects, why we collect it, and how you can ask us to correct or delete it. Complaints go to the Grievance Officer named on this page.",
    updated: PRIVACY_UPDATED,
    sections: [
      {
        heading: "Who we are",
        paragraphs: [
          "Learn With Smile provides live online English classes. The business is LEARN WITH SMILE SOLE PROPRIETORSHIP, GSTIN 19CFGPD7931C1ZL, at 75/2/4, Raja Ram Mohan Roy Road, Kolkata 700008, West Bengal, India. We teach from Kolkata. Anyone may read this site and enrol in the same live online batch.",
          "For privacy questions, message us on WhatsApp at +91 96744 79949 or email info@learnwithsmile.app. Office address: 75/2/4, Raja Ram Mohan Roy Road, Kolkata 700008, West Bengal, India. Learners can visit the office; classes are live online and are not held there.",
          "The Grievance Officer for this policy is Soumyakanta Bera. Name, address, email and phone are in the Grievance Officer section below.",
        ],
      },
      {
        heading: "What this policy covers",
        paragraphs: [
          "This policy applies to www.learnwithsmile.app and to personal information you give us when you enquire, take the level check, book a live course consultation (no charge — not a class), send a voice note, enrol, pay, or attend a class. It does not apply to websites, apps or payment pages we do not control, including WhatsApp and Razorpay.",
        ],
      },
      {
        heading: "Information we collect",
        paragraphs: [
          "We collect only what we need to answer you, run a consultation, run a class, or process a fee.",
        ],
        bullets: [
          "Identity and contact: name, WhatsApp number, email address, city or state, and preferred class slot.",
          "Consultation notes: the problem you describe, questions you ask (fees, GST, batch, timings, Hindi or Bengali support, certificate, IELTS, kids, refunds), the bottleneck we name, and the one course we recommend — or that we told you this is not the right course for you.",
          "Level check and voice notes: the level check runs in your browser and nothing is sent to us unless you send the result on WhatsApp. A voice note you send is heard by a teacher to review your speaking and place you, and is kept in that WhatsApp thread.",
          "Course details: the programme you ask about, goals you mention, and notes needed to place you in a suitable batch.",
          "Class delivery: attendance, teacher feedback, and recordings of live sessions for enrolled learners to revise.",
          "Payments: amount, date, course, and payment status. Card, UPI and wallet details are collected and processed by Razorpay. We do not store full card numbers on this website.",
          "Technical data: basic server logs such as IP address, browser type and pages requested, which our host may keep to operate and secure the site.",
        ],
      },
      {
        heading: "How we use information",
        paragraphs: [
          "We use personal information to reply on WhatsApp, run a live course consultation (hear your level, answer your queries, recommend one course), confirm a batch, deliver live classes, share class recordings with the enrolled learner, send fee and timetable details, process payments through Razorpay, and keep records we reasonably need for accounts, tax and dispute handling.",
          "The consultation is advice, not a class. Notes from it are used to place you — or to leave you unenrolled if the room is not a fit. We do not sell personal information. We do not use it to run advertising networks or third-party marketing lists.",
        ],
      },
      {
        heading: "Legal basis, in plain terms",
        paragraphs: [
          "We process information because you asked us for a consultation, a class or a reply (steps before a contract), because we have a contract to teach you after you enrol, because Indian tax law requires us to keep certain payment records, or because we have a legitimate interest in running and securing the website that is not overridden by your rights. Where a law that applies to you requires consent for a specific use, we will ask before that use.",
          "If you live outside India, we use the same grounds. A law such as the EU or UK GDPR, or a US state privacy law, may give those grounds different names. We do not claim a GDPR, UK GDPR or CCPA certificate. We do honour the rights listed on this page for every learner.",
        ],
      },
      {
        heading: "WhatsApp, email and payments",
        paragraphs: [
          "WhatsApp is our preferred admissions and consultation channel. When you tap Book a consultation or message us, WhatsApp (Meta) also processes that conversation under its own terms and privacy policy. The diagnosis, course recommendation, fee and slot stay in that written thread so you can re-read them.",
          "We use the WhatsApp Business app on our devices. We do not run the WhatsApp Cloud API, and we do not copy full chat logs into a CRM, helpdesk or this website. Notes we need to place you (name, number, bottleneck, recommended course, slot) may be written down by staff for that purpose only.",
          "End-to-end encryption, where WhatsApp applies it, protects messages in transit. It does not replace this policy. Meta still processes business metadata (that a number messaged us, when, and delivery status) under WhatsApp’s rules. We cannot erase Meta’s copy of a chat, or the copy on your phone. We can delete the chat from our devices and stop writing to you.",
          "Fees are collected through Razorpay. Razorpay’s privacy policy and security practices apply to data you enter on Razorpay’s checkout. We receive confirmation that a payment succeeded or failed, not your full card number. Do not send full card numbers, UPI PINs or OTPs on WhatsApp.",
        ],
      },
      {
        heading: "Class recordings",
        paragraphs: [
          "Live classes are recorded so enrolled learners can revise or catch up. Recordings are for personal study by learners in that batch. They are not posted on this website or used as public marketing without a separate, specific permission.",
          "Please do not share a recording outside your batch. If you do not wish to appear in a recording, tell us on WhatsApp before the session so we can discuss a practical arrangement.",
        ],
      },
      SCHEDULE_AND_LATENESS,
      {
        id: "cookies",
        heading: "Cookies and browser storage",
        paragraphs: [
          "This website uses no analytics, advertising or tracking cookies, so it does not ask you to accept any. WhatsApp links on this site carry no tracking code — only a plain message that names the page you tapped from. If you arrive from an AI assistant such as ChatGPT or Copilot, that message also says so in plain words (for example “I found you through ChatGPT.”); you see it, and can edit it, before you send it.",
          "It keeps nothing in your browser after you leave. If you arrived from an AI assistant or a search engine, or through an old course address of ours, it keeps that source’s name in this browser tab only (session storage, gone when you close the tab), so the WhatsApp message can say how you found us. Nothing is sent to us or anyone else until you send a WhatsApp message yourself. You can remove them by clearing this site’s data in your browser.",
        ],
      },
      {
        heading: "Who we share information with",
        paragraphs: [
          "We share information only with people and providers who help us deliver the service, and only as needed:",
        ],
        bullets: [
          "Teachers and operations staff who run your batch.",
          "Razorpay, for fee collection.",
          "WhatsApp / Meta, when you choose to message us there.",
          "Our website host, currently GitHub Pages, which stores the public site files.",
          "Professional advisers or authorities when the law requires it, or to protect learners, staff or the public.",
        ],
      },
      {
        heading: "Where information is processed",
        paragraphs: [
          "We are established in India. Staff use your information from India. Some providers may process it in other countries when you use them: WhatsApp/Meta if you message us, Razorpay if you pay, and GitHub Pages which hosts the public site. We do not claim that every country those providers use has been declared adequate by a European or UK authority. We share only what that provider needs for the task.",
          "You may email info@learnwithsmile.app instead of WhatsApp. Class placement and the written fee are still confirmed on WhatsApp before you pay.",
        ],
      },
      {
        heading: "We do not sell personal information",
        paragraphs: [
          "We do not sell personal information. We do not share it for cross-context behavioural advertising. We do not use it to build advertising profiles.",
        ],
      },
      {
        heading: "Your privacy rights",
        paragraphs: [
          "Wherever you live, you may ask us to see the personal information we hold, correct it, delete it (subject to records we must keep), restrict how we use it while a dispute is open, object to a use that rests only on our legitimate interests, and receive a copy of the notes we wrote down — name, number, course, slot and the bottleneck we named — in a common electronic format.",
          "We do not decide enrolment or fees by solely automated means.",
          "We aim to answer within 30 days. We may ask you to confirm you are the person the information is about. We will not charge a fee unless a request is manifestly unfounded or repeated without reason.",
          "You may complain to a data-protection authority in your country, and to our Grievance Officer in India. Writing to us first is useful. It is not a condition of complaining to an authority.",
        ],
      },
      {
        heading: "How long we keep information",
        paragraphs: [
          "We keep personal information only while we need it for the purpose you contacted us, or while a law requires a hold. WhatsApp chats live in two places: on our devices, which we control, and on WhatsApp/Meta’s systems, which we do not.",
        ],
        bullets: [
          "Consultation chats that do not lead to enrolment: kept on our devices for 90 days after the last message, then deleted from our devices. We may keep a one-line note (number, date, “consulted, did not enrol”) for up to 12 months so we do not message you again by mistake. Diagnosis notes are not kept after that.",
          "Enrolled learners: the WhatsApp thread is kept for the paid course and 12 months after the last paid month (refunds, missed-class records, recordings). We then delete the chat from our devices.",
          "Batch WhatsApp groups: for the duration of that batch and 30 days after it ends, then the group is closed.",
          "Payment, invoice and GST records: kept for 8 years from the end of the relevant financial year, as Indian tax rules require, even if the chat is deleted. These are amount, date, course and status — not the full consultation thread.",
          "Class recordings: for the batch to revise during the course, then deleted or overwritten within 12 months after the batch ends, unless a genuine dispute is open.",
          "Server logs: as long as our host reasonably needs them to run and secure the site, typically weeks rather than years.",
        ],
      },
      {
        heading: "If you ask us to stop or delete",
        paragraphs: [
          "Message WhatsApp or email and say you want us to stop, or to delete what we hold. We reply 10am–midnight IST every day. We aim to close a deletion request within 30 days.",
          "Stopping contact: we will not write to you about enrolment after that, except as needed to finish a paid month already running or a refund already in progress.",
          "Deleting a WhatsApp chat: we delete it from our devices. We cannot delete the copy on your phone, or Meta’s processing of that conversation. If you paid, we still keep the invoice for the tax period above.",
          "Correcting a note: if we named the wrong bottleneck or course in the consultation thread, message us and we will correct our notes and confirm in writing.",
        ],
      },
      YOUR_CHOICES,
      GRIEVANCE_OFFICER,
      {
        heading: "Children and young people",
        paragraphs: [
          "Courses are for learners aged 16 and above in India, including students still in school.",
          "We do not enrol anyone under 16. For a learner aged 16 or 17, a parent or guardian completes admission, remains the person we message on WhatsApp about fees and consent, and under the Digital Personal Data Protection Act, 2023, we treat that parent or guardian as the person who consents to our use of the learner’s information for running the class. We do not use children’s data to show ads. We do not publish children’s photos or class recordings.",
          "We do not claim a COPPA, GDPR or children’s-privacy certificate. We do not knowingly collect personal information from anyone under 16, and we do not enrol anyone under 16. If we learn that we collected a child’s information without the right consent, we delete it where we reasonably can. Indian law applies to how we run the school. A child-protection or privacy right in the child’s own country that cannot be waived still applies. The operating rules are at https://www.learnwithsmile.app/child-protection.",
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "We take reasonable technical and organisational steps to protect personal information. No website, messaging app or payment provider is perfectly secure. Please do not send full card numbers to us on WhatsApp.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "We may update this policy when our practices or the law change. The date at the top of this page is the latest version. Continued use of the site or the classes after an update means the new version applies to later use.",
        ],
      },
    ],
  },
  "/terms": {
    path: "/terms",
    eyebrow: "Terms",
    h1: "Terms of Use",
    standfirst:
      "These terms govern use of this website, the live course consultation (no charge), and enrolment in Learn With Smile live online classes. Please read them before you pay a fee. A complaint about the site, a consultation, a fee or a class goes to the Grievance Officer named on this page.",
    updated: BILLING_UPDATED,
    sections: [
      {
        heading: "Agreement",
        paragraphs: [
          "By using www.learnwithsmile.app, messaging us for a consultation, or paying a course fee, you agree to these terms, our Privacy Policy and our Refunds and Cancellation Policy. If you do not agree, do not use the site or enrol.",
          "These pages describe how we run the school. They are not legal advice to you. If a term conflicts with a right that cannot be waived — under Indian law, or under a consumer, privacy or child-protection law in the country where you normally live — that right still applies.",
          "The Grievance Officer for these terms is Soumyakanta Bera. Write there first about the website, a consultation, enrolment, a fee or a refund. We acknowledge a complaint within 48 hours.",
        ],
      },
      {
        heading: "Who we are and what we offer",
        paragraphs: [
          "Learn With Smile is LEARN WITH SMILE SOLE PROPRIETORSHIP, GSTIN 19CFGPD7931C1ZL, registered at 75/2/4, Raja Ram Mohan Roy Road, Kolkata — 700008. We offer live online English communication classes: Communication Fundamentals, Intermediate English Communication, Interactive Speaking and GDPI & Interview Preparation. We do not offer career counselling. Every class is taught live by a trained teacher over the internet.",
          "We also offer a paid Demo Class: one seat in a live class of the course a teacher placed you in, at ₹199 inclusive of taxes, for a learner who wants to see a real class before enrolling. It is not a course and it is not the course consultation. The fee rule for that class is only in the Demo Class section below.",
          "We are not a university, board or test authority. We do not issue a school certificate. IELTS and similar exam scores are issued only by the relevant test board. We do not sell IELTS as a course. GDPI & Interview Preparation is a live course for HR rounds, group discussions and panel mocks — it is not a placement or selection guarantee.",
        ],
      },
      {
        heading: "Eligibility",
        paragraphs: [
          "Courses are for learners aged 16 and above in India, including students still in school. We do not run Kids courses and do not enrol anyone under 16. For a learner aged 16 or 17, a parent or guardian completes admission and consents to the enrolment. Classes are live online and run on India Standard Time.",
          "Fees are published in Indian Rupees, inclusive of taxes, and confirmed in writing on WhatsApp before you pay. We do not change a confirmed fee for the same paid period. A learner outside India who enrolled before December 2026 keeps the fee and terms confirmed to them when they paid.",
          "For a learner under 18, the parent or guardian is the account holder we message about fees, consent and attendance. You are responsible for a working internet connection, a device with a microphone, and joining at the scheduled IST time.",
        ],
      },
      {
        heading: "Website",
        paragraphs: [
          "The website is provided as general information about our classes, fees and policies. We try to keep it accurate, but timetables, batch availability and examples may change. Course fees and inclusions on a course page apply at the time you enrol, as confirmed on WhatsApp.",
          "You may not copy, scrape for resale, or misuse the site in a way that harms other users or our systems. You may not present our materials as your own.",
        ],
      },
      {
        heading: "Live course consultation (no charge, not a class)",
        paragraphs: [
          "The live course consultation is a session with an English teacher, in a small group, at no charge. You book it by taking the level check on the consultation page and sending your answers on WhatsApp. There is no payment, card or UPI to book. Messaging us does not create an obligation to enrol. It is not a class.",
          "In the session a teacher hears your level, names your main bottleneck, answers the questions you bring, and recommends one course — or tells you honestly that we are not the right fit. Fee, classes a week, batch size and IST slot come in writing on WhatsApp.",
          "The consultation is not a class, not a sample of the paid lesson, and not a test with a score or certificate. The speaking practice is the paid course. If you want to see a real class first, that is the paid Demo Class below.",
        ],
      },
      {
        id: "demo-session",
        heading: "Demo Class",
        paragraphs: [
          "The Demo Class is one paid seat in a live class of the course a teacher placed you in, after your level check. It lasts as long as one class of that course: 60 minutes in Communication Fundamentals, 90 minutes in the other courses. The fee is ₹199, inclusive of taxes, for learners in India. It is one class, not a trial week, not the course consultation and not a free class.",
          "Message us on WhatsApp first (+91 96744 79949). We send a slot and the payment link. The class has to be scheduled within 72 hours after payment. If you do not contact us, we cannot place you in a batch, and the fee is not held as a credit for a later week.",
          "The Demo Class fee is not refunded in cash. Within 48 hours after the class, if you take admission in the course you attended, or in any other course we currently offer, that fee is adjusted against the course fee.",
          "By paying and asking us to schedule within 72 hours, you ask us to hold the class promptly. Missing it, joining late, or changing your mind after it was held does not create a cash refund.",
          "A ₹199 Demo Class paid for before 4 November 2026 is honoured on the terms that applied when it was paid.",
          "A ₹99 Demo Class paid for between 24 and 29 November 2026 is honoured on the terms that applied when it was paid.",
          "A Demo Class paid for before 16 December 2026 is honoured on the terms that applied when it was paid, including its 90-minute length.",
          "Nothing in this section removes a right that cannot be waived under Indian law or under the law where you live.",
        ],
      },
      {
        heading: "Enrolment and fees",
        paragraphs: [
          "Enrolment is open to learners 16+ in India, with a parent or guardian completing admission for anyone under 18. It is confirmed when we accept you into a batch and the fee confirmed on WhatsApp is paid. That fee is the Indian Rupee price on the course page, inclusive of taxes. There is no material fee. We do not charge a second fee for the same period after you have paid.",
          "Payments are collected through Razorpay or another method we specify on WhatsApp. We do not operate a student login or an in-site checkout cart.",
        ],
      },
      {
        heading: "Classes",
        paragraphs: [
          "English group classes are live, with a typical batch of approximately six learners and the same teacher. Communication Fundamentals has 3 live classes a week of 60 minutes; Intermediate English Communication and Interactive Speaking have 2 live classes a week of 90 minutes; GDPI & Interview Preparation has 13 classes in 4 weeks. Classes are not daily.",
          "Every live class is the primary lesson. Recordings, where provided, are for revision. A recording is not a substitute for attending.",
        ],
      },
      SCHEDULE_AND_LATENESS,
      {
        heading: "Cancelling before the first class",
        paragraphs: [
          "You may cancel a paid course month and receive a full refund of that month if you tell us on WhatsApp or by email before the first live class of that month has been held. We start the refund within 2 working days, to the original payment method where the provider allows it.",
          "We bill one month at a time, with no auto-debit, no saved card or UPI mandate, and no loan, EMI or finance plan. We never ask for several months upfront, and we never ask anyone to remove or change a review.",
          "If you ask us to hold that first class, the month is treated as started once the class has been held. We do not then refund that month because you changed your mind, missed later classes, found the work difficult, or did not get a job, visa, exam score or other result. You may still cancel any later month that has not been billed.",
          "If the law where you live gives you a longer right to withdraw from a distance contract, and that right cannot be waived, the longer right still applies. Asking us to start teaching can end that right for teaching already performed. We will confirm the position in writing if you cancel inside such a window.",
        ],
      },
      {
        heading: "Your conduct",
        paragraphs: [
          "Join on time, keep your microphone ready, and treat teachers and other learners with respect. Do not harass anyone, share another learner’s contact details, or record or redistribute class video without our written permission.",
          "We may mute, remove or discontinue access, without a routine refund, if conduct makes a live room unsafe or unworkable. We will say so on WhatsApp if that happens.",
        ],
      },
      {
        heading: "No guaranteed outcome",
        paragraphs: [
          "Speaking ability, interview results, job offers and exam scores depend on your starting level, attendance, practice and many factors outside a classroom. We do not guarantee fluency in a fixed number of days, a particular IELTS band, a job, a visa or any other result.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "Lesson plans, worksheets, recordings, website copy and branding belong to Learn With Smile or our licensors. Enrolment gives you a personal, non-transferable right to use materials for your own study during the course. You may not sell, publish or teach from our materials.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "Our total liability for a paid period is limited to the fees you paid us for that period, except where the law does not allow a limit. We are not liable for loss of profit, loss of a job or visa, or for interruption caused by your internet, your device, WhatsApp, or a payment provider.",
          "We do not limit liability for fraud, for death or personal injury caused by our negligence, or for any other liability the law does not allow us to limit. A mandatory right where you live is not cut down by this clause.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "We may update these terms. The date at the top of this page is the latest version. Material changes to an ongoing paid course will be messaged to enrolled learners on WhatsApp.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "The contract is governed by the laws of India. Courts in Kolkata, West Bengal, India may hear disputes about the website or the classes.",
          "That choice does not remove a mandatory consumer, privacy or child-protection right in the country where you normally live, where that right cannot be waived. You may also use a consumer authority there. Please write to our Grievance Officer first so we can fix the problem.",
        ],
      },
      YOUR_CHOICES,
      GRIEVANCE_OFFICER,
    ],
  },
  "/refunds": {
    path: "/refunds",
    eyebrow: "Refunds",
    h1: "Refunds and Cancellation",
    standfirst:
      "Please read this before you pay. The live course consultation has no charge and is not a class. You may cancel a paid month for a full refund before its first live class is held. After that class, that month is not refunded for a change of mind. A right that cannot be waived, in India or where you live, still applies.",
    updated: BILLING_UPDATED,
    sections: [
      {
        heading: "Please book a course consultation first",
        paragraphs: [
          "The consultation has no charge, so there is nothing to refund on it. Take the level check, talk to a teacher, ask every question, and confirm the fee, slot and syllabus in writing before you pay. Enrol only if the format fits.",
          "What you get: a teacher hears your level and names your bottleneck, one course recommendation (or an honest “this is not us”), and answers on fees, GST, recordings, refunds, Hindi or Bengali help, timings and anything else you ask. What you do not get: a sample class or a fluency promise. The speaking practice is the paid batch of approximately six learners.",
        ],
      },
      {
        heading: "Our billing promises",
        paragraphs: ["These apply to every course:"],
        bullets: [
          "One month at a time. We never ask for 3, 6 or 12 months upfront.",
          "No auto-debit. No saved card, no UPI mandate, no automatic renewal. Each month is a fresh payment link that you choose to pay.",
          "No loans or EMIs. We never offer or arrange a loan, EMI or finance plan for a course fee.",
          "Refunds started within 2 working days of an approved request.",
          "Reviews are yours. We never ask anyone to remove or change a review, and a refund never depends on one.",
        ],
      },
      {
        heading: "How fees work",
        paragraphs: [
          "Course fees are charged in Indian Rupees, inclusive of taxes, by the month in advance (GDPI & Interview Preparation once, for its 4 weeks), as confirmed on WhatsApp. A live seat is reserved when you pay. A learner outside India who enrolled before December 2026 keeps the fee confirmed to them when they paid.",
        ],
      },
      {
        heading: "Before the first class, and after it",
        paragraphs: [
          "Cancel on WhatsApp or by email before the first live class of a paid month has been held, and we refund that month in full to the original payment method where the provider allows it.",
          "Once that first class has been held, we do not refund the month because you changed your mind, missed later classes, found the work difficult, or did not obtain a job, visa, band score or other result. Your internet, electricity or device, or a later inability to attend the IST slot you confirmed, is also not a refund of that month.",
          "You may still stop any later month before it is billed. If the law where you live gives a longer withdrawal right that cannot be waived, that right still applies, including where asking us to start the class ends the right only for the teaching already given.",
          "The course consultation includes no class, so there is no refund of a class you expected to sit for at no charge. The ₹199 Demo Class fee is not refunded in cash; it is adjusted against a course fee if you take admission within 48 hours after the class. The full rule is in the Demo Class section of the Terms.",
        ],
      },
      SCHEDULE_AND_LATENESS,
      {
        heading: "What we will review in good faith",
        paragraphs: [
          "Message us on WhatsApp as soon as you notice a problem. We will review, and where appropriate reverse or refund, cases such as:",
        ],
        bullets: [
          "A duplicate or accidental payment for the same period.",
          "A payment taken in error, or a successful charge where we cannot place you in any suitable batch.",
          "A class we cancel and cannot reasonably replace in the same week.",
          "A situation where we are unable to deliver the live teaching you paid for.",
        ],
      },
      {
        heading: "Cancelling future months",
        paragraphs: [
          "There is nothing to switch off: we do not auto-debit, save a card or set up a UPI mandate. Each month is a new payment link. To stop, do not pay the next link, or tell us on WhatsApp so we can free your seat.",
          "Unused time in a month that has already started is not carried forward as a cash refund, unless we agree otherwise in writing for one of the good-faith cases above.",
        ],
      },
      {
        heading: "Career counselling",
        paragraphs: [
          "We do not offer career counselling. The courses are Communication Fundamentals, Intermediate English Communication, Interactive Speaking and GDPI & Interview Preparation.",
        ],
      },
      {
        heading: "How to ask",
        paragraphs: [
          "Send one WhatsApp message to +91 96744 79949 with your name, the course, the payment date and the reason. You may also email info@learnwithsmile.app. We reply during 10am–midnight IST every day. We start an approved refund within 2 working days. It goes back to the original payment method where the provider allows it; Razorpay usually takes 2–7 days for UPI and 5–10 days for cards to reach you.",
        ],
      },
      {
        heading: "Chargebacks",
        paragraphs: [
          "Please contact us before you raise a dispute with your bank or UPI app. Many issues are a misplaced batch or a duplicate charge that we can correct faster than a chargeback. Unjustified chargebacks may lead to us pausing a seat while the dispute is open.",
        ],
      },
      {
        heading: "Your legal rights",
        paragraphs: [
          "This policy is our usual practice. It does not take away a right under Indian consumer law, or under the consumer law where you live, that cannot be waived. If that right requires a remedy, the remedy still applies.",
        ],
      },
      YOUR_CHOICES,
      GRIEVANCE_OFFICER,
    ],
  },
  "/child-protection": {
    path: "/child-protection",
    eyebrow: "Child protection",
    h1: "Child Protection Policy",
    standfirst:
      "Learn With Smile teaches learners 16+ only, including students still in school. We do not run courses for younger children, and we do not enrol anyone under 16. A parent or guardian completes admission for a learner under 18.",
    updated: "2026-12-17",
    sections: [
      {
        heading: "Learners 16+ only",
        paragraphs: [
          "Every course (Communication Fundamentals, Intermediate English Communication, Interactive Speaking and GDPI & Interview Preparation) is for learners aged 16 and above in India, including students still in school.",
          "We do not run Kids courses and we do not place anyone under 16 in a batch. For younger children, look at a dedicated kids platform.",
          "For a learner aged 16 or 17, a parent or guardian completes admission and consents to the enrolment before the first class. We message the learner and the parent or guardian on WhatsApp about fees and attendance. We do not teach school subjects or coach for board exams.",
        ],
      },
      {
        heading: "If we learn a learner is under 16",
        paragraphs: [
          "We pause the seat and talk to the learner and, where we can, a parent or guardian before anything else happens. We do not knowingly collect information from anyone under 16 for marketing, and we do not run ads aimed at children. For a learner aged 16 or 17, we use their information only to run the class, with the parent or guardian’s consent.",
        ],
      },
      {
        heading: "The law we follow",
        paragraphs: [
          "We are based in Kolkata, West Bengal, India, and Indian law is the floor: the Digital Personal Data Protection Act, 2023, the Protection of Children from Sexual Offences Act, 2012 (POCSO) and the Information Technology Act, 2000. Where the law requires a report, we will report.",
          "We do not claim a safeguarding certificate, a COPPA seal or a GDPR children’s-privacy badge.",
        ],
      },
      {
        heading: "How to raise a concern",
        paragraphs: [
          "Message +91 96744 79949 on WhatsApp or email info@learnwithsmile.app with the batch, the date and what happened. We reply 10am–midnight IST every day. The contact block is at the end of this page.",
          "If we reasonably believe someone is at immediate risk of harm, we may contact the police or the appropriate authority, even if you asked us not to.",
        ],
      },
      GRIEVANCE_OFFICER,
      {
        heading: "Changes",
        paragraphs: [
          "We may update this policy when our courses or the law change. The date at the top is the latest version.",
        ],
      },
    ],
  },
};
