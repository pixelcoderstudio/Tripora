import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";

export function useFilters() {
  const [urlParams, setUrlParams] = useSearchParams();
  const [params, setParams] = useState(() => new URLSearchParams(urlParams));
  const latest = useRef(params);

  useEffect(() => {
    const query = urlParams.toString();
    // Ignore an older router transition when a newer control change is pending.
    if (query !== new URLSearchParams(window.location.search).toString()) return;
    if (query !== latest.current.toString()) {
      latest.current = new URLSearchParams(query);
      setParams(latest.current);
    }
  }, [urlParams]);

  const commit = (next: URLSearchParams) => {
    // Controls update immediately; URL navigation can safely follow in a transition.
    latest.current = next;
    setParams(next);
    setUrlParams(next, { replace: true });
  };

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(latest.current);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== "page") next.delete("page");
    commit(next);
  };

  const reset = () => {
    const next = new URLSearchParams();
    for (const key of ["date", "adults", "children"]) {
      const value = latest.current.get(key);
      if (value) next.set(key, value);
    }
    commit(next);
  };

  const requestedPage = Math.max(1, Number.parseInt(params.get("page") ?? "1", 10) || 1);
  return { params, update, reset, requestedPage };
}
