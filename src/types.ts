export type TaskPriority = "low" | "medium" | "high";
export type TaskStatus =
  | "backlog"
  | "today"
  | "focus"
  | "planned"
  | "someday"
  | "completed";
export type TaskEffort = 5 | 15 | 30 | 60;

export type Task = {
  id: string;
  title: string;
  description?: string;
  category: string;
  priority: TaskPriority;
  status: TaskStatus;
  deadline?: string;
  effort?: TaskEffort;
  energy?: "low" | "medium" | "high";
  aiScore?: number;
  aiReason?: string;
  deferredCount: number;
  createdAt: string;
};

export type TabKey = "Today" | "Backlog" | "Focus" | "Plan" | "You";

