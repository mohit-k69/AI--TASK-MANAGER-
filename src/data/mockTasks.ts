import { enrichTasks } from "../lib/scoring";
import { Task } from "../types";

const baseTasks: Task[] = [
  {
    id: "1",
    title: "Prepare quarterly review deck",
    category: "Work",
    priority: "high",
    status: "today",
    deadline: "2026-04-22T15:00:00",
    effort: 60,
    description: "Outline the story, then finish the first draft before tomorrow afternoon.",
    deferredCount: 1,
    createdAt: "2026-04-20T08:30:00"
  },
  {
    id: "2",
    title: "Book dentist appointment",
    category: "Health",
    priority: "medium",
    status: "backlog",
    deadline: "2026-04-24T10:00:00",
    effort: 15,
    deferredCount: 0,
    createdAt: "2026-04-18T11:00:00"
  },
  {
    id: "3",
    title: "Reply to landlord about the repair visit",
    category: "Home",
    priority: "high",
    status: "today",
    deadline: "2026-04-21T20:00:00",
    effort: 5,
    deferredCount: 2,
    createdAt: "2026-04-19T18:30:00"
  },
  {
    id: "4",
    title: "Plan Saturday workout with Sam",
    category: "Relationships",
    priority: "low",
    status: "planned",
    deadline: "2026-04-25T09:00:00",
    effort: 15,
    deferredCount: 0,
    createdAt: "2026-04-20T19:00:00"
  },
  {
    id: "5",
    title: "Finish tax document checklist",
    category: "Finance",
    priority: "high",
    status: "focus",
    deadline: "2026-04-23T18:00:00",
    effort: 30,
    deferredCount: 1,
    createdAt: "2026-04-17T14:00:00"
  },
  {
    id: "6",
    title: "Research personal website refresh ideas",
    category: "Growth",
    priority: "low",
    status: "someday",
    effort: 60,
    deferredCount: 4,
    createdAt: "2026-04-15T10:15:00"
  }
];

export const mockTasks = enrichTasks(baseTasks);

export const defaultCategories = [
  "General",
  "Work",
  "Health",
  "Home",
  "Relationships",
  "Finance",
  "Growth"
];

