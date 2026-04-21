import { Task } from "../types";

function daysUntil(deadline?: string) {
  if (!deadline) {
    return null;
  }

  const target = new Date(deadline);
  if (Number.isNaN(target.getTime())) {
    return null;
  }

  const now = new Date();
  const diffMs = target.getTime() - now.getTime();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}

export function scoreTask(task: Task) {
  let score = 0;
  const reasons: string[] = [];

  if (task.priority === "high") {
    score += 30;
    reasons.push("high priority");
  } else if (task.priority === "medium") {
    score += 15;
    reasons.push("medium priority");
  } else {
    score += 5;
  }

  const days = daysUntil(task.deadline);
  if (days !== null) {
    if (days < 0) {
      score += 25;
      reasons.push("overdue");
    } else if (days === 0) {
      score += 30;
      reasons.push("due today");
    } else if (days === 1) {
      score += 20;
      reasons.push("due tomorrow");
    } else if (days <= 7) {
      score += 10;
      reasons.push("due this week");
    }
  }

  if (task.effort === 5 || task.effort === 15) {
    score += 10;
    reasons.push("quick win");
  }

  if (task.effort === 60) {
    score -= 5;
  }

  if (task.deferredCount > 3) {
    reasons.push("needs a re-plan");
  }

  return {
    score,
    reason: reasons.length
      ? `Recommended because it is ${reasons.join(", ")}.`
      : "Recommended because it is a solid candidate for progress."
  };
}

export function enrichTasks(tasks: Task[]) {
  return tasks.map((task) => {
    const recommendation = scoreTask(task);

    return {
      ...task,
      aiScore: recommendation.score,
      aiReason: recommendation.reason
    };
  });
}

