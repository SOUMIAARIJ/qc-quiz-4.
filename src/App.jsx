import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import ParticleBackground from "./components/ParticleBackground.jsx";
import { Header, Footer } from "./components/HeaderFooter.jsx";
import { SplashScreen, MainMenu, AboutScreen } from "./components/StartScreens.jsx";
import { SetupScreen, TopicScreen } from "./components/SetupScreens.jsx";
import QuizScreen from "./components/QuizScreen.jsx";
import ResultScreen from "./components/ResultScreen.jsx";
import LeaderboardScreen from "./components/LeaderboardScreen.jsx";
import { useCountdown } from "./hooks/useCountdown.js";
import { MODES, prepareQuizQuestions, calculateXp } from "./lib/quizEngine.js";
import {
  loadLeaderboard,
  saveLeaderboard,
  recordScore,
  clearLeaderboardStorage,
} from "./lib/leaderboard.js";
import { sound } from "./lib/sound.js";

const FEEDBACK_MS = 1400;

function fireCelebration() {
  const end = Date.now() + 2400;
  const defaults = {
    startVelocity: 32,
    spread: 360,
    ticks: 60,
    zIndex: 200,
    disableForReducedMotion: true,
  };
  const rand = (min, max) => Math.random() * (max - min) + min;

  const id = window.setInterval(() => {
    const left = end - Date.now();
    if (left <= 0) {
      window.clearInterval(id);
      return;
    }
    const particleCount = Math.max(8, Math.floor(40 * (left / 2400)));
    confetti({ ...defaults, particleCount, origin: { x: rand(0.1, 0.3), y: Math.random() - 0.2 } });
    confetti({ ...defaults, particleCount, origin: { x: rand(0.7, 0.9), y: Math.random() - 0.2 } });
  }, 250);

  return () => window.clearInterval(id);
}

