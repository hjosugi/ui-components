import { actionDemos } from "./actions";
import { displayDemos } from "./display";
import { feedbackDemos } from "./feedback";
import { formDemos } from "./forms";
import { layoutDemos } from "./layout";
import { navigationDemos } from "./navigation";
import type { Demo } from "./types";

export const demos: Demo[] = [
  ...actionDemos,
  ...formDemos,
  ...displayDemos,
  ...feedbackDemos,
  ...navigationDemos,
  ...layoutDemos,
];

export { groupLabels, groupOrder } from "./types";
export type { Demo, DemoGroup } from "./types";
