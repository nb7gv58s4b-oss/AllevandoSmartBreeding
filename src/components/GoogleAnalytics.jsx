import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";

export function GoogleAnalytics() {
  const locationHref = useRouterState({
    select: (state) => state.location.href,
  });
  const lastTrackedLocation = useRef(null);

  useEffect(() => {
    if (lastTrackedLocation.current === locationHref) return;
    lastTrackedLocation.current = locationHref;

    if (typeof window.gtag !== "function") return;

    window.gtag("event", "page_view", {
      page_path: locationHref,
      page_location: window.location.origin + locationHref,
      page_title: document.title,
    });
  }, [locationHref]);

  return null;
}
