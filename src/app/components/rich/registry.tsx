import type { ComponentType } from "react";
import PromoBanner from "./PromoBanner";

export type RichConfigItem = {
  type: keyof typeof RICH_COMPONENTS;
  afterRow: number; // insert after this row (1-based)
};

export const RICH_CONFIG: RichConfigItem[] = [{ type: "banner", afterRow: 2 }];

export const RICH_COMPONENTS: Record<string, ComponentType> = {
  banner: PromoBanner,
};
