"use client";

import { useSearchParams } from "next/navigation";
import { ProjectDiscovery } from "@/components/discovery/ProjectDiscovery";
import { emptyDraft, type types } from "@/features/project-discovery/brief";

const serviceTypes: Record<string, typeof types[number]> = {
  "website-development": "Website", "web-application-development": "Web application",
  "ecommerce-development": "E-commerce", "ai-automation": "AI automation",
  "cloud-solutions": "Cloud solutions", "mobile-app-development": "Mobile application",
};

export function ContactBrief() {
  const service = useSearchParams().get("service");
  const type = service && Object.hasOwn(serviceTypes, service) ? serviceTypes[service] : emptyDraft.type;
  return <ProjectDiscovery key={type} initial={{ type }} />;
}
