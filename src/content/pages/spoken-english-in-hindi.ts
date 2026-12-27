import type { ArticleBody } from "@/content/blog/blocks";

/** /spoken-english-in-hindi: written in Hindi for Hindi-first searchers. */
export const body: ArticleBody = [
  { t: "h2", text: "पहले सच: कितना समय लगता है?" },
  {
    t: "p",
    text: "अगर आप अभी एक पूरा वाक्य भी नहीं बोल पाते, तो अपना परिचय, दुकान, फ़ोन कॉल और किसी जाने-पहचाने टॉपिक पर एक मिनट बोलने के लिए हमारा [Basic Spoken English](/course-spoken-english-hindi) कोर्स **3 महीने** का है: कुल 36 लाइव क्लास, हफ़्ते में 3, हर क्लास 70 मिनट। अगर आप English समझ लेते हैं और सिर्फ़ बोल नहीं पाते, तो [Communication Fundamentals](/course-communication-fundamentals) **3 महीने** का कोर्स है। “30 दिन में फ़्लुएंट” विज्ञापन है, प्लान नहीं। [पूरा हिसाब यहाँ](/how-long-to-learn-spoken-english)।",
  },

  { t: "h2", text: "हिंदी का वाक्य English में कैसे बदलता है" },
  {
    t: "p",
    text: "हिंदी में काम वाला शब्द (verb) आख़िर में आता है। English में वह बीच में आता है। ज़्यादातर लोग यहीं अटकते हैं: दिमाग़ में हिंदी का क्रम चलता है और मुँह English के शब्द ढूँढता है।",
  },
  {
    t: "wordorder",
    title: "काम वाला शब्द कहाँ जाता है?",
    legend: { who: "कौन", action: "काम", rest: "बाकी बात" },
    sets: [
      [
        {
          name: "हिंदी",
          lang: "hi",
          words: [
            { text: "मैं", role: "who" },
            { text: "दिल्ली में", role: "rest" },
            { text: "रहता हूँ", role: "action" },
          ],
        },
        {
          name: "English",
          lang: "en",
          words: [
            { text: "I", role: "who" },
            { text: "live", role: "action" },
            { text: "in Delhi", role: "rest" },
          ],
        },
      ],
      [
        {
          name: "हिंदी",
          lang: "hi",
          words: [
            { text: "हम", role: "who" },
            { text: "कल रिपोर्ट", role: "rest" },
            { text: "भेजेंगे", role: "action" },
          ],
        },
        {
          name: "English",
          lang: "en",
          words: [
            { text: "We", role: "who" },
            { text: "will send", role: "action" },
            { text: "the report tomorrow", role: "rest" },
          ],
        },
      ],
    ],
    say: "पहले **कौन** और **काम** बोलिए। बाकी बात बाद में।",
  },
  {
    t: "table",
    caption: "क्रम बदलिए: कौन → काम → क्या",
    head: ["हिंदी", "शब्द-दर-शब्द (ग़लत)", "सही English"],
    rows: [
      ["हम चाय पीते हैं।", "We tea drink.", "We drink tea."],
      ["मैं बैंक में काम करता हूँ।", "I bank in work.", "I work in a bank."],
      ["उसने मुझे फ़ोन किया।", "He me phone did.", "He called me."],
      ["मुझे छुट्टी चाहिए।", "To me leave want.", "I need a day off."],
    ],
  },

  { t: "h2", text: "घर पर 15 मिनट: क्या करें" },
  {
    t: "ol",
    items: [
      "**ज़ोर से बोलिए, मन में नहीं।** 5 मिनट किसी भी टॉपिक पर: आज का दिन, आपका काम, कल का प्लान। फ़ोन पर रिकॉर्ड कीजिए और अगले दिन सुनिए।",
      "**शब्द नहीं, पूरे वाक्य याद कीजिए।** “Can you send me the file?” जैसे 5 तैयार वाक्य। सिर्फ़ शब्दों की लिस्ट से बोलना नहीं आता।",
      "**सुनकर दोहराइए।** 1–2 मिनट का साफ़ English वीडियो लीजिए, हर वाक्य पर रोकिए और वैसे ही बोलिए।",
      "**छोटे वाक्य बोलिए।** हिंदी में लंबा वाक्य सोचकर उसे ट्रांसलेट मत कीजिए। एक बात, एक छोटा वाक्य।",
    ],
  },

  { t: "h2", text: "हिंदी बोलने वालों की आम गलतियाँ" },
  {
    t: "table",
    caption: "ये गलतियाँ हिंदी से सीधा ट्रांसलेट करने की वजह से होती हैं।",
    head: ["आम गलती", "सही English", "क्यों होती है"],
    rows: [
      ["I am agree.", "I agree.", "“मैं सहमत हूँ” का सीधा अनुवाद"],
      ["We discussed about the plan.", "We discussed the plan.", "“के बारे में” जोड़ने की आदत"],
      [
        "I am living here since 2 years.",
        "I have been living here for 2 years.",
        "“से” के लिए हर बार since",
      ],
      [
        "One of my friend is a doctor.",
        "One of my friends is a doctor.",
        "one of के बाद friends आता है, friend नहीं",
      ],
      [
        "Today morning I went to office.",
        "This morning I went to the office.",
        "“आज सुबह” का शब्द-दर-शब्द अनुवाद",
      ],
      ["He don't know.", "He doesn't know.", "he / she / it के साथ does"],
    ],
  },
  {
    t: "p",
    text: "**उच्चारण:** हिंदी में “व” एक ही आवाज़ है, इसलिए v और w (very / west) अक्सर एक जैसे निकलते हैं। school को “iskool” बोलना भी आम है। ये सुनकर और दोहराकर ठीक होते हैं, किताब पढ़कर नहीं।",
  },

  { t: "h2", text: "क्लास की ज़रूरत कब है?" },
  {
    t: "p",
    text: "कुछ हफ़्ते ऊपर वाला अभ्यास करने के बाद भी अगर बोलते वक्त अटक जाते हैं, तो कमी जानकारी की नहीं, **बोलने के मौक़ों और सुधार** की है। 25–40 लोगों की क्लास में घंटे भर में मुश्किल से 1–2 मिनट बोलने को मिलते हैं; करीब 6 लोगों के बैच में लगभग 8–10 मिनट। [पूरा हिसाब](/blog/speaking-minutes-in-a-60-minute-class)।",
  },
  {
    t: "table",
    caption: "फ़ीस हर महीने, टैक्स सहित। कोई लोन या ऑटो-डेबिट नहीं।",
    head: ["आपकी हालत", "कोर्स", "क्लास और फ़ीस"],
    rows: [
      [
        "एक पूरा वाक्य भी मुश्किल है; हिंदी में समझना है",
        "[Basic Spoken English](/course-spoken-english-hindi)",
        "36 क्लास · हफ़्ते में 3 × 70 मिनट · ₹1,199/माह",
      ],
      [
        "English समझते हैं, पर बोल नहीं पाते",
        "[Communication Fundamentals](/course-communication-fundamentals)",
        "36 क्लास · हफ़्ते में 3 × 70 मिनट · ₹1,399/माह",
      ],
      [
        "छोटे वाक्य बनते हैं, पर tense और flow टूटता है",
        "[Intermediate English Communication](/course-intermediate-english)",
        "48 क्लास · हफ़्ते में 3 × 70 मिनट · ₹1,999/माह",
      ],
      [
        "शब्द आते हैं, पर बोलते वक्त जम जाते हैं",
        "[Interactive Speaking](/course-interactive-speaking)",
        "36 क्लास · हफ़्ते में 3 × 70 मिनट · ₹1,599/माह",
      ],
    ],
  },
  {
    t: "p",
    text: "Basic Spoken English में हिंदी वालों का अलग बैच है: टीचर हिंदी में समझाते हैं और आप English में बोलते हैं। बाकी कोर्स English में हैं; Communication Fundamentals में अटकने पर हिंदी में मदद मिलती है।",
  },

  { t: "h2", text: "हम क्या वादा नहीं करते" },
  {
    t: "ul",
    items: [
      "30 दिन में फ़्लुएंसी नहीं।",
      "कोई सर्टिफ़िकेट नहीं। इंटरव्यू में आपकी बोली सुनी जाती है, काग़ज़ नहीं।",
      "नौकरी या प्रमोशन की कोई गारंटी नहीं।",
      "16 साल से कम उम्र के लिए क्लास नहीं, और रोज़ वाली क्लास भी नहीं।",
    ],
  },
  { t: "cta", course: "/course-spoken-english" },
];
