// Login screen text. Hindi is written; other languages fall back to English for now.
export const LANGUAGES = [
  { id: "en", label: "English" },
  { id: "hi", label: "हिंदी" },
  { id: "mr", label: "मराठी" },
  { id: "kn", label: "ಕನ್ನಡ" },
  { id: "ta", label: "தமிழ்" },
  { id: "te", label: "తెలుగు" },
];

const TEXT = {
  en: {
    title: ["Your society,", "one simple app."],
    intro: "Gate, dues, complaints and notices. For owners, tenants, guards and the committee.",
    language: "Language",
    mobile: "Mobile number",
    send: "Send OTP",
    sending: "Checking…",
    invalid: "Enter a 10-digit mobile number.",
    soon: "Login by OTP is switched on in the next step of the build. Your number was not sent anywhere.",
    privacy: "Your number is only used to verify you. We never sell your data.",
    fallback: "This language is coming soon. Showing English for now.",
    demo: "See a demo",
    demoHint: "No login needed. Sample data only.",
  },
  hi: {
    title: ["आपकी सोसाइटी,", "एक आसान ऐप।"],
    intro: "गेट, मेंटेनेंस, शिकायतें और नोटिस। मालिक, किरायेदार, गार्ड और कमेटी — सबके लिए।",
    language: "भाषा",
    mobile: "मोबाइल नंबर",
    send: "OTP भेजें",
    sending: "जाँच हो रही है…",
    invalid: "10 अंकों का मोबाइल नंबर डालें।",
    soon: "OTP से लॉगिन अगले चरण में चालू होगा। आपका नंबर कहीं नहीं भेजा गया।",
    privacy: "आपका नंबर सिर्फ़ आपकी पहचान के लिए है। हम आपका डेटा कभी नहीं बेचते।",
    fallback: "",
    demo: "डेमो देखें",
    demoHint: "लॉगिन की ज़रूरत नहीं। सिर्फ़ नमूना डेटा।",
  },
};

export function t(lang) {
  const base = TEXT[lang] || TEXT.en;
  const fallback = TEXT[lang] ? "" : TEXT.en.fallback;
  return { ...base, fallback };
}
