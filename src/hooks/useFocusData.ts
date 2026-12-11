import { useCallback, useRef, useState } from "react";
import { useFocusEffect } from "expo-router";

// Pretend network time on the FIRST load of a page, so the spinner can be seen.
// The data is in memory today; set this to 0 when it comes from a real server (e.g. Supabase).
export const FAKE_DELAY_MS = 700;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Loads a page's data every time the page is shown.
// - `data` is undefined until the first load is done → show <Loading /> (a spinner) meanwhile.
// - `error` is set if loading failed (e.g. no network) → <Loading /> shows a message and "Try again".
// - Later loads (coming back to the page, reload()) keep the old data on screen, so no spinner flash.
// `load` must be wrapped in useCallback, e.g. useFocusData(useCallback(() => getLoansForUser(id), [id])).
// It may return the data directly or a Promise (for a real server later).
export function useFocusData<T>(load: () => T | Promise<T>) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<unknown>();
  const loadedOnce = useRef(false);

  // Loads once and stores the result or the error. isActive: false = the page was left, ignore the answer.
  const run = useCallback(
    async (isActive: () => boolean = () => true) => {
      try {
        const result = await load();
        loadedOnce.current = true;
        if (isActive()) {
          setData(result);
          setError(undefined);
        }
      } catch (e) {
        if (isActive()) setError(e);
      }
    },
    [load]
  );

  useFocusEffect(
    useCallback(() => {
      let active = true; // false when the page is left before loading finished
      (async () => {
        if (!loadedOnce.current && FAKE_DELAY_MS > 0) await wait(FAKE_DELAY_MS);
        await run(() => active);
      })();
      return () => {
        active = false;
      };
    }, [run])
  );

  // Re-read right away, e.g. after approving a request or tapping "Try again". No spinner.
  const reload = useCallback(() => run(), [run]);

  return { data, error, reload };
}
