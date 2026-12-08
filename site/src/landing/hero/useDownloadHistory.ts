import { useEffect, useState } from "react";
import { loadDownloadHistory, type DownloadHistory } from "./npmDownloads";

const TIMEOUT_MS = 10_000;

/** The npm download history, asked for after mount; `undefined` while loading. */
export function useDownloadHistory(): DownloadHistory | undefined {
  const [history, setHistory] = useState<DownloadHistory>();

  useEffect(() => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let mounted = true;
    void loadDownloadHistory({
      fetch: (url, init) => fetch(url, init),
      today: new Date(),
      signal: controller.signal,
      storage: () => window.localStorage,
    }).then((result) => {
      clearTimeout(timeout);
      if (mounted) setHistory(result);
    });
    return () => {
      mounted = false;
      clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return history;
}
