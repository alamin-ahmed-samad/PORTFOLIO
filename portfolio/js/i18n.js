/* =========================================================
   I18N — English ⇄ বাংলা
   Strategy: key on the English source text, swap text nodes and
   a few attributes in place. No markup changes needed, and the
   original strings are cached so switching back is lossless.
   ========================================================= */

const DICT = {
  /* ---------------- document titles ---------------- */
  "Alamin Ahmed Samad | Data Entry Specialist & Web Developer":
    "আলামিন আহমেদ সামাদ | ডেটা এন্ট্রি স্পেশালিস্ট ও ওয়েব ডেভেলপার",
  "Data Entry Specialist in Bangladesh | Alamin Ahmed Samad":
    "বাংলাদেশে ডেটা এন্ট্রি স্পেশালিস্ট | আলামিন আহমেদ সামাদ",
  "AI-Assisted Web Developer in Bangladesh | Alamin Samad":
    "বাংলাদেশে এআই-সহায়ক ওয়েব ডেভেলপার | আলামিন সামাদ",


  /* ---------------- social ---------------- */
  "Connect": "যোগাযোগ",
  "Elsewhere": "অন্যত্র",
  "Social profiles": "সোশ্যাল প্রোফাইল",
  "Facebook": "ফেসবুক",
  "@as.ahmedsamad": "@as.ahmedsamad",
  "@king_samad9": "@king_samad9",
  "@samad7372": "@samad7372",
  "@kingsamad7372": "@kingsamad7372",
  "@smd_tech0": "@smd_tech0",
  "in/md-al-amin10": "in/md-al-amin10",
  "Facebook Page": "ফেসবুক পেজ",
  "Studio page": "স্টুডিও পেজ",
  "Instagram": "ইনস্টাগ্রাম",
  "Telegram": "টেলিগ্রাম",
  "TikTok": "টিকটক",
  "TikTok Tech": "টিকটক টেক",
  "LinkedIn": "লিংকডইন",
  "WhatsApp": "হোয়াটসঅ্যাপ",
  "Facebook page — personal profile": "ফেসবুক পেজ — ব্যক্তিগত প্রোফাইল",
  "Instagram — personal profile": "ইনস্টাগ্রাম — ব্যক্তিগত প্রোফাইল",
  "Telegram — personal": "টেলিগ্রাম — ব্যক্তিগত",
  "TikTok — personal profile": "টিকটক — ব্যক্তিগত প্রোফাইল",
  "Facebook page — studio page": "ফেসবুক পেজ — স্টুডিও পেজ",
  "TikTok — tech channel": "টিকটক — টেক চ্যানেল",
  "LinkedIn — professional profile": "লিংকডইন — পেশাগত প্রোফাইল",
  "GitHub — professional profile": "গিটহাব — পেশাগত প্রোফাইল",
  "WhatsApp — direct chat": "হোয়াটসঅ্যাপ — সরাসরি চ্যাট",
  "Chat on WhatsApp": "হোয়াটসঅ্যাপে চ্যাট করুন",
  "Ten places to find me.": "আমাকে পাওয়ার দশটি জায়গা।",
  "Personal feeds, a page for the studio work, and a tech channel where I post build notes. DMs are open on all of them.":
    "ব্যক্তিগত ফিড, স্টুডিওর কাজের জন্য আলাদা পেজ, আর বিল্ড-নোট পোস্ট করার একটি টেক চ্যানেল। সবখানেই ডিএম খোলা।",
  "Message me where you already are.": "আপনি যেখানে আছেন, সেখানেই মেসেজ দিন।",
  "Same person on every platform. Pick whichever you actually open — I answer messages faster than email.":
    "সব প্ল্যাটফর্মে একই মানুষ। যেটি আপনি সত্যিই খোলেন সেটিই বেছে নিন — ইমেইলের চেয়ে মেসেজে দ্রুত উত্তর দিই।",
  "Follow the work.": "কাজটা ফলো করুন।",
  "Personal feeds, a studio page and a tech channel — behind-the-scenes builds, and the odd spreadsheet tip.":
    "ব্যক্তিগত ফিড, একটি স্টুডিও পেজ আর একটি টেক চ্যানেল — পর্দার আড়ালের বিল্ড, আর মাঝে মাঝে স্প্রেডশিটের টিপস।",

  /* ---------------- voice ---------------- */
  "Voice introduction": "ভয়েস পরিচিতি",
  "Responsive Layout": "রেসপন্সিভ লেআউট",
  "AI Workflow": "এআই ওয়ার্কফ্লো",
  "Figma → Code": "ফিগমা থেকে কোড",
  "Cross-Browser": "সব ব্রাউজারে",
  "Basic SEO": "বেসিক এসইও",
  "MS Excel": "এমএস এক্সেল",
  "Figma": "ফিগমা",
  "Git": "গিট",
  "VS Code": "ভিএস কোড",
  "GitHub": "গিটহাব",
  "Netlify": "নেটলিফাই",
  "Vercel": "ভার্সেল",
  "ChatGPT": "চ্যাটজিপিটি",
  "Claude": "ক্লড",
  "clients_q4.xlsx": "clients_q4.xlsx",
  "Hear it from the developer — in English or Bangla.": "ডেভেলপারের কাছ থেকেই শুনুন — ইংরেজি বা বাংলায়।",
  "Hear it from the data specialist — in English or Bangla.": "ডেটা স্পেশালিস্টের কাছ থেকেই শুনুন — ইংরেজি বা বাংলায়।",
  "Voice note": "ভয়েস নোট",
  "Hear it in my own words — thirty-seven seconds.": "আমার নিজের ভাষায় শুনুন — সাঁইত্রিশ সেকেন্ড।",
  "Thirty-four seconds — how I actually work.": "চৌত্রিশ সেকেন্ড — আমি আসলে যেভাবে কাজ করি।",
  "Play the voice introduction": "ভয়েস পরিচিতি চালু করুন",
  "Pause the voice introduction": "ভয়েস পরিচিতি থামান",
  "Seek within the voice introduction": "ভয়েস পরিচিতির মধ্যে এগিয়ে যান",
  "Read the transcript": "ট্রান্সক্রিপ্ট পড়ুন",
  "Hi, I'm Alamin Ahmed Samad, an AI-assisted web developer based in Sylhet, Bangladesh. I build responsive, pixel-accurate websites with HTML, CSS and JavaScript. I use AI to move fast, then I finish every detail by hand — spacing, contrast, motion — so the result feels human and not generated. Landing pages, dashboards, e-commerce front-ends. Clean code, tested on real devices. If you have a layout that keeps breaking on mobile, send me the brief. I'll reply with a scope, a timeline, and a fixed price.": "আসসালামু আলাইকুম। আমি আলামিন আহমেদ সামাদ, একজন এআই-সহায়ক ওয়েব ডেভেলপার, সিলেট, বাংলাদেশ থেকে। আমি এইচটিএমএল, সিএসএস আর জাভাস্ক্রিপ্ট দিয়ে রেসপন্সিভ ও পিক্সেল-পারফেক্ট ওয়েবসাইট বানাই। এআই দিয়ে আমি দ্রুত কাজ করি, তারপর প্রতিটা ডিটেইল নিজের হাতে শেষ করি — স্পেসিং, কনট্রাস্ট, মোশন — যাতে ফলাফলটা মানুষের হাতে বানানো মনে হয়। ল্যান্ডিং পেজ, ড্যাশবোর্ড, ই-কমার্স ফ্রন্ট-এন্ড — পরিষ্কার কোড, রিয়েল ডিভাইসে টেস্ট করা। মোবাইলে যদি কোনো লেআউট বারবার ভাঙে, আমাকে ব্রিফটা পাঠান। স্কোপ, টাইমলাইন আর ফিক্সড প্রাইস নিয়ে একদিনের মধ্যে উত্তর দেব।",
  "Hello, I'm Alamin Ahmed Samad, a data entry specialist with a Grade A certificate in MS Office applications. I turn messy documents into clean, accurate spreadsheets. Invoices, contact lists, inventory, and formatted reports. I work in Bengali, English and Hindi, so I can read your source material directly, without a translation step. Every file is treated as confidential, and every sheet is checked twice before delivery. Send me one sample page, and I'll return a cleaned version, so you can judge the accuracy before you hire me.": "আসসালামু আলাইকুম। আমি আলামিন আহমেদ সামাদ, একজন ডেটা এন্ট্রি স্পেশালিস্ট, এমএস অফিস অ্যাপ্লিকেশনে গ্রেড এ সার্টিফিকেট সহ। এলোমেলো ডকুমেন্ট আমি পরিষ্কার আর নির্ভুল স্প্রেডশিটে রূপান্তর করি — ইনভয়েস, কন্টাক্ট লিস্ট, ইনভেন্টরি আর ফরম্যাট করা রিপোর্ট। আমি বাংলা, ইংরেজি আর হিন্দিতে কাজ করি, তাই আপনার সোর্স ডকুমেন্ট সরাসরি পড়তে পারি, অনুবাদের ঝামেলা ছাড়াই। প্রতিটা ফাইল গোপনীয়, আর ডেলিভারির আগে প্রতিটা শিট দুইবার চেক করা হয়। একটা স্যাম্পল পেজ পাঠান, আমি পরিষ্কার করা ভার্সন ফেরত দেব — যাতে পুরো ব্যাচের কাজ দেওয়ার আগেই আপনি নির্ভুলতা যাচাই করতে পারেন।",

  /* ---------------- shared ---------------- */
  "Skip to content": "মূল কনটেন্টে যান",
  "Open to work": "কাজের জন্য উপলব্ধ",
  "Hire me": "নিয়োগ দিন",
  "Let's work together.": "চলুন একসাথে কাজ করি।",
  "Pick the channel you actually use — I reply within a day.": "যে মাধ্যমে আপনি সহজে কথা বলতে পারেন সেটি বেছে নিন — এক দিনের মধ্যে উত্তর দিই।",
  "Call": "কল করুন",
  "Sylhet, Bangladesh · Available worldwide": "সিলেট, বাংলাদেশ · বিশ্বব্যাপী কাজের জন্য উপলব্ধ",
  "Menu": "মেনু",
  "Close": "বন্ধ করুন",
  "Previous": "আগের",
  "Next": "পরের",
  "Project preview": "প্রজেক্ট প্রিভিউ",
  "Sample preview": "নমুনা প্রিভিউ",
  "Download CV": "সিভি ডাউনলোড",
  "Download CV (PDF)": "সিভি ডাউনলোড (PDF)",
  "Home": "হোম",
  "Data portfolio": "ডেটা পোর্টফোলিও",
  "Developer portfolio": "ডেভেলপার পোর্টফোলিও",
  "Built by hand · AI in the loop": "হাতে তৈরি · এআই সহায়তায়",
  "Confidential by default": "ডিফল্টভাবে গোপনীয়",

  /* ---------------- gate / index ---------------- */
  "Sylhet, Bangladesh · Available for Remote & On-site Work": "সিলেট, বাংলাদেশ · রিমোট ও অন-সাইট কাজের জন্য উপলব্ধ",
  "Alamin Ahmed Samad": "আলামিন আহমেদ সামাদ",
  "Data Entry Specialist & AI-Assisted Web Developer": "ডেটা এন্ট্রি স্পেশালিস্ট ও এআই-সহায়ক ওয়েব ডেভেলপার",
  "Two crafts.": "দুই দক্ষতা।",
  "One standard.": "একটাই মান।",
  "Two crafts. One standard.": "দুই দক্ষতা। একটাই মান।",
  "Data Entry Specialist": "ডেটা এন্ট্রি স্পেশালিস্ট",
  "& AI-Assisted Web Developer": "ও এআই-সহায়ক ওয়েব ডেভেলপার",
  "Alamin Ahmed Samad, AI-assisted web developer, at his front-end workspace in Sylhet, Bangladesh":
    "আলামিন আহমেদ সামাদ, এআই-সহায়ক ওয়েব ডেভেলপার, সিলেট, বাংলাদেশে তাঁর ফ্রন্ট-এন্ড ওয়ার্কস্পেসে",
  "Alamin Ahmed Samad, data entry specialist, at his desk with documents and spreadsheets":
    "আলামিন আহমেদ সামাদ, ডেটা এন্ট্রি স্পেশালিস্ট, ডকুমেন্ট ও স্প্রেডশিট নিয়ে তাঁর ডেস্কে",
  "Alamin Ahmed Samad working at his desk in Sylhet, Bangladesh":
    "আলামিন আহমেদ সামাদ সিলেট, বাংলাদেশে তাঁর ডেস্কে কাজ করছেন",
  "Alamin Ahmed Samad, front-end web developer in Sylhet, Bangladesh":
    "আলামিন আহমেদ সামাদ, সিলেট, বাংলাদেশের ফ্রন্ট-এন্ড ওয়েব ডেভেলপার",
  "Alamin Ahmed Samad building a website at his workspace in Sylhet, Bangladesh":
    "আলামিন আহমেদ সামাদ সিলেট, বাংলাদেশে তাঁর ওয়ার্কস্পেসে ওয়েবসাইট বানাচ্ছেন",
  "I provide accurate data entry and MS Office services, and build responsive websites using HTML, CSS and JavaScript. Choose the side you came for — each portfolio has its own tools, its own proof, its own way of working.":
    "আমি নির্ভুল ডেটা এন্ট্রি ও এমএস অফিস সেবা দিই, এবং HTML, CSS আর JavaScript দিয়ে রেসপন্সিভ ওয়েবসাইট বানাই। আপনি যে দিকটি খুঁজছেন সেটি বেছে নিন — প্রতিটি পোর্টফোলিওর আছে নিজস্ব টুল, নিজস্ব প্রমাণ আর নিজস্ব কাজের ধরন।",
  "Web Development": "ওয়েব ডেভেলপমেন্ট",
  "MS Office": "এমএস অফিস",
  "Web development": "ওয়েব ডেভেলপমেন্ট",
  "Data operations": "ডেটা অপারেশন",
  "AI-Assisted": "এআই-সহায়ক",
  "Web Developer": "ওয়েব ডেভেলপার",
  "Data Entry": "ডেটা এন্ট্রি",
  "Specialist": "স্পেশালিস্ট",
  "Responsive front-ends, landing pages and dashboards built with HTML, CSS and JavaScript — accelerated by AI workflows, finished by hand.":
    "HTML, CSS ও JavaScript দিয়ে তৈরি রেসপন্সিভ ফ্রন্ট-এন্ড, ল্যান্ডিং পেজ ও ড্যাশবোর্ড — এআই ওয়ার্কফ্লোতে দ্রুত, শেষ ছোঁয়াটুকু হাতে।",
  "Fast, accurate entry, spreadsheet management and document formatting — Bengali and English datasets handled with strict confidentiality.":
    "দ্রুত ও নির্ভুল এন্ট্রি, স্প্রেডশিট ব্যবস্থাপনা ও ডকুমেন্ট ফরম্যাটিং — বাংলা ও ইংরেজি ডেটাসেট সম্পূর্ণ গোপনীয়তার সঙ্গে।",
  "Open developer portfolio": "ডেভেলপার পোর্টফোলিও দেখুন",
  "Open data portfolio": "ডেটা পোর্টফোলিও দেখুন",

  /* ---------------- developer · nav & hero ---------------- */
  "Build": "নির্মাণ",
  "Stack": "স্ট্যাক",
  "Work": "কাজ",
  "About": "পরিচিতি",
  "Data entry": "ডেটা এন্ট্রি",
  "Sylhet, Bangladesh": "সিলেট, বাংলাদেশ",
  "Responsive Website": "রেসপন্সিভ ওয়েবসাইট",
  "Developer": "ডেভেলপার",
  "HTML, CSS & JavaScript": "এইচটিএমএল, সিএসএস ও জাভাস্ক্রিপ্ট",
  "I'm Alamin — a front-end web developer in Sylhet, Bangladesh, building responsive, pixel-accurate websites and landing pages with HTML, CSS and JavaScript. I move fast with AI workflows, then finish every detail by hand so the result still feels human.":
    "আমি আলামিন — সিলেট, বাংলাদেশের একজন ফ্রন্ট-এন্ড ওয়েব ডেভেলপার। HTML, CSS আর JavaScript দিয়ে রেসপন্সিভ ও পিক্সেল-নিখুঁত ওয়েবসাইট ও ল্যান্ডিং পেজ বানাই। এআই ওয়ার্কফ্লোতে দ্রুত এগোই, তারপর প্রতিটি খুঁটিনাটি হাতে শেষ করি যাতে ফলাফলটা মানুষের হাতে গড়া মনে হয়।",
  "See the work": "কাজগুলো দেখুন",
  "Live samples": "লাইভ নমুনা",
  "Responsive builds": "রেসপন্সিভ বিল্ড",
  "Languages spoken": "ভাষা",
  "Available now": "এখনই উপলব্ধ",
  "Front-end": "ফ্রন্ট-এন্ড",
  "Responsive Layout": "রেসপন্সিভ লেআউট",
  "AI Workflow": "এআই ওয়ার্কফ্লো",
  "Cross-Browser": "ক্রস-ব্রাউজার",
  "Basic SEO": "বেসিক এসইও",

  /* ---------------- developer · build ---------------- */
  "What I build": "আমি কী বানাই",
  "Six things I'm asked for, over and over.": "যে ছয়টি কাজ বারবার আমার কাছে আসে।",
  "Every build starts from a real layout problem — not a template. Here's the range I cover.":
    "প্রতিটি কাজ শুরু হয় বাস্তব কোনো লেআউট সমস্যা থেকে — টেমপ্লেট থেকে নয়। আমার কাজের পরিসর এই।",
  "Business & corporate sites": "ব্যবসা ও কর্পোরেট সাইট",
  "Multi-section company sites with clear hierarchy, service pages and a contact path that actually converts.":
    "স্পষ্ট হায়ারার্কিসহ বহু-সেকশনের কোম্পানি সাইট, সার্ভিস পেজ আর এমন যোগাযোগ-পথ যা সত্যিই কনভার্ট করে।",
  "Landing pages & funnels": "ল্যান্ডিং পেজ ও ফানেল",
  "Single-goal pages built around one action — fast to load, easy to test, clean on every screen size.":
    "একটিমাত্র অ্যাকশনকে ঘিরে তৈরি সিঙ্গেল-গোল পেজ — দ্রুত লোড হয়, টেস্ট করা সহজ, প্রতিটি স্ক্রিনে পরিচ্ছন্ন।",
  "Dashboards & login flows": "ড্যাশবোর্ড ও লগইন ফ্লো",
  "Sidebar layouts, data tables, empty states and auth screens — the unglamorous parts done properly.":
    "সাইডবার লেআউট, ডেটা টেবিল, এম্পটি স্টেট আর অথ স্ক্রিন — যে অংশগুলো নিয়ে কেউ কথা বলে না, সেগুলোও ঠিকভাবে করা।",
  "E-commerce front-ends": "ই-কমার্স ফ্রন্ট-এন্ড",
  "Product grids, filters, cart drawers and checkout steps — the interface side, wired and responsive.":
    "প্রোডাক্ট গ্রিড, ফিল্টার, কার্ট ড্রয়ার আর চেকআউট ধাপ — ইন্টারফেসের দিকটা, সম্পূর্ণ কার্যকর ও রেসপন্সিভ।",
  "Personal branding sites": "পার্সোনাল ব্র্যান্ডিং সাইট",
  "Portfolio and profile pages for freelancers and creators who need to look credible in five seconds.":
    "ফ্রিল্যান্সার ও ক্রিয়েটরদের জন্য পোর্টফোলিও ও প্রোফাইল পেজ — পাঁচ সেকেন্ডেই বিশ্বাসযোগ্য দেখাতে হবে যাদের।",
  "Custom web apps": "কাস্টম ওয়েব অ্যাপ",
  "Small interactive tools — calculators, trackers, booking forms — built with plain JavaScript, no bloat.":
    "ছোট ইন্টারঅ্যাকটিভ টুল — ক্যালকুলেটর, ট্র্যাকার, বুকিং ফর্ম — সাধারণ JavaScript দিয়ে, কোনো অতিরিক্ত ভার ছাড়াই।",

  /* ---------------- developer · workflow ---------------- */
  "The workflow": "কাজের ধারা",
  "AI does the typing.": "টাইপিং করে এআই।",
  "I do the judging.": "বিচার করি আমি।",
  "AI-assisted doesn't mean auto-generated. I prompt for structure, review every line, then rebuild the parts that don't survive real content.":
    "এআই-সহায়ক মানে অটো-জেনারেটেড নয়। আমি স্ট্রাকচারের জন্য প্রম্পট দিই, প্রতিটি লাইন দেখি, তারপর যে অংশগুলো আসল কনটেন্টে টেকে না সেগুলো আবার বানাই।",
  "Prompt-driven UI": "প্রম্পট-চালিত ইউআই",
  "Turning a brief into a layout direction in minutes instead of hours — then editing it into something specific.":
    "ব্রিফ থেকে মিনিটেই লেআউটের দিক ঠিক করা, ঘণ্টা নয় — তারপর সেটাকে সম্পাদনা করে নির্দিষ্ট কিছু বানানো।",
  "AI code generation & debugging": "এআই কোড জেনারেশন ও ডিবাগিং",
  "Scaffolding components fast, then tracing the bugs it leaves behind in the browser.":
    "দ্রুত কম্পোনেন্টের কাঠামো বানানো, তারপর ব্রাউজারে এর রেখে যাওয়া বাগগুলো খুঁজে বের করা।",
  "Hand-finished polish": "হাতে শেষ করা ফিনিশিং",
  "Spacing, line-height, focus states, breakpoints — the 10% that makes a page feel expensive.":
    "স্পেসিং, লাইন-হাইট, ফোকাস স্টেট, ব্রেকপয়েন্ট — এই ১০%ই পেজকে দামি অনুভব করায়।",

  /* ---------------- developer · work ---------------- */
  "Selected work": "নির্বাচিত কাজ",
  "Screens I've built and studied.": "যে স্ক্রিনগুলো বানিয়েছি আর পড়েছি।",
  "of 25 pieces shown. Tap any tile to open it full size.":
    "টি ২৫টির মধ্যে দেখানো হচ্ছে। যেকোনো টাইলে চাপ দিয়ে বড় করে দেখুন।",
  "Show all 25 projects": "২৫টি প্রজেক্টই দেখুন",
  "Web": "ওয়েব",

  /* ---------------- developer · process ---------------- */
  "How it runs": "কীভাবে চলে",
  "Four steps, no surprises.": "চার ধাপ, কোনো অপ্রত্যাশিত কিছু নেই।",
  "Brief & scope": "ব্রিফ ও পরিধি",
  "We agree on pages, sections and one measurable goal before a single pixel moves.":
    "একটি পিক্সেল নড়ার আগেই পেজ, সেকশন আর একটি মাপযোগ্য লক্ষ্য নিয়ে আমরা একমত হই।",
  "Layout direction": "লেআউটের দিক",
  "Type scale, spacing and a wireframe of the key screens — approved in one round.":
    "টাইপ স্কেল, স্পেসিং আর মূল স্ক্রিনগুলোর ওয়্যারফ্রেম — এক রাউন্ডেই অনুমোদন।",
  "Build with AI": "এআই দিয়ে নির্মাণ",
  "Components generated fast, then rewritten by hand until the code reads cleanly.":
    "দ্রুত কম্পোনেন্ট তৈরি, তারপর কোড পরিষ্কার হওয়া পর্যন্ত হাতে আবার লেখা।",
  "Polish & ship": "ফিনিশিং ও ডেলিভারি",
  "Breakpoint checks, accessibility pass, performance trim, then deploy and hand over.":
    "ব্রেকপয়েন্ট যাচাই, অ্যাক্সেসিবিলিটি পাস, পারফরম্যান্স টিউনিং — তারপর ডিপ্লয় ও হস্তান্তর।",

  /* ---------------- developer · skills ---------------- */
  "Toolkit": "টুলকিট",
  "What I actually reach for.": "আসলে যা আমি ব্যবহার করি।",
  "HTML5 & semantics": "HTML5 ও সেমান্টিক্স",
  "CSS3 · Flexbox & Grid": "CSS3 · ফ্লেক্সবক্স ও গ্রিড",
  "JavaScript (ES6+)": "JavaScript (ES6+)",
  "Responsive & cross-browser": "রেসপন্সিভ ও ক্রস-ব্রাউজার",
  "AI-assisted workflow": "এআই-সহায়ক ওয়ার্কফ্লো",
  "Figma → code handoff": "ফিগমা → কোড হ্যান্ডঅফ",
  "Daily tools": "প্রতিদিনের টুল",
  "Also comfortable with": "এগুলোও আয়ত্তে",
  "Chrome DevTools": "ক্রোম ডেভটুলস",
  "Prompt engineering": "প্রম্পট ইঞ্জিনিয়ারিং",
  "Responsive testing": "রেসপন্সিভ টেস্টিং",
  "Content management": "কনটেন্ট ম্যানেজমেন্ট",
  "Bengali content": "বাংলা কনটেন্ট",
  "Website updates": "ওয়েবসাইট আপডেট",
  "Deployment": "ডিপ্লয়মেন্ট",
  "Image optimisation": "ইমেজ অপ্টিমাইজেশন",
  "Accessibility basics": "অ্যাক্সেসিবিলিটি বেসিক",
  "Documentation": "ডকুমেন্টেশন",

  /* ---------------- developer · about ---------------- */
  "Self-taught, AI-fluent, detail-obsessed.": "স্বশিক্ষিত, এআই-সাবলীল, খুঁটিনাটিতে আচ্ছন্ন।",
  "Sylhet, BD": "সিলেট, বাংলাদেশ",
  "I started with static pages and grew into building full interfaces — the kind that hold together when the content is messy and the screen is small.":
    "শুরু করেছিলাম স্ট্যাটিক পেজ দিয়ে, এখন বানাই পুরো ইন্টারফেস — এমনভাবে যা কনটেন্ট এলোমেলো আর স্ক্রিন ছোট হলেও টিকে থাকে।",
  "I work in Bengali, English and Hindi, which matters more than it sounds: I can read a client's own copy, spot the line that breaks the layout, and fix it without a round trip. I'm available for remote and on-site projects, local or international.":
    "আমি বাংলা, ইংরেজি ও হিন্দিতে কাজ করি — যেটা শুনতে যত সহজ, তত নয়: ক্লায়েন্টের নিজের লেখা পড়ে বুঝতে পারি কোন লাইনটা লেআউট ভাঙছে, আর এক রাউন্ড যোগাযোগ ছাড়াই ঠিক করে দিতে পারি। রিমোট ও অন-সাইট, দেশি-বিদেশি প্রজেক্টের জন্য প্রস্তুত।",
  "2024": "২০২৪",
  "Completed": "সম্পন্ন",
  "Higher Secondary Certificate — Vocational": "উচ্চ মাধ্যমিক সার্টিফিকেট — ভোকেশনাল",
  "Secondary School Certificate — Vocational": "মাধ্যমিক সার্টিফিকেট — ভোকেশনাল",
  "Junior School Certificate": "জুনিয়র স্কুল সার্টিফিকেট",
  "Sylhet Vocational Technical School and College": "সিলেট ভোকেশনাল টেকনিক্যাল স্কুল অ্যান্ড কলেজ",
  "Mohammad Makon High School and College, Sylhet": "মোহাম্মদ মকন হাই স্কুল অ্যান্ড কলেজ, সিলেট",
  "Bengali": "বাংলা",
  "English": "ইংরেজি",
  "Hindi": "হিন্দি",
  "Native": "মাতৃভাষা",
  "Working": "কর্মক্ষেত্রে",
  "Conversational": "কথ্য",
  "Web developer CV": "ওয়েব ডেভেলপার সিভি",
  "Data entry CV": "ডেটা এন্ট্রি সিভি",

  /* ---------------- developer · cta / footer ---------------- */
  "Got a layout that keeps breaking on mobile?": "মোবাইলে বারবার ভেঙে যাওয়া কোনো লেআউট আছে?",
  "Send me the brief or the Figma link. I'll reply with a scope, a timeline and a fixed price — usually within a day.":
    "ব্রিফ বা ফিগমা লিংক পাঠান। আমি স্কোপ, টাইমলাইন আর নির্দিষ্ট দাম জানিয়ে উত্তর দেব — সাধারণত এক দিনের মধ্যেই।",
  "Data Entry Specialist & AI-Assisted Web Developer. Sylhet, Bangladesh — available worldwide.":
    "ডেটা এন্ট্রি স্পেশালিস্ট ও এআই-সহায়ক ওয়েব ডেভেলপার। সিলেট, বাংলাদেশ — বিশ্বজুড়ে কাজের জন্য প্রস্তুত।",

  /* ---------------- data · nav & hero ---------------- */
  "Skills": "দক্ষতা",
  "Samples": "নমুনা",
  "Services": "সেবা",
  "Process": "প্রসেস",
  "Web dev": "ওয়েব ডেভ",
  "Data operations · Sylhet, Bangladesh": "ডেটা অপারেশন · সিলেট, বাংলাদেশ",
  "Accuracy,": "নির্ভুলতা,",
  "at ": "গতির ",
  "speed.": "সঙ্গে।",
  "Professional Data Entry": "প্রফেশনাল ডেটা এন্ট্রি",
  "& Virtual Assistant": "ও ভার্চুয়াল অ্যাসিস্ট্যান্ট",
  "&": "ও",
  "Virtual Assistant": "ভার্চুয়াল অ্যাসিস্ট্যান্ট",
  "I'm Alamin — a data entry specialist and MS Office assistant in Sylhet, Bangladesh. I turn messy PDFs, scans and handwritten sheets into clean, structured Excel files, and handle Excel data entry, PDF to Excel conversion, web research and document formatting so nobody has to fix the file later.":
    "আমি আলামিন — সিলেট, বাংলাদেশের একজন ডেটা এন্ট্রি স্পেশালিস্ট ও এমএস অফিস অ্যাসিস্ট্যান্ট। এলোমেলো পিডিএফ, স্ক্যান আর হাতে লেখা শিটকে আমি পরিচ্ছন্ন, স্ট্রাকচার্ড এক্সেল ফাইলে রূপ দিই, আর এক্সেল ডেটা এন্ট্রি, পিডিএফ থেকে এক্সেল রূপান্তর, ওয়েব রিসার্চ ও ডকুমেন্ট ফরম্যাটিং সামলাই — যাতে পরে কাউকে ফাইল ঠিক করতে না হয়।",
  "See sample work": "নমুনা কাজ দেখুন",
  " grade": " গ্রেড",
  "MS Office certificate": "এমএস অফিস সার্টিফিকেট",
  " sheets": " শিট",
  "Work samples": "কাজের নমুনা",
  " langs": " ভাষা",
  "Bengali · English · Hindi": "বাংলা · ইংরেজি · হিন্দি",
  "Available for remote work": "রিমোট কাজের জন্য প্রস্তুত",
  "Grade": "গ্রেড",
  "Today's batch": "আজকের ব্যাচ",
  "Invoices": "ইনভয়েস",
  "Contacts": "কনট্যাক্ট",
  "Errors": "ভুল",

  /* ---------------- data · ticker & skills ---------------- */
  "99.8% accuracy target": "৯৯.৮% নির্ভুলতার লক্ষ্য",
  "MS Excel · Word · PowerPoint": "এমএস এক্সেল · ওয়ার্ড · পাওয়ারপয়েন্ট",
  "PDF conversion & merge": "পিডিএফ রূপান্তর ও মার্জ",
  "Bengali + English typing": "বাংলা + ইংরেজি টাইপিং",
  "Strict confidentiality": "কঠোর গোপনীয়তা",
  "Same-day turnaround": "একদিনেই ডেলিভারি",
  "Core competencies": "মূল দক্ষতা",
  "Four tools. ": "চারটি টুল। ",
  "Used properly.": "ঠিকভাবে ব্যবহার করা।",
  "Not \"familiar with\" — these are the applications I work in every day, at the level the certificate says I do.":
    "\u2018পরিচিত\u2019 নয় — এগুলো সেই অ্যাপ্লিকেশন যেগুলোতে আমি প্রতিদিন কাজ করি, সার্টিফিকেটে যে স্তরের কথা লেখা, ঠিক সেই স্তরেই।",
  "Microsoft Word": "মাইক্রোসফট ওয়ার্ড",
  "Microsoft Excel": "মাইক্রোসফট এক্সেল",
  "PowerPoint": "পাওয়ারপয়েন্ট",
  "PDF Tools": "পিডিএফ টুলস",
  "Professional typing": "পেশাদার টাইপিং",
  "Document formatting": "ডকুমেন্ট ফরম্যাটিং",
  "Report creation": "রিপোর্ট তৈরি",
  "Table of contents": "সূচিপত্র",
  "Data entry & cleanup": "ডেটা এন্ট্রি ও ক্লিনআপ",
  "Spreadsheet management": "স্প্রেডশিট ব্যবস্থাপনা",
  "Basic formulas": "বেসিক ফর্মুলা",
  "Sorting & filtering": "সর্টিং ও ফিল্টারিং",
  "Presentation design": "প্রেজেন্টেশন ডিজাইন",
  "Slide formatting": "স্লাইড ফরম্যাটিং",
  "Visual content creation": "ভিজ্যুয়াল কনটেন্ট তৈরি",
  "Consistent templates": "সামঞ্জস্যপূর্ণ টেমপ্লেট",
  "Conversion to Word/Excel": "ওয়ার্ড/এক্সেলে রূপান্তর",
  "Editing & annotation": "এডিটিং ও অ্যানোটেশন",
  "Merging documents": "ডকুমেন্ট মার্জ",
  "Splitting & reordering": "স্প্লিটিং ও পুনর্বিন্যাস",

  /* ---------------- data · clean sheet ---------------- */
  "In practice": "বাস্তবে",
  "What \"clean data\" looks like.": "\u2018পরিচ্ছন্ন ডেটা\u2019 দেখতে কেমন।",
  "Consistent column order, one format per field, no merged cells hiding duplicates. A sheet someone else can filter without asking you a question.":
    "সামঞ্জস্যপূর্ণ কলাম ক্রম, প্রতিটি ফিল্ডে একটাই ফরম্যাট, ডুপ্লিকেট লুকিয়ে রাখা মার্জড সেল নেই। এমন শিট যা অন্য কেউ আপনাকে প্রশ্ন না করেই ফিল্টার করতে পারে।",
  "One value, one cell": "এক ভ্যালু, এক সেল",
  "No \"Rahim / Dhaka / 2400\" crammed into a single field — every attribute gets its own column.":
    "\u2018রহিম / ঢাকা / ২৪০০\u2019 এক ফিল্ডে ঠেসে দেওয়া নয় — প্রতিটি অ্যাট্রিবিউটের আলাদা কলাম।",
  "Consistent formatting": "সামঞ্জস্যপূর্ণ ফরম্যাটিং",
  "Dates in one shape, numbers as numbers, phone numbers kept as text so the leading zero survives.":
    "তারিখ একই আকারে, সংখ্যা সংখ্যা হিসেবেই, ফোন নম্বর টেক্সট হিসেবে যাতে শুরুর শূন্যটা টিকে থাকে।",
  "Verification pass": "যাচাইয়ের ধাপ",
  "Every batch is re-read against the source before delivery — that's where accuracy actually comes from.":
    "ডেলিভারির আগে প্রতিটি ব্যাচ মূল সোর্সের সঙ্গে আবার মিলিয়ে পড়া হয় — আসল নির্ভুলতা আসে এখান থেকেই।",
  "Client": "ক্লায়েন্ট",
  "Type": "ধরন",
  "Qty": "পরিমাণ",
  "Status": "অবস্থা",
  "Rows processed: ": "প্রসেস করা সারি: ",
  "0 errors": "০ ভুল",
  "Verified": "যাচাইকৃত",
  "Retail": "খুচরা",
  "Wholesale": "পাইকারি",
  "Logistics": "লজিস্টিকস",
  "Services ": "সেবা ",

  /* ---------------- data · samples & services ---------------- */
  "Sample work": "নমুনা কাজ",
  "Sheets, documents ": "শিট, ডকুমেন্ট ",
  "& layouts.": "ও লেআউট।",
  "Twelve pieces showing spreadsheet work, document formatting and infographic layout. Tap to open full size.":
    "স্প্রেডশিট কাজ, ডকুমেন্ট ফরম্যাটিং আর ইনফোগ্রাফিক লেআউট দেখানো বারোটি কাজ। বড় করে দেখতে চাপ দিন।",
  "What I take on": "যা আমি হাতে নিই",
  "Four services, ": "চারটি সেবা, ",
  "clearly scoped.": "স্পষ্ট পরিধিসহ।",
  "Data entry & conversion": "ডেটা এন্ট্রি ও রূপান্তর",
  "Bulk entry from PDFs, scans, images and handwritten notes into structured sheets — with a verification pass before handover.":
    "পিডিএফ, স্ক্যান, ছবি ও হাতে লেখা নোট থেকে বাল্ক এন্ট্রি — স্ট্রাকচার্ড শিটে, হস্তান্তরের আগে যাচাইয়ের ধাপসহ।",
  "Copy-paste tasks": "কপি-পেস্ট কাজ",
  "Web research": "ওয়েব রিসার্চ",
  "PDF → Excel": "পিডিএফ → এক্সেল",
  "Double-checked": "দুইবার যাচাই",
  "Cleaning, de-duplicating and restructuring datasets so filters, sorts and formulas actually behave.":
    "ডেটাসেট পরিষ্কার, ডুপ্লিকেটমুক্ত ও পুনর্গঠন করা — যাতে ফিল্টার, সর্ট আর ফর্মুলা সত্যিই কাজ করে।",
  "Cleanup": "ক্লিনআপ",
  "Formulas": "ফর্মুলা",
  "Sort & filter": "সর্ট ও ফিল্টার",
  "Formatting": "ফরম্যাটিং",
  "Word reports with consistent styles, working table of contents, page numbering — and a print-ready PDF at the end.":
    "সামঞ্জস্যপূর্ণ স্টাইল, কার্যকর সূচিপত্র ও পেজ নম্বরসহ ওয়ার্ড রিপোর্ট — শেষে প্রিন্ট-রেডি পিডিএফ।",
  "Word": "ওয়ার্ড",
  "Styles": "স্টাইল",
  "PDF export": "পিডিএফ এক্সপোর্ট",
  "Virtual assistance": "ভার্চুয়াল অ্যাসিস্ট্যান্স",
  "Email management, scheduling, file and cloud storage organisation — the admin layer that keeps a small team moving.":
    "ইমেইল ব্যবস্থাপনা, শিডিউলিং, ফাইল ও ক্লাউড স্টোরেজ গোছানো — যে অ্যাডমিন স্তরটা ছোট টিমকে এগিয়ে রাখে।",
  "Email": "ইমেইল",
  "Scheduling": "শিডিউলিং",
  "Cloud files": "ক্লাউড ফাইল",
  "Basic troubleshooting": "বেসিক ট্রাবলশুটিং",

  /* ---------------- data · process & about ---------------- */
  "How a job runs": "কাজ কীভাবে এগোয়",
  "Receive, verify, ": "গ্রহণ, যাচাই, ",
  "deliver.": "ডেলিভারি।",
  "Receive & confirm": "গ্রহণ ও নিশ্চিতকরণ",
  "You send the source files and I confirm scope, format and deadline in writing.":
    "আপনি সোর্স ফাইল পাঠাবেন, আমি লিখিতভাবে পরিধি, ফরম্যাট ও সময়সীমা নিশ্চিত করব।",
  "Structure it": "কাঠামো ঠিক করা",
  "Column plan agreed up front so the output matches how you'll actually use it.":
    "কলামের পরিকল্পনা আগেই ঠিক হয়, যাতে আউটপুট আপনার আসল ব্যবহারের সঙ্গে মেলে।",
  "Enter & format": "এন্ট্রি ও ফরম্যাট",
  "Entry in batches with formatting applied as I go — not bolted on at the end.":
    "ব্যাচে ব্যাচে এন্ট্রি, সঙ্গে সঙ্গেই ফরম্যাটিং — শেষে জোড়া দিয়ে নয়।",
  "QA & hand over": "কিউএ ও হস্তান্তর",
  "Second read against the source, then delivery in your preferred format.":
    "সোর্সের সঙ্গে দ্বিতীয়বার পড়া, তারপর আপনার পছন্দের ফরম্যাটে ডেলিভারি।",
  "Trained properly, ": "প্রশিক্ষিত, ",
  "not self-declared.": "নিজেকে ঘোষণা করা নয়।",
  "I hold a Grade \"A\" Certificate in MS Office Application from a BTEB-affiliated academy — three months of formal training, not a weekend course.":
    "বিটিইবি-অনুমোদিত একাডেমি থেকে এমএস অফিস অ্যাপ্লিকেশনে আমি \u2018এ\u2019 গ্রেড সার্টিফিকেট পেয়েছি — তিন মাসের প্রাতিষ্ঠানিক প্রশিক্ষণ, কোনো উইকেন্ড কোর্স নয়।",
  "Since then I've kept working on real documents: invoices, contact lists, inventory sheets and formatted reports. I read Bengali, English and Hindi, so I can work directly from a client's own source material without a translation step. I treat every file as confidential and I'd rather ask one clarifying question than deliver a guess.":
    "এরপর থেকে বাস্তব ডকুমেন্ট নিয়েই কাজ করেছি: ইনভয়েস, কনট্যাক্ট লিস্ট, ইনভেন্টরি শিট আর ফরম্যাট করা রিপোর্ট। বাংলা, ইংরেজি ও হিন্দি পড়তে পারি, তাই অনুবাদের ধাপ ছাড়াই ক্লায়েন্টের মূল সোর্স থেকে কাজ করতে পারি। প্রতিটি ফাইল গোপনীয় হিসেবে দেখি, আর অনুমান করে ডেলিভারি দেওয়ার চেয়ে একটি প্রশ্ন করাই ভালো মনে করি।",
  "Certificate in MS Office Application": "এমএস অফিস অ্যাপ্লিকেশনে সার্টিফিকেট",
  "Youth Development Computer Academy · BTEB affiliated · Reg. No. 24179074 · Jan – Mar 2023":
    "ইউথ ডেভেলপমেন্ট কম্পিউটার একাডেমি · বিটিইবি অনুমোদিত · রেজি. নং ২৪১৭৯০৭৪ · জানু – মার্চ ২০২৩",
  "Grade A": "গ্রেড এ",
  "Native / professional": "মাতৃভাষা / পেশাদার",
  "Working proficiency": "কর্মক্ষেত্রে দক্ষ",

  /* ---------------- data · cta / footer ---------------- */
  "Have a pile of files that ": "ফাইলের স্তূপ আছে যা ",
  "needs to become a sheet?": "শিটে রূপ দিতে হবে?",
  "Send one sample page and I'll return a cleaned-up version — so you can judge the accuracy before hiring me for the full batch.":
    "একটি নমুনা পেজ পাঠান, আমি পরিষ্কার করা একটি ভার্সন ফেরত দেব — পুরো ব্যাচের জন্য নিয়োগ দেওয়ার আগেই নির্ভুলতা যাচাই করে নিতে পারবেন।",
  "Data Entry Specialist & MS Office Assistant. Sylhet, Bangladesh — available worldwide.":
    "ডেটা এন্ট্রি স্পেশালিস্ট ও এমএস অফিস অ্যাসিস্ট্যান্ট। সিলেট, বাংলাদেশ — বিশ্বজুড়ে কাজের জন্য প্রস্তুত।"
};