export default function App() {
  const [screen, setScreen] = useState("splash");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [mode, setMode] = useState("classic");
  const [topic, setTopic] = useState("Mix");
  const [sessionLength, setSessionLength] = useState(10);

  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [lastResult, setLastResult] = useState(null);
  const [muted, setMuted] = useState(() => sound.isMuted());

  // Lazy initializer: reads localStorage ONCE before any save effect runs.
  const [leaderboard, setLeaderboard] = useState(() => loadLeaderboard());

  const advanceTimeoutRef = useRef(null);
  const stopConfettiRef = useRef(null);
  const answeredRef = useRef(false);
  const correctRef = useRef(0);
  const answeredCountRef = useRef(0);
  const speedSumRef = useRef(0);
  const screenRef = useRef(screen);
  const previousQuestionIdsRef = useRef([]);

  useEffect(() => {
    screenRef.current = screen;
  }, [screen]);

  useEffect(() => {
    saveLeaderboard(leaderboard);
  }, [leaderboard]);

  const clearPending = useCallback(() => {
    if (advanceTimeoutRef.current) {
      window.clearTimeout(advanceTimeoutRef.current);
      advanceTimeoutRef.current = null;
    }
    if (stopConfettiRef.current) {
      stopConfettiRef.current();
      stopConfettiRef.current = null;
    }
  }, []);

  useEffect(() => clearPending, [clearPending]);

  // Splash auto-advance + keyboard skip
  useEffect(() => {
    if (screen !== "splash") return;
    const timer = window.setTimeout(() => setScreen("menu"), 3200);
    const onKey = () => setScreen("menu");
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [screen]);

  const durationSeconds = MODES[mode]?.seconds ?? 15;
  const currentQuestion = questions[qIndex];
  const quizActive = screen === "quiz" && selectedIndex === null && !!currentQuestion;

  const commitResult = useCallback(
    (completed) => {
      clearPending();
      const totalAnswered = answeredCountRef.current;
      const correct = correctRef.current;
      const avgSpeedRatio =
        correct > 0 ? speedSumRef.current / Math.max(1, totalAnswered) : 0;
      const xp = calculateXp(correct, Math.max(1, totalAnswered), mode, avgSpeedRatio);

      const result = {
        correct,
        total: totalAnswered,
        xp,
        completed,
        requestedLength: questions.length || sessionLength,
        mode,
        topic,
      };
      setLastResult(result);

      if (totalAnswered > 0) {
        const entry = {
          firstName: firstName.trim() || "Guest",
          lastName: lastName.trim() || "Player",
          xp,
          correct,
          total: totalAnswered,
          mode,
          topic,
          date: new Date().toLocaleDateString("en-GB"),
        };
        setLeaderboard((prev) => recordScore(prev, entry));
        sound.finish();
        if (completed && totalAnswered > 0 && correct / totalAnswered >= 0.8) {
          stopConfettiRef.current = fireCelebration();
        }
      }
      setScreen("result");
    },
    [clearPending, firstName, lastName, mode, topic, questions.length, sessionLength],
  );

  const handleExpire = useCallback(() => {
    if (screenRef.current !== "quiz" || answeredRef.current) return;
    answeredRef.current = true;
    answeredCountRef.current += 1;
    setSelectedIndex("TIMEOUT");
    sound.wrong();

    advanceTimeoutRef.current = window.setTimeout(() => {
      advanceTimeoutRef.current = null;
      if (qIndex >= questions.length - 1) {
        commitResult(true);
      } else {
        answeredRef.current = false;
        setSelectedIndex(null);
        setQIndex((i) => i + 1);
      }
    }, FEEDBACK_MS);
  }, [qIndex, questions.length, commitResult]);

  const { secondsLeft, ratio: timerRatio, deadlineRef } = useCountdown({
    active: quizActive,
    durationSeconds,
    resetKey: currentQuestion?.id ?? "idle",
    onExpire: handleExpire,
  });

  // Urgent tick sound at 3, 2, 1 seconds
  useEffect(() => {
    if (quizActive && secondsLeft > 0 && secondsLeft <= 3) sound.tick();
  }, [secondsLeft, quizActive]);

  const startQuiz = useCallback(
    (selectedTopic, length = sessionLength) => {
      clearPending();
      const prepared = prepareQuizQuestions(
        selectedTopic,
        length,
        previousQuestionIdsRef.current,
      );
      previousQuestionIdsRef.current = prepared.map((q) => q.id);
      setQuestions(prepared);
      setTopic(selectedTopic);
      setQIndex(0);
      setCorrectCount(0);
      correctRef.current = 0;
      answeredCountRef.current = 0;
      speedSumRef.current = 0;
      answeredRef.current = false;
      setSelectedIndex(null);
      setLastResult(null);
      sound.click();
      setScreen("quiz");
    },
    [clearPending, sessionLength],
  );

  const handleAnswer = useCallback(
    (optionIndex) => {
      if (screenRef.current !== "quiz" || answeredRef.current || !currentQuestion) return;
      answeredRef.current = true;

      const isCorrect = optionIndex === currentQuestion.correctIndex;
      const nextCorrect = correctRef.current + (isCorrect ? 1 : 0);
      correctRef.current = nextCorrect;
      answeredCountRef.current += 1;

      if (isCorrect) {
        const leftMs = Math.max(0, deadlineRef.current - Date.now());
        speedSumRef.current += Math.min(1, leftMs / (durationSeconds * 1000));
      }

      setCorrectCount(nextCorrect);
      setSelectedIndex(optionIndex);
      if (isCorrect) sound.correct();
      else sound.wrong();

      advanceTimeoutRef.current = window.setTimeout(() => {
        advanceTimeoutRef.current = null;
        if (qIndex >= questions.length - 1) {
          commitResult(true);
        } else {
          answeredRef.current = false;
          setSelectedIndex(null);
          setQIndex((i) => i + 1);
        }
      }, FEEDBACK_MS);
    },
    [currentQuestion, deadlineRef, durationSeconds, qIndex, questions.length, commitResult],
  );

  const handleExitQuiz = useCallback(() => {
    clearPending();
    answeredRef.current = false;
    if (answeredCountRef.current > 0) {
      commitResult(false);
    } else {
      setScreen("menu");
    }
  }, [clearPending, commitResult]);

  const goMainMenu = useCallback(() => {
    clearPending();
    answeredRef.current = false;
    setScreen("menu");
  }, [clearPending]);

  const liveXp = useMemo(() => {
    if (screen === "result" && lastResult) return lastResult.xp;
    if (screen !== "quiz") return 0;
    const totalAnswered = Math.max(1, answeredCountRef.current);
    const avgSpeed = correctCount > 0 ? speedSumRef.current / totalAnswered : 0;
    return calculateXp(correctCount, totalAnswered, mode, avgSpeed);
  }, [screen, correctCount, selectedIndex, lastResult, mode]);

  const navClick = (fn) => () => {
    sound.unlock();
    sound.click();
    fn();
  };

  return (
    <div className="relative min-h-screen min-h-[100dvh] w-full font-sans overflow-x-hidden flex flex-col">
      <div className="quantum-grid" aria-hidden="true" />
      <ParticleBackground />

      <Header
        screen={screen}
        currentIndex={qIndex}
        totalQuestions={questions.length}
        liveXp={liveXp}
        muted={muted}
        onToggleMute={() => setMuted(sound.toggleMute())}
      />

      <main className="flex-1 relative z-10 w-full flex items-center justify-center px-3 sm:px-6 md:px-[60px] py-4 md:py-6">
        <div className="w-full max-w-6xl mx-auto flex items-center justify-center">
          <AnimatePresence mode="wait">
            {screen === "splash" && (
              <SplashScreen key="splash" onSkip={() => setScreen("menu")} />
            )}

            {screen === "menu" && (
              <MainMenu
                key="menu"
                onStart={navClick(() => setScreen("setup"))}
                onLeaderboard={navClick(() => setScreen("leaderboard"))}
                onAbout={navClick(() => setScreen("about"))}
              />
            )}

            {screen === "setup" && (
              <SetupScreen
                key="setup"
                firstName={firstName}
                lastName={lastName}
                mode={mode}
                onFirstNameChange={setFirstName}
                onLastNameChange={setLastName}
                onModeChange={setMode}
                onNext={() => setScreen("topics")}
                onBack={navClick(() => setScreen("menu"))}
              />
            )}

            {screen === "topics" && (
              <TopicScreen
                key="topics"
                sessionLength={sessionLength}
                onLengthChange={setSessionLength}
                onSelectTopic={(t) => startQuiz(t)}
                onBack={navClick(() => setScreen("setup"))}
              />
            )}

            {screen === "quiz" && currentQuestion && (
              <QuizScreen
                key="quiz"
                question={currentQuestion}
                questionIndex={qIndex}
                totalQuestions={questions.length}
                topic={topic}
                mode={mode}
                correctSoFar={correctCount}
                selectedIndex={selectedIndex}
                onAnswer={handleAnswer}
                onExit={handleExitQuiz}
                secondsLeft={secondsLeft}
                timerRatio={timerRatio}
              />
            )}

            {screen === "result" && lastResult && (
              <ResultScreen
                key="result"
                result={lastResult}
                playerName={`${firstName.trim()} ${lastName.trim()}`.trim() || "Guest"}
                onPlayAgain={() => startQuiz(topic, lastResult.requestedLength)}
                onChangeTopic={navClick(() => setScreen("topics"))}
                onMainMenu={navClick(goMainMenu)}
              />
            )}

            {screen === "leaderboard" && (
              <LeaderboardScreen
                key="leaderboard"
                entries={leaderboard}
                onBack={navClick(() => setScreen("menu"))}
                onClear={() => {
                  clearLeaderboardStorage();
                  setLeaderboard([]);
                }}
              />
            )}

            {screen === "about" && (
              <AboutScreen key="about" onBack={navClick(() => setScreen("menu"))} />
            )}
          </AnimatePresence>
        </div>
      </main>

      <Footer />
    </div>
  );
}
