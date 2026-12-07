import type { ComponentType } from "react";
import type { SingleLook } from "../../look/LookContext";
import { ArticlePlayful } from "./article/ArticlePlayful";
import { ArticleSoft } from "./article/ArticleSoft";
import { ArticleSwiss } from "./article/ArticleSwiss";
import { DashboardPlayful } from "./dashboard/DashboardPlayful";
import { DashboardSoft } from "./dashboard/DashboardSoft";
import { DashboardSwiss } from "./dashboard/DashboardSwiss";
import { OverviewPlayful } from "./overview/OverviewPlayful";
import { OverviewSoft } from "./overview/OverviewSoft";
import { OverviewSwiss } from "./overview/OverviewSwiss";

export type ScreenDef = {
  /** Accessible name of the screen's region. */
  name: string;
  /** One view per look: a missing look fails typecheck. */
  views: Record<SingleLook, ComponentType>;
};

/** The three screens, always shown in this order. */
export const SCREENS: readonly ScreenDef[] = [
  { name: "Overview", views: { playful: OverviewPlayful, swiss: OverviewSwiss, soft: OverviewSoft } },
  { name: "Article", views: { playful: ArticlePlayful, swiss: ArticleSwiss, soft: ArticleSoft } },
  { name: "Dashboard", views: { playful: DashboardPlayful, swiss: DashboardSwiss, soft: DashboardSoft } },
];
