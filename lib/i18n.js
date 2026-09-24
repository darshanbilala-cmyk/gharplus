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
    google: "Continue with Google",
    opening: "Opening Google…",
    phoneSoon: "Login with mobile number is coming soon.",
    loginError: "Google sign-in did not finish. Please try again.",
    privacy: "We only use your name and email to sign you in. We never sell your data.",
    fallback: "This language is coming soon. Showing English for now.",
    demo: "See a demo",
    demoHint: "No login needed. Sample data only.",
  },
  hi: {
    title: ["आपकी सोसाइटी,", "एक आसान ऐप।"],
    intro: "गेट, मेंटेनेंस, शिकायतें और नोटिस। मालिक, किरायेदार, गार्ड और कमेटी — सबके लिए।",
    language: "भाषा",
    google: "Google से जारी रखें",
    opening: "Google खुल रहा है…",
    phoneSoon: "मोबाइल नंबर से लॉगिन जल्द आ रहा है।",
    loginError: "Google से लॉगिन पूरा नहीं हुआ। कृपया फिर से कोशिश करें।",
    privacy: "हम आपका नाम और ईमेल सिर्फ़ लॉगिन के लिए इस्तेमाल करते हैं। हम आपका डेटा कभी नहीं बेचते।",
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
