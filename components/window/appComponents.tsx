"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { AppId } from "@/lib/apps";

function Loading() {
  return <p className="p-6 font-mono text-sm text-ink-muted">loading…</p>;
}

/** Each app's contents are code-split and only loaded when its window opens. */
export const APP_COMPONENTS: Record<AppId, ComponentType> = {
  welcome: dynamic(() => import("@/components/apps/Welcome"), { loading: Loading }),
  projects: dynamic(() => import("@/components/apps/Projects"), { loading: Loading }),
  education: dynamic(() => import("@/components/apps/Education"), { loading: Loading }),
  leetcode: dynamic(() => import("@/components/apps/LeetCode"), { loading: Loading }),
  skills: dynamic(() => import("@/components/apps/Skills"), { loading: Loading }),
  about: dynamic(() => import("@/components/apps/About"), { loading: Loading }),
  resume: dynamic(() => import("@/components/apps/Resume"), { loading: Loading }),
  contact: dynamic(() => import("@/components/apps/Contact"), { loading: Loading }),
  play: dynamic(() => import("@/components/apps/PlayQuiz"), { loading: Loading }),
  terminal: dynamic(() => import("@/components/apps/Terminal"), { loading: Loading }),
  recruiter: dynamic(() => import("@/components/apps/Recruiter"), { loading: Loading }),
  "readme-ugao": dynamic(
    () => import("@/components/apps/ProjectReadme").then((m) => m.UgaoReadme),
    { loading: Loading },
  ),
  "readme-smart_desk": dynamic(
    () => import("@/components/apps/ProjectReadme").then((m) => m.SmartDeskReadme),
    { loading: Loading },
  ),
  "readme-career_consultant": dynamic(
    () => import("@/components/apps/ProjectReadme").then((m) => m.CareerConsultantReadme),
    { loading: Loading },
  ),
  "case-ugao": dynamic(() => import("@/components/apps/CaseStudy").then((m) => m.UgaoCaseStudy), {
    loading: Loading,
  }),
  "case-smart_desk": dynamic(
    () => import("@/components/apps/CaseStudy").then((m) => m.SmartDeskCaseStudy),
    { loading: Loading },
  ),
  "case-career_consultant": dynamic(
    () => import("@/components/apps/CaseStudy").then((m) => m.CareerConsultantCaseStudy),
    { loading: Loading },
  ),
};
