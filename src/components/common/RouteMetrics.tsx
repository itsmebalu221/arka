"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { recordLanding, trackLeadEvent } from "@/lib/analytics";

export function RouteMetrics({ paths }: { paths: string[] }) {
  const path = usePathname();
  const last = useRef("");
  useEffect(() => {
    if (path === last.current) return;
    last.current = path;
    recordLanding(path, paths);
    if (!paths.includes(path)) return;
    if (path === "/pricing") trackLeadEvent({ event: "arka_pricing_view" });
    if (path.startsWith("/services/")) trackLeadEvent({ event: "arka_service_view" });
    if (path.startsWith("/work/")) trackLeadEvent({ event: "arka_case_view" });
  }, [path, paths]);
  return null;
}
