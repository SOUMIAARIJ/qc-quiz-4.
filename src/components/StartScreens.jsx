import { motion } from "framer-motion";
import {
  Atom,
  FlaskConical,
  Target,
  Play,
  Trophy,
  Info,
  Code2,
  Lightbulb,
  Users,
  MapPin,
  ArrowLeft,
  Instagram,
} from "lucide-react";

export function SplashScreen({ onSkip }) {
  return (
    <motion.button
      type="button"
      onClick={onSkip}
      aria-label="Skip intro"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
      className="flex flex-col items-center text-center gap-8 md:gap-10 cursor-pointer bg-transparent border-0 p-4"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, type: "spring" }}
        className="relative"
      >
        <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" aria-hidden="true" />
        <div className="relative w-32 h-32 md:w-40 md:h-40 bg-white/5 backdrop-blur-md rounded-full border border-white/10 flex items-center justify-center">
          <Atom className="w-16 h-16 md:w-20 md:h-20 text-primary" />
        </div>
      </motion.div>
      <div className="space-y-4">
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-sm md:text-base text-accent font-semibold"
        >
          Club media&communication Presents
          <span lang="ar" dir="rtl" className="block mt-2 tracking-normal text-xs md:text-base">
             يقدم نادي الاعلام والاتصال 
          </span>
        </motion.p>
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="font-display text-[44px] sm:text-[64px] md:text-[80px] font-bold leading-[0.98] tracking-tight uppercase"
        >
          media&communication
          <span className="text-primary"> </span>
        </motion.h2>
      </div>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ delay: 0.7, duration: 1.2 }}
        className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
      />
      <span className="text-xs text-white/60">
        Tap anywhere to continue
      </span>
    </motion.button>
  );
}

export function MainMenu({ onStart, onLeaderboard, onAbout }) {
  return (
    <motion.div
      key="menu"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-2xl"
    >
      <div className="glass-panel p-6 sm:p-10 md:p-14 space-y-8 md:space-y-10 text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full -mt-32 blur-3xl pointer-events-none" />
        <div className="space-y-4 md:space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 text-accent text-xs md:text-sm font-semibold">
            <FlaskConical className="w-4 h-4" aria-hidden="true" />
            Exhibition Special Edition
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight uppercase leading-tight">
            Scientific Showpiece
            <span lang="ar" dir="rtl" className="block text-primary mt-2">
              العرض العلمي
            </span>
          </h2>
          <p className="text-accent/90 max-w-lg mx-auto text-sm md:text-lg font-medium">
            Innovating through logic & curiosity. Test your knowledge in Media&communication Realm.
          </p>
        </div>

        <div className="grid gap-4 max-w-md mx-auto relative z-10">
          <button
            type="button"
            onClick={onStart}
            className="btn-Media&communication btn-Media&communication-primary text-lg md:text-2xl py-4 md:py-6 group"
          >
            <Play className="w-5 h-5 md:w-6 md:h-6 fill-current" aria-hidden="true" />
            <span>
              Start Challenge <span className="text-white/70 text-base">| ابدأ التحدي</span>
            </span>
          </button>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onLeaderboard}
              className="btn-Media&communication text-xs md:text-base py-3 md:py-4 bg-white/5"
            >
              <Trophy className="w-4 h-4 md:w-5 md:h-5 text-yellow-500 shrink-0" />
              Leaderboard
            </button>
            <button
              type="button"
              onClick={onAbout}
              className="btn-Media&communication text-xs md:text-base py-3 md:py-4 bg-white/5"
            >
              <Info className="w-4 h-4 md:w-5 md:h-5 text-blue-400 shrink-0" />
              About Club
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function AboutScreen({ onBack }) {
  return (
    <motion.div
      key="about"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="w-full max-w-3xl"
    >
      <div className="glass-panel p-6 md:p-12 space-y-6 md:space-y-8 max-h-[82vh] overflow-y-auto custom-scrollbar">
        <div className="flex items-center gap-4 md:gap-6 border-b border-white/10 pb-6">
          <img
            src="/club-logo.webp"
            alt="media&communication Club logo"
            className="h-14 md:h-16 w-auto rounded-xl border border-primary/25 shrink-0"
          />
          <div>
            <h2 className="font-display text-2xl md:text-4xl font-black uppercase tracking-tight">
              media&communication Club
            </h2>
            <p className="text-accent text-xs md:text-sm font-semibold mt-1">
              C.S Club • El Bayadh <span lang="ar">| نادي الاعلام والاتصال</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          <div className="space-y-6">
            <div className="space-y-2 text-left">
              <h3 className="stat-label flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" aria-hidden="true" /> Our Mission | مهمتنا
              </h3>
              <p className="text-white/85 leading-relaxed text-sm md:text-base">
                Empowering the next generation of tech minds through logic, and curiosity.
              </p>
              <p lang="ar" dir="rtl" className="text-white/70 leading-relaxed text-sm text-right">
                تمكين الجيل القادم من العقول التقنية من خلال المنطق والكود والفضول. نحن نسد الفجوة بين النظرية والابتكار.
              </p>
            </div>
            <div className="space-y-2 text-left">
              <h3 className="stat-label flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" aria-hidden="true" /> Location | الموقع
              </h3>
              <p className="text-white/85 text-sm md:text-base">
                University Center El Bayadh, Algeria
              </p>
              <p lang="ar" dir="rtl" className="text-white/70 text-sm text-right">
                المركز الجامعي البيض، الجزائر
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { icon: Code2, text: "Innovating through logic | الابتكار بالمنطق" },
              { icon: Lightbulb, text: "Fostering curiosity | تعزيز الفضول" },
              { icon: Users, text: "Community driven | روح الفريق" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="py-3 flex items-center gap-3 border-b border-white/10 last:border-b-0"
              >
                <Icon className="w-5 h-5 text-primary shrink-0" />
                <span className="font-bold text-xs md:text-sm">{text}</span>
              </div>
            ))}
            <a
              href="https://www.instagram.com/clubmedia_and_communication32?dmpr=NndqMTgwZGU0cGN6"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl bg-primary/15 border border-primary/40 p-4 flex items-center gap-3 hover:bg-primary/25 transition-colors"
            >
              <Instagram className="w-5 h-5 text-pink-400 shrink-0" />
              <span className="font-bold text-sm" dir="ltr">@clubmedia_and_communication32</span>
            </a>
          </div>
        </div>

        <button type="button" onClick={onBack} className="btn-Media&communication w-full py-4">
          <ArrowLeft className="w-4 h-4" /> Back to Menu | العودة للقائمة
        </button>
      </div>
    </motion.div>
  );
}