/* numeric / patterned strings */
const RULES = [
  [/^Sample (\d+)$/, "নমুনা $1"],
  [/^STEP (\d+)$/, "ধাপ $1"],
  [/^Web interface sample (\d+)$/, "ওয়েব ইন্টারফেস নমুনা $1"],
  [/^Web interface sample (\d+) — open larger$/, "ওয়েব ইন্টারফেস নমুনা $1 — বড় করে দেখুন"],
  [/^Data entry and spreadsheet sample (\d+)$/, "ডেটা এন্ট্রি ও স্প্রেডশিট নমুনা $1"],
  [/^Data sample (\d+) — open larger$/, "ডেটা নমুনা $1 — বড় করে দেখুন"],
  [/^(\d+) of 25 pieces shown\. Tap any tile to open it full size\.$/, "$1টি ২৫টির মধ্যে দেখানো হচ্ছে। যেকোনো টাইলে চাপ দিয়ে বড় করে দেখুন।"],
  [/^© (\d{4}) Alamin Ahmed Samad$/, "© $1 আলামিন আহমেদ সামাদ"]
];

(function () {
  "use strict";

  const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
  /* brand tokens keep their latin digits (HTML5, CSS3, ES6+) */
  const KEEP_LATIN = /(HTML5|CSS3|ES6|ES7|ES\d|XLSX|PDF)/i;
  const toBnDigits = (s) => s.replace(/\d/g, (d) => BN_DIGITS[+d]);

  /* dynamic nodes are owned by their scripts (they change after load, so
     caching them here would restore stale numbers on a language switch) */
  const SKIP_SEL = "script, style, code, pre, textarea, svg text, .ctl, [data-no-i18n], .soc__meta, [data-count], [data-count-out], [data-sheet-rows], [data-voice-now], [data-voice-total], [data-hire-status], .lb__cap";
  const ATTRS = ["placeholder", "title", "aria-label", "alt", "data-title", "data-label-play", "data-label-pause"];

  const cache = new WeakMap(); // textNode -> original string
  const attrCache = new WeakMap(); // element -> {attr: original}

  const norm = (s) =>
    s.replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/\u00a0/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  /* keys are normalised once so trailing/leading spaces in the source
     ("Four tools. ") still match the trimmed dictionary entry */
  const MAP = {};
  Object.keys(DICT).forEach((k) => { MAP[norm(k)] = DICT[k]; });

  function lookup(key) {
    if (Object.prototype.hasOwnProperty.call(MAP, key)) return MAP[key];
    for (let i = 0; i < RULES.length; i++) {
      const [re, rep] = RULES[i];
      if (re.test(key)) return key.replace(re, rep);
    }
    return null;
  }

  let lang = "en";

  function applyText(node) {
    if (!node.nodeValue || !node.nodeValue.trim()) return;
    const parent = node.parentElement;
    if (parent && parent.closest(SKIP_SEL)) return;

    if (!cache.has(node)) cache.set(node, node.nodeValue);
    const original = cache.get(node);

    if (lang === "en") {
      if (node.nodeValue !== original) node.nodeValue = original;
      return;
    }
    const raw = norm(original);
    if (!raw) return;
    const hit = lookup(raw);
    if (hit === null) return;
    const out = KEEP_LATIN.test(raw) ? hit : toBnDigits(hit);
    const lead = original.match(/^\s*/)[0];
    const trail = original.match(/\s*$/)[0];
    const next = lead + out + trail;
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function applyAttrs(el) {
    if (!el.attributes || !el.attributes.length) return;
    for (let i = 0; i < ATTRS.length; i++) {
      const a = ATTRS[i];
      const v = el.getAttribute(a);
      if (!v) continue;
      let store = attrCache.get(el);
      if (!store) { store = {}; attrCache.set(el, store); }
      if (!(a in store)) store[a] = v;
      const original = store[a];
      if (lang === "en") {
        if (v !== original) el.setAttribute(a, original);
        continue;
      }
      const hit = lookup(norm(original));
      if (hit === null) continue;
      const next = KEEP_LATIN.test(norm(original)) ? hit : toBnDigits(hit);
      if (v !== next) el.setAttribute(a, next);
    }
  }

  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { applyText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.closest && root.closest(SKIP_SEL)) return;

    applyAttrs(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode(n) {
        if (n.nodeType === 1 && n.matches(SKIP_SEL)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let n = walker.nextNode();
    while (n) {
      if (n.nodeType === 3) applyText(n);
      else applyAttrs(n);
      n = walker.nextNode();
    }
  }

  function setLang(next) {
    lang = next === "bn" ? "bn" : "en";
    walk(document.body);
    document.documentElement.lang = lang;
    // keep the tab title in sync
    const t = document.querySelector("title");
    if (t) {
      if (!t.dataset.en) t.dataset.en = t.textContent;
      const original = t.dataset.en;
      const hit = lang === "bn" ? lookup(norm(original)) : null;
      t.textContent = hit || original;
    }
    document.dispatchEvent(new CustomEvent("as:lang", { detail: { lang } }));
  }

  /* translate rows that scripts inject later (the live sheet) */
  let observer = null;
  function watchDynamic() {
    if (observer || !("MutationObserver" in window)) return;
    observer = new MutationObserver((records) => {
      if (lang !== "bn") return;
      records.forEach((r) => {
        r.addedNodes.forEach((n) => { if (n.nodeType === 1 || n.nodeType === 3) walk(n); });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  window.AS_FMT = (v) => (lang === "bn" ? toBnDigits(String(v)) : String(v));
  window.AS_I18N = { setLang, walk, watchDynamic, get lang() { return lang; } };

})();
