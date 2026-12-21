import type { Lang } from "../i18n";
import eventsData from "../content/events.json";

export type EventType = "retreat" | "conference" | "workshop" | "training";

type Localized = Record<Lang, string>;

export interface EventItem {
  type: EventType;
  title: Localized;
  place?: Localized;
  description?: Localized;
  startDate?: string;
  endDate?: string;
  url?: string;
}

export const events = eventsData as EventItem[];
