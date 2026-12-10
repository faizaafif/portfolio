"use client";

import { useEffect, useRef, useState } from "react";
import { quiz } from "@/lib/content";
import { Button } from "@/components/ui/Button";

type Feedback = { chosen: number; right: boolean } | null;

export default function PlayQuiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const timer = useRef<number | undefined>(undefined);
  const total = quiz.questions.length;
  const done = index >= total;
  const q = quiz.questions[index];

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function answer(i: number) {
    if (feedback || !q) return;
    const right = i === q.answer;
    setFeedback({ chosen: i, right });
    if (right) setScore((s) => s + 1);
    timer.current = window.setTimeout(() => {
      setFeedback(null);
      setIndex((n) => n + 1);
    }, 1100);
  }

  function reset() {
    setIndex(0);
    setScore(0);
    setFeedback(null);
  }

  return (
    <div className="p-5 sm:p-6">
      <div className="flex items-center justify-between font-mono text-sm font-bold text-ink">
        <span>{quiz.title}</span>
        <span aria-live="polite">
          score {score}/{total}
        </span>
      </div>

      {done ? (
        <div className="mt-6 space-y-5 text-center">
          <p className="font-pixel text-3xl font-bold text-ink">
            {score}/{total}
          </p>
          <p className="text-base text-ink-soft">
            {score === total ? quiz.perfect : quiz.partial(score, total)}
          </p>
          <Button onClick={reset}>Play again</Button>
        </div>
      ) : (
        q && (
          <div className="mt-5">
            <p className="font-mono text-xs text-ink-muted">
              question {index + 1} of {total}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-ink">{q.q}</h2>
            <ul className="mt-4 grid gap-3">
              {q.options.map((opt, i) => {
                const isChosen = feedback?.chosen === i;
                const isAnswer = feedback && i === q.answer;
                const tone = isAnswer
                  ? "bg-[#DDF3D3]"
                  : isChosen
                    ? "bg-[#F8D9D2]"
                    : "bg-paper hover:bg-purple-soft";
                return (
                  <li key={opt}>
                    <button
                      type="button"
                      onClick={() => answer(i)}
                      disabled={feedback !== null}
                      className={`flex min-h-[48px] w-full items-center justify-between rounded-lg border-2 border-ink px-4 font-mono text-base font-bold text-ink shadow-hard disabled:cursor-default ${tone}`}
                    >
                      {opt}
                      {isAnswer && <span className="text-sm">correct</span>}
                      {isChosen && !feedback?.right && <span className="text-sm">wrong</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-3 h-5 font-mono text-sm text-ink" aria-live="assertive">
              {feedback
                ? feedback.right
                  ? "Right!"
                  : `Not quite: it's ${q.options[q.answer]}.`
                : ""}
            </p>
          </div>
        )
      )}
    </div>
  );
}
