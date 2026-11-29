import type { ComponentType } from "react";

export type DemoGroup = "actions" | "forms" | "display" | "feedback" | "navigation" | "layout";

export interface Demo {
  id: string;
  title: string;
  description: string;
  group: DemoGroup;
  Component: ComponentType;
  code: string;
  html: string;
}

export const groupLabels: Record<DemoGroup, string> = {
  actions: "アクション",
  forms: "フォーム",
  display: "表示",
  feedback: "フィードバック",
  navigation: "ナビゲーション",
  layout: "レイアウト",
};

export const groupOrder: DemoGroup[] = ["actions", "forms", "display", "feedback", "navigation", "layout"];
