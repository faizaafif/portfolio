"use client";

import { AnimatePresence } from "framer-motion";
import { selectFocusedId, useDesktop } from "@/lib/windowStore";
import { Window } from "./Window";
import { APP_COMPONENTS } from "./appComponents";

export function WindowLayer() {
  const windows = useDesktop((s) => s.windows);
  const focusedId = useDesktop(selectFocusedId);

  return (
    <div className="pointer-events-none absolute inset-0 [&>*]:pointer-events-auto">
      <AnimatePresence>
        {windows.map((w) => {
          const App = APP_COMPONENTS[w.id];
          return (
            <Window key={w.id} win={w} focused={w.id === focusedId}>
              <App />
            </Window>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
