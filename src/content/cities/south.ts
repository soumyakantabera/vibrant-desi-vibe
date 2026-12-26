import type { CityRecord } from "./types";

/** Interactive Speaking and Intermediate only: no teacher explains in a South Indian language. */
export const SOUTH: CityRecord[] = [
  {
    slug: "bengaluru",
    path: "/spoken-english-classes-bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    geoRegion: "IN-KA",
    lat: "12.9716",
    lng: "77.5946",
    aliases: ["bangalore"],
    areas:
      "Whitefield, Koramangala, Indiranagar, Electronic City, Marathahalli, HSR Layout, BTM Layout and Jayanagar",
    courses: "english",
    title: "Spoken English Classes in Bengaluru for Tech Teams",
    description:
      "Live online English speaking practice for Bengaluru: standups, demos, one-on-ones and appraisals. For people who read and write well but go quiet on calls.",
    hero: "For engineers and analysts who write good English all day and go quiet in the meeting.",
    short:
      'In Bengaluru the problem is rarely vocabulary. It is the moment someone says "any thoughts?" and you type it in the chat instead of saying it.',
    problemTitle: "The Bengaluru problem: your best point stays in the chat box",
    problem: [
      "You review code, write documents and answer long threads in English. Then comes the standup, the demo to a team in another time zone, or the one-on-one where you must say what you did without making it small.",
      'Quiet people get described as "needs to be more visible". That is a speaking problem, not a technical one, and it can be practised.',
    ],
    linesTitle: "Four Bengaluru moments, and what to say",
    lines: [
      [
        "Standup, you are blocked",
        "I am working on it, some issue is there.",
        "I'm blocked on API access. I asked for it on Monday. Can someone from platform help me today?",
      ],
      [
        "Scope grows on a client call",
        "Okay, we will try to do.",
        "We can add that. It moves the release by a week. Would you like it now, or in the next version?",
      ],
      [
        "Someone talks over you",
        "(silence)",
        "Can I finish this one point? I think it changes the plan.",
      ],
      [
        "Appraisal",
        "I did my work properly the whole year.",
        "I led the billing migration. We finished in March, and support tickets fell in the next quarter.",
      ],
    ],
    practiceTitle: "What a Bengaluru learner practises",
    practice: [
      "**Speaking early in a meeting,** in the first five minutes, before it gets harder.",
      "**Disagreeing politely** with someone senior or abroad. See [English for software engineers](/english-for-software-engineers-india).",
      "**Data stories:** the finding first, the chart second. See [English for data analysts](/english-for-data-analysts-india).",
    ],
    languageTitle: "The class runs in English",
    language:
      "Batches mix people from many states, as Bengaluru offices do. We do not explain in Kannada, Tamil, Telugu or Malayalam, so you need to follow simple English already. Most people working here do.",
    timing:
      "Pick a batch that misses your standup and your US or Europe calls. Release weeks happen, and every class is recorded.",
    faqs: [
      {
        q: "I can write English but freeze in standups. Which course?",
        a: "Interactive Speaking: 2 live classes a week of 90 minutes, ₹1,599 a month, about 6 learners. There is no grammar lesson. You speak, get interrupted and answer.",
      },
      {
        q: "I don't speak Hindi. Can I join from Bengaluru?",
        a: "Yes. Interactive Speaking and Intermediate English Communication run in English. You need about B1 level, which the 1-minute level test can check.",
      },
    ],
  },
  {
    slug: "hyderabad",
    path: "/spoken-english-classes-hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    geoRegion: "IN-TG",
    lat: "17.3850",
    lng: "78.4867",
    aliases: ["secunderabad"],
    areas:
      "HITEC City, Gachibowli, Madhapur, Kukatpally, Ameerpet, Dilsukhnagar, Himayatnagar and Secunderabad",
    courses: "english",
    title: "Spoken English Classes in Hyderabad, Live Online",
    description:
      "Live online English speaking practice for Hyderabad: GCC interviews, pharma reviews and US client calls. For people with good technical skills who freeze.",
    hero: "For GCC interviews, pharma reviews and late-evening calls with US teams.",
    short:
      "Hyderabad trains people very well in tools. Ameerpet can teach you the software. The interview then asks you to explain it to a person, and that is what we practise.",
    problemTitle: "The Hyderabad problem: the course is complete, the explanation is not",
    problem: [
      "Many people here finish a certificate, clear the technical round, and lose marks in the conversation after it. In pharma and life sciences, the work is right but the reviewer cannot follow the reason. On a US call at 9pm, a small doubt is left unsaid.",
      'Explaining is a separate skill from knowing. It needs a listener who says, "I didn\'t get that. Can you explain again?"',
    ],
    linesTitle: "Four Hyderabad moments, and what to say",
    lines: [
      [
        'Interviewer: "Explain your project"',
        "It is a cloud project, I used many tools like that.",
        "A hospital was losing appointment data. I moved it to the cloud, so two branches now see the same calendar.",
      ],
      [
        "Pharma review, a failed batch test",
        "Reading came wrong, we did again.",
        "The first reading was outside the limit. We found a dirty probe, cleaned it and repeated the test. Both records are attached.",
      ],
      [
        "US client asks for a date",
        "We will do as soon as possible.",
        "You'll have it by Friday, end of day your time. If that changes, I'll tell you by Wednesday.",
      ],
      [
        "You did not follow the accent",
        "Okay, okay.",
        "I missed the name of the server. Could you say it once more, slowly?",
      ],
    ],
    practiceTitle: "What a Hyderabad learner practises",
    practice: [
      "**One project, three lengths:** 20 seconds, 1 minute and 3 minutes.",
      "**Giving a date and keeping it,** out loud, on a call. See [English for client calls](/english-for-client-calls-india).",
      "**Follow-up questions,** because prepared answers run out quickly. See [campus placements](/english-for-campus-placements-india).",
    ],
    languageTitle: "No Telugu, and you do not need Hindi",
    language:
      "Our teachers do not explain in Telugu. Both courses we offer here run in English, so what matters is that you can follow a simple English conversation.",
    timing:
      "Night batches suit people whose US calls end early, and afternoon batches suit late shifts. Tell us your shift and we will say if a batch fits.",
    faqs: [
      {
        q: "Is the lack of Telugu a problem?",
        a: "Not if you already follow English at work or college. If you need the basics explained in Telugu, a local teacher is the better choice, and we will tell you so.",
      },
      {
        q: "Which course is best for a GCC interview in Hyderabad?",
        a: "Interactive Speaking (₹1,599 a month) if your grammar is fine and you freeze. Intermediate English Communication (₹1,999 a month) if the same errors keep showing in your answers and emails.",
      },
    ],
  },
  {
    slug: "chennai",
    path: "/spoken-english-classes-chennai",
    name: "Chennai",
    state: "Tamil Nadu",
    geoRegion: "IN-TN",
    lat: "13.0827",
    lng: "80.2707",
    areas: "OMR, Velachery, Tambaram, T. Nagar, Anna Nagar, Adyar, Porur and Guindy",
    courses: "english",
    title: "Spoken English Classes in Chennai for Work, Live Online",
    description:
      "Live online English speaking practice for Chennai: OMR client calls, support roles and auto plants. Runs in English, not Tamil. About 6 learners, one teacher.",
    hero: "For OMR teams, support centres and auto plants where the email is perfect and the call is not.",
    short:
      "Chennai's written English is strong. The trouble starts when there is no time to write. We take away the drafting time, a little more each week.",
    problemTitle: "The Chennai problem: you want the sentence to be correct first",
    problem: [
      "Good schooling teaches people to respect correct English. On an OMR client call that habit slows you down, because you hold the sentence until it is perfect. In Sriperumbudur and Oragadam, supervisors have to brief visiting teams on the spot, with a machine running behind them.",
      "We let mistakes happen, note them, and fix them after you finish. Speaking first and correcting second is the whole method.",
    ],
    linesTitle: "Four Chennai moments, and what to say",
    lines: [
      [
        "Client asks something you did not prepare",
        "One minute, I will check and come back.",
        "My first view is that it's the network, not the app. Give me an hour to confirm it.",
      ],
      [
        "Support call, the customer repeats the problem",
        "Madam, already you told this.",
        "Thank you, I have that noted. The payment failed twice on Sunday. Let me look at Sunday first.",
      ],
      [
        "Visitors on the shop floor",
        "This is the welding section. Here welding is done.",
        "This line welds 60 door frames an hour. The robot does the long joints, and Kumar's team does the corners.",
      ],
      [
        'Manager abroad: "How are things?"',
        "Fine, sir. All fine.",
        "Mostly good. Testing is on time. One worry: we lose two people to exams next week.",
      ],
    ],
    practiceTitle: "What a Chennai learner practises",
    practice: [
      "**Answering without preparation,** in 30 seconds, on a topic you did not choose.",
      "**Support English:** calm openings and clean endings. See [English for BPO jobs](/english-for-bpo-jobs-india).",
      "**Walking someone through a process,** step by step, with numbers.",
    ],
    languageTitle: "A straight answer on Tamil",
    language:
      "We do not explain in Tamil. If you read English and can follow a class in it, this works well. If you want explanations in Tamil, choose a Tamil-medium class nearby: several exist, and it will serve you better.",
    timing:
      "OMR and GST Road take up enough of the day. You log in from home, and afternoon, evening and night batches run on IST.",
    faqs: [
      {
        q: "Which course suits a Chennai IT employee who freezes on calls?",
        a: "Interactive Speaking: 2 live classes a week of 90 minutes for 3 months, ₹1,599 a month. It practises meetings, client calls and presentations under time pressure.",
      },
      {
        q: "My English is correct but slow. Is Intermediate too easy for me?",
        a: "Probably. Intermediate is for people whose errors still show. If your English is correct and slow, Interactive Speaking fits better. A teacher hears you before you pay.",
      },
    ],
  },
  {
    slug: "coimbatore",
    path: "/spoken-english-classes-coimbatore",
    name: "Coimbatore",
    state: "Tamil Nadu",
    geoRegion: "IN-TN",
    lat: "11.0168",
    lng: "76.9558",
    areas: "Gandhipuram, R.S. Puram, Peelamedu, Saravanampatti, Singanallur and Ganapathy",
    courses: "english",
    title: "Spoken English Classes in Coimbatore, Live Online",
    description:
      "Live online English speaking practice for Coimbatore: pump and textile exports, hospitals and Saravanampatti IT. Runs in English. About 6 learners a batch.",
    hero: "For engineering firms, mills, hospitals and Saravanampatti offices that deal with people outside Tamil Nadu.",
    short:
      "Coimbatore's technical people are now asked to sell, explain and host visitors. The knowledge is deep. The English for talking about it needs exercise.",
    problemTitle: "The Coimbatore problem: the engineer has to do the talking",
    problem: [
      "In a pump, motor or textile firm, the person who understands the product is often the one on the call with a dealer in Pune or a buyer in Africa. In hospitals, staff speak with patients who travel in from Kerala and beyond. Neither job was described as an English job.",
      "Technical people tend to give every detail. Good spoken English here means choosing the one detail the listener needs.",
    ],
    linesTitle: "Three Coimbatore moments, and what to say",
    lines: [
      [
        "Dealer asks why your pump costs more",
        "Our quality is good, material is good, everything is good.",
        "The motor winding is copper, so it runs cooler and lasts longer. Most dealers see fewer returns.",
      ],
      [
        "Buyer visits the mill",
        "This is spinning, that is one more section.",
        "Cotton comes in at that door and leaves as yarn here, about two days later. Shall we follow one bale?",
      ],
      [
        "Hospital front office, a worried family",
        "Doctor will come, you sit.",
        "The doctor is in surgery until 11. I'll call you myself when she is free. Would you like some water?",
      ],
    ],
    practiceTitle: "What a Coimbatore learner practises",
    practice: [
      "**Explaining a product to someone who is not an engineer.**",
      "**Hosting a visitor:** welcome, tour, questions, next step. See [English for presentations](/english-for-presentations-india).",
      "**Calls with dealers and buyers,** including the awkward ones about price and returns.",
    ],
    languageTitle: "Runs in English, not in Tamil",
    language:
      "We say this early so you do not waste a month: nobody will explain in Tamil. Interactive Speaking and Intermediate suit people who already manage in English and want to manage well.",
    timing:
      "General-shift engineers usually take the evening batch, and hospital staff often prefer afternoons.",
    faqs: [
      {
        q: "Do you have a centre in Gandhipuram or Peelamedu?",
        a: "No. The office is in Kolkata and classes are live online. You join from home or from an office room with a headset.",
      },
      {
        q: "I am an engineer who must now handle export calls. Which course?",
        a: "Interactive Speaking (₹1,599 a month) for calls and visitors. Choose Intermediate English Communication (₹1,999 a month) if emails and tenses also need work.",
      },
    ],
  },
  {
    slug: "kochi",
    path: "/spoken-english-classes-kochi",
    name: "Kochi",
    state: "Kerala",
    geoRegion: "IN-KL",
    lat: "9.9312",
    lng: "76.2673",
    aliases: ["ernakulam", "cochin"],
    areas: "Kakkanad, Edappally, Kaloor, Vyttila, Palarivattom, Fort Kochi and Aluva",
    courses: "english",
    title: "Spoken English Classes in Kochi for Jobs, Live Online",
    description:
      "Live online English speaking practice for Kochi: Infopark teams, nurses planning to work abroad, and tourism. Runs in English, about 6 learners a batch.",
    hero: "For Infopark teams, health-care staff with plans abroad, and people who host the world in Fort Kochi.",
    short:
      "Kochi reads English comfortably. What gets tested is live conversation: a ward handover, a guest's odd question, a manager who interrupts. We rehearse the parts you cannot memorise.",
    problemTitle: "The Kochi problem: prepared answers meet unprepared questions",
    problem: [
      "People here often study for an interview or a move abroad with lists of model answers. The first question goes well. The second one, which grows out of your own answer, does not.",
      "Nurses feel it at handover. Infopark teams feel it in reviews. Homestay and houseboat hosts feel it when a guest asks about something that is not in the brochure.",
    ],
    linesTitle: "Four Kochi moments, and what to say",
    lines: [
      [
        "Hospital handover",
        "Patient is okay, medicine given.",
        "Mr Thomas had his painkiller at 2. His pain is down from 7 to 3. Please check the drip at 6.",
      ],
      [
        'Overseas job interview: "Tell me about a hard day"',
        "Every day is hard, but I manage.",
        "We were two nurses short one night. I listed the urgent patients first, and asked the ward next door for help.",
      ],
      [
        "Guest asks about something not in the plan",
        "That is not there in package.",
        "It isn't in your package, but the ferry takes ten minutes and costs very little. Shall I show you the jetty?",
      ],
      [
        "Review call at Infopark",
        "It will be completed, no issue.",
        "Two of the three screens are done. The third needs your logo file. Can you send it today?",
      ],
    ],
    practiceTitle: "What a Kochi learner practises",
    practice: [
      "**The second question:** staying in a conversation after your prepared answer ends.",
      "**Handover English:** short, in order, with times and numbers.",
      "**Interview stories** from your own work. If a date is fixed, see [GDPI & Interview Preparation](/course-gdpi-preparation).",
    ],
    languageTitle: "No Malayalam in class, and no IELTS or OET coaching",
    language:
      "Explanations are in simple English, not Malayalam. We do not coach for IELTS or OET. If you need a score, take a test course. If you need to hold a conversation once you arrive, this is the right kind of class.",
    timing:
      "Hospital rosters rotate, so ask about the recording and about which batch fits your duty weeks.",
    faqs: [
      {
        q: "I am a nurse in Kochi planning to go abroad. Will this help?",
        a: "It helps with real conversation: handovers, worried families, interviews. It does not replace IELTS or OET coaching, which we do not offer. Interactive Speaking (₹1,599 a month) is the usual fit.",
      },
      {
        q: "Is there a class in Ernakulam I can attend in person?",
        a: "Not with us. Every class is live online with about 6 learners and the same teacher. For a classroom, choose a local institute.",
      },
    ],
  },
  {
    slug: "visakhapatnam",
    path: "/spoken-english-classes-visakhapatnam",
    name: "Visakhapatnam",
    state: "Andhra Pradesh",
    geoRegion: "IN-AP",
    lat: "17.6868",
    lng: "83.2185",
    aliases: ["vizag"],
    areas:
      "Dwaraka Nagar, MVP Colony, Gajuwaka, Madhurawada, Rushikonda, Siripuram and Seethammadhara",
    courses: "english",
    title: "Spoken English Classes in Visakhapatnam (Vizag), Online",
    description:
      "Live online English speaking practice for Vizag: port and plant staff, pharma units, IT offices and engineering students. Runs in English, about 6 learners.",
    hero: "For port, steel and pharma staff, Madhurawada offices and engineering students before the campus drive.",
    short:
      "Vizag has strong engineers and few reasons to speak English aloud between one interview and the next. A small live batch gives you that reason twice a week.",
    problemTitle: "The Vizag problem: good marks, and nobody to talk to",
    problem: [
      "College is taught from English books and discussed in Telugu. The written test goes well. In the group discussion, someone from another city starts first and the chance passes.",
      "At the port, the steel plant or a pharma unit, the same thing happens later: a visiting inspector or a ship's officer asks, and the person who knows most says least.",
    ],
    linesTitle: "Three Vizag moments, and what to say",
    lines: [
      [
        "Group discussion, someone has already said your point",
        "Same point I also want to tell.",
        "I agree with Priya, and I'd add one thing: it costs less only if the plant runs at night.",
      ],
      [
        "Port office, a document is missing",
        "Paper is not there, cannot do.",
        "We have the invoice but not the packing list. If it reaches us by noon, the box still makes today's ship.",
      ],
      [
        "Inspector at a pharma unit",
        "We are following all rules, sir.",
        "We check the room temperature every hour. Here is today's log, and here is who signed it.",
      ],
    ],
    practiceTitle: "What a Vizag learner practises",
    practice: [
      "**Entering a group discussion** when you were not first. See [campus placements](/english-for-campus-placements-india).",
      '**Showing, not claiming:** a number, a log or an example in place of "very good".',
      "**Small talk** with visitors, which nobody teaches and everybody notices.",
    ],
    languageTitle: "Taught in English, not in Telugu",
    language:
      "We do not explain in Telugu. If you studied from English books, you can follow the class.",
    timing:
      "Plant shifts and semester exams both move around. Choose the batch that suits this month, and use the recordings for the rest.",
    faqs: [
      {
        q: "I am in my final year in Vizag. When should I start?",
        a: "About three months before the campus drive, because Interactive Speaking is a 3-month course (₹1,599 a month). With under six weeks left, ask about GDPI & Interview Preparation.",
      },
      {
        q: "Do you teach in Telugu?",
        a: "No. Both courses offered here run in English. If simple English is hard to follow, a Telugu-medium class near you is a better first step.",
      },
    ],
  },
];
