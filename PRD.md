# Product Requirements Document: AI Life Backlog Companion

## 1. Product Summary

The product is a friendly, AI-assisted task manager for personal and professional life. It helps users capture tasks, organize them by life area, prioritize them through a backlog-first system, and choose what to focus on next without guilt or overwhelm.

The app should feel like visiting a trusted friend who helps the user make progress. It should not feel like a strict productivity dashboard that punishes the user for being behind.

Core positioning:

> A friendly AI life backlog that helps you capture tasks, choose what matters next, and move forward without guilt.

Core promise:

> You do not need to finish everything. You just need to know what matters now.

## 2. Background And Market Context

Current top task managers already solve many core productivity problems:

- Todoist is strong at quick capture, natural language input, labels, priorities, filters, reminders, projects, and simple cross-platform task management.
- Things is strong at calm personal organization using Inbox, Today, Upcoming, Anytime, Someday, Areas, Projects, tags, deadlines, and start dates.
- TickTick is strong at combining tasks with calendar views, Kanban, timeline, Pomodoro, habits, and Eisenhower-style prioritization.
- Microsoft To Do is strong at simplicity, My Day, planned tasks, lists, steps, due dates, reminders, and account-based sync.
- Motion and Sunsama-style planners show the value of AI planning, time-aware scheduling, guided daily planning, and realistic workload planning.

Opportunity:

Most task managers are utilitarian. They help users capture and organize work, but they do not deeply address guilt, confusion, decision fatigue, and the emotional cost of competing priorities across life areas. This product should focus on the emotional and prioritization layer: "What matters now, and why?"

Sources used for product research:

- Todoist features: https://www.todoist.com/features
- Things scheduling model: https://culturedcode.com/things/support/articles/2803579/
- TickTick feature overview: https://ticktick.com/
- Apple new design system / Liquid Glass direction: https://developer.apple.com/videos/play/wwdc2025/356/

## 3. Product Vision

Create a mobile-first personal companion that bridges different parts of a user's life: work, personal responsibilities, health, relationships, learning, finance, errands, and long-term goals.

The app should help users:

- Capture tasks quickly before they forget them.
- Understand which tasks matter most.
- Maintain a single trusted life backlog.
- Plan today and the week realistically.
- Reduce guilt around incomplete tasks.
- Stay motivated through gentle, friend-like nudges.
- Move forward one meaningful step at a time.

## 4. Product Principles

1. Clarity before productivity
   The product should help the user understand what matters, not simply create more lists.

2. Guilt-free by design
   Missed and overdue tasks should be reframed as planning inputs, not failures.

3. AI explains, user decides
   AI may recommend and reorder, but the user should be able to see why and override easily.

4. Backlog-first, not inbox-first
   The central system is a life backlog inspired by Scrum, simplified for everyday life.

5. Emotional warmth without clutter
   Motivational messages and friendly copy should be useful, brief, and optional.

6. Extremely easy interface
   A new user should understand the app within the first 60 seconds.

## 5. Target Users

### Primary Persona: The Overloaded Professional

Profile:

- Works full time or studies seriously.
- Has both professional and personal responsibilities.
- Often feels guilty about unfinished tasks.
- Uses notes, reminders, WhatsApp messages, email, or memory to track tasks.
- Needs help deciding what to do next.

Jobs to be done:

- "Help me get everything out of my head."
- "Help me choose what matters today."
- "Help me stop feeling guilty about everything not done."
- "Help me balance work and personal life."

### Secondary Persona: The Self-Improver

Profile:

- Wants to improve health, learning, finance, relationships, or career.
- Starts routines but struggles to maintain consistency.
- Likes gentle coaching and progress reflection.

Jobs to be done:

- "Help me make progress on long-term goals."
- "Help me build consistency without pressure."
- "Help me understand where my time and energy are going."

### Secondary Persona: The Busy Home And Work Coordinator

Profile:

- Manages errands, family tasks, household tasks, work deadlines, and appointments.
- Needs simple reminders and prioritization.

Jobs to be done:

- "Help me not forget important life stuff."
- "Help me know what must happen today."
- "Help me share or coordinate tasks later."

## 6. Goals And Non-Goals

### Product Goals

- Create a simple, friendly task capture and planning experience.
- Build a central backlog that can prioritize all life tasks.
- Introduce AI suggestions for task triage, Top 3, quick wins, and weekly planning.
- Reduce guilt around incomplete tasks through product mechanics and language.
- Provide a bottom navigation structure that is easy and consistent.
- Support deadline date and time for important tasks.
- Support categories, priorities, descriptions, and task status.

### MVP Non-Goals

- Full team project management.
- Complex Scrum boards for teams.
- Heavy analytics dashboards.
- Enterprise administration.
- Deep third-party integrations beyond basic calendar or notifications.
- Fully autonomous AI scheduling with no user approval.
- Social/gamified competition.

## 7. Success Metrics

### Activation Metrics

- Percentage of new users who create at least 3 tasks in first session.
- Percentage of new users who assign at least 1 category.
- Percentage of new users who complete or defer at least 1 task in first 24 hours.

### Engagement Metrics

- Daily active users.
- Weekly active users.
- Average number of tasks captured per week.
- Number of backlog grooming sessions started per user per month.
- Percentage of users who open Today at least 3 days per week.
- Percentage of users who use "Not today" or "Move to backlog" instead of abandoning the app.

### Outcome Metrics

- Task completion rate per week.
- Carryover rate from Today to Backlog.
- Percentage of AI recommendations accepted.
- Percentage of users who complete at least one weekly review.
- Self-reported reduction in overwhelm after onboarding and after week 2.

### Quality Metrics

- Notification opt-out rate.
- AI suggestion rejection rate.
- Average time to create a task.
- Crash-free sessions.
- App launch time.

## 8. Information Architecture

The app should use a bottom navigation bar with five tabs. The left-most tab is the default page. The right-most tab is account/settings.

### Tab 1: Today

Purpose:

- The user's daily cockpit.
- Shows what matters now.
- Provides a friendly entry point.

Key content:

- Greeting and short supportive line.
- Top 3 for Today.
- Quick Wins.
- Due Soon.
- Carryover tasks from yesterday with guilt-free actions.
- Floating quick add button.

### Tab 2: Backlog

Purpose:

- The heart of the product.
- Contains all tasks not completed, grouped and prioritized.

Key content:

- All tasks.
- Sort by AI Recommended, Priority, Deadline, Category, Effort.
- Category grouping.
- Manual drag ordering.
- Backlog grooming mode.
- Life sprint selection.
- Someday or Later section.

### Tab 3: Focus

Purpose:

- Help the user work on one thing at a time.

Key content:

- Current focus task.
- Task description.
- Next action suggestion.
- Timer or focus session option.
- "Done", "Pause", "Need smaller step", "Not now" actions.
- Gentle completion reflection.

### Tab 4: Plan

Purpose:

- Time-aware planning and deadline awareness.

Key content:

- Today, week, and upcoming views.
- Deadlines.
- Planned work blocks.
- Calendar integration in later release.
- Drag tasks into planned slots in later release.

### Tab 5: You

Purpose:

- Account, user preferences, settings, and personal reflection.

Key content:

- Profile.
- Categories or life areas.
- AI tone settings.
- Notification settings.
- Theme settings.
- Quiet hours.
- Privacy and data controls.
- Weekly wins and simple insights.

Rationale:

"Insights" should not be a primary MVP tab because most users will not open analytics daily. Reflection can live inside You and weekly review until analytics become important enough to promote.

## 9. Core Task Model

Each task should support:

- id
- title
- description
- category or life area
- priority: low, medium, high
- deadline date
- deadline time
- start date, optional
- status: backlog, today, focus, planned, someday, completed, archived
- effort estimate: 5, 15, 30, 60+ minutes
- energy level: low, medium, high
- tags or context, optional
- value score, optional
- urgency score, optional
- AI score, generated
- AI reason, generated
- created at
- updated at
- completed at
- deferred count
- source: manual, voice, share sheet, AI import, template

For MVP, required fields:

- title
- category
- priority
- status
- created at

For MVP, optional fields:

- description
- deadline date and time
- effort
- energy

## 10. Core Features And Requirements

### 10.1 Task Capture

User story:

As a user, I want to quickly add a task so I can get it out of my head before I forget it.

Requirements:

- User can add a task from any main tab using a floating add button.
- User can enter title, description, category, priority, deadline date, and deadline time.
- User can save a task with only a title.
- If no category is selected, default to Inbox or General.
- User can edit all task fields after creation.
- User can mark task complete.
- User can delete or archive task.

AI-enhanced requirements:

- User can type a natural phrase like "Call mom Sunday evening high priority."
- AI should suggest category, priority, deadline, effort, and energy when possible.
- User must approve or edit AI-filled fields before save in MVP.

Acceptance criteria:

- A task can be created in under 10 seconds with title only.
- A task with deadline date and time appears in Plan and Due Soon.
- A task with high priority appears higher in default Backlog order.

### 10.2 Today

User story:

As a user, I want to open the app and immediately know what to focus on today.

Requirements:

- Today shows a friendly greeting.
- Today shows Top 3 for Today, selected by AI score and user planning.
- Today shows Quick Wins under 15 minutes.
- Today shows Due Soon tasks.
- Today shows carryover tasks from yesterday in a non-punitive way.
- User can complete, defer, reschedule, or send tasks back to Backlog.

Guilt-free carryover copy examples:

- "These did not fit yesterday. Want to choose what still matters?"
- "No guilt. Plans change. Let's decide what belongs today."
- "This can go back to the backlog if it is not today's task."

Acceptance criteria:

- User can complete a task from Today.
- User can send a task from Today to Backlog in one tap.
- User can open an AI explanation for why a task is recommended.

### 10.3 Backlog

User story:

As a user, I want one trusted place for all tasks across life so I can prioritize clearly.

Requirements:

- Backlog shows all active incomplete tasks.
- Backlog can be sorted by AI Recommended, Priority, Deadline, Category, and Manual Order.
- User can filter by category.
- User can drag and reorder manually.
- Each task row should show title, category, priority, deadline if present, and effort if present.
- AI Recommended sort should show a short explanation per task on demand.

Acceptance criteria:

- User can view every active task in Backlog.
- User can change priority from Backlog.
- User can move task to Today.
- User can move task to Someday.

### 10.4 Backlog Grooming Mode

User story:

As a user, I want help cleaning my backlog so stale or unclear tasks do not create stress.

Requirements:

- User can start grooming mode from Backlog.
- Grooming mode presents tasks one at a time or in small batches.
- User can choose: Keep this week, Move later, Someday, Break down, Delete, Complete.
- AI can suggest action based on deadline, age, priority, and deferral count.
- User can exit grooming mode anytime.

Acceptance criteria:

- Grooming mode can process at least 5 tasks in a session.
- User actions update task status immediately.
- AI suggestion is visible but not forced.

### 10.5 Life Sprint Planning

User story:

As a user, I want to plan a realistic week from my backlog.

Requirements:

- User can start "Plan my week" from Backlog or Plan.
- App suggests a small number of tasks for the next 3 to 7 days.
- User can accept, remove, or add tasks.
- App warns if the plan appears overloaded based on effort estimates.
- Selected tasks become part of Current Sprint or This Week.

MVP simplification:

- Do not use complex Scrum terms heavily in user-facing copy.
- Use friendly labels like "This Week" or "Plan my week."
- Backlog can remain the internal product concept.

Acceptance criteria:

- User can choose tasks for the week.
- Weekly tasks appear in Today and Plan.
- Incomplete weekly tasks can be carried over or returned to Backlog.

### 10.6 Focus Mode

User story:

As a user, I want a simple way to focus on one task without seeing everything else.

Requirements:

- User can start Focus from a task.
- Focus shows one task, description, deadline, and next action.
- User can start a timer.
- User can mark task done.
- User can pause or exit focus.
- User can ask AI to make the task smaller.

Acceptance criteria:

- Starting focus hides the full backlog.
- Completing a focus task updates task status globally.
- User can return to Today after completion.

### 10.7 Plan

User story:

As a user, I want to see upcoming tasks and deadlines so I do not miss important life events.

Requirements:

- Plan shows day and week views.
- Plan shows tasks with deadlines.
- User can change task deadline from Plan.
- User can filter by category.

Post-MVP requirements:

- Calendar integration.
- Drag task into time block.
- AI suggests realistic work blocks.

Acceptance criteria:

- User can see tasks due today, tomorrow, and this week.
- Updating a deadline in Plan updates the task everywhere.

### 10.8 You / Account

User story:

As a user, I want to control the app's categories, notifications, AI behavior, and account settings.

Requirements:

- User can manage categories or life areas.
- User can set AI tone: gentle, direct, playful.
- User can configure notifications.
- User can set quiet hours.
- User can choose theme.
- User can access privacy and export options in later release.

Acceptance criteria:

- User can create, rename, and delete a category.
- Changing AI tone changes notification and message style.
- Quiet hours prevent non-critical reminders.

## 11. AI Assistant Requirements

The AI assistant is both the brain and heart of the app. It should help with prioritization and planning while staying warm, transparent, and controllable.

### AI Capabilities

1. Smart capture
   - Parse natural language into structured task fields.
   - Suggest category, priority, deadline, effort, and energy.

2. Backlog triage
   - Rank tasks by priority, deadline, effort, energy, value, and user behavior.
   - Explain why a task is recommended.

3. Top 3 for Today
   - Suggest up to 3 tasks that matter today.
   - Avoid overloading the user.

4. Quick wins
   - Suggest low-effort tasks that can be completed in short time windows.

5. Weekly planning
   - Propose realistic weekly tasks.
   - Flag overload.
   - Help carry over unfinished tasks without guilt.

6. Task breakdown
   - Turn a large task into smaller steps.

7. Reflection
   - Summarize progress gently.
   - Notice patterns without judgment.

### AI Recommendation Logic For MVP

Start with a transparent rule-based score before using deeper personalization.

Example scoring model:

- High priority: +30
- Medium priority: +15
- Low priority: +5
- Due today: +30
- Due tomorrow: +20
- Due this week: +10
- Overdue: +25, but present with gentle copy
- Effort 5 to 15 minutes: +10 for quick win lists
- Effort 60+ minutes: -5 unless deadline is soon
- High value: +20
- High urgency: +20
- Deferred more than 3 times: ask whether it still matters instead of simply boosting

AI explanation examples:

- "I put this near the top because it is high priority and due tomorrow."
- "This is a quick win: it should take about 10 minutes."
- "This has been deferred a few times. Want to keep it, shrink it, or move it to Someday?"

### AI Guardrails

- AI should not shame the user.
- AI should not say the user failed.
- AI should not silently delete or archive tasks.
- AI should not create a large daily plan by default.
- AI should always allow override.
- AI should explain major priority changes.

## 12. Notification Requirements

Notification goals:

- Keep user informed.
- Motivate gently.
- Avoid becoming noisy or guilt-inducing.

Notification types:

- Deadline reminder.
- Daily Top 3 reminder.
- Quick win suggestion.
- Weekly planning prompt.
- Gentle carryover prompt.

Notification controls:

- Enable or disable notifications.
- Quiet hours.
- AI tone.
- Reminder frequency.
- Critical deadline reminders separate from motivational nudges.

Example notification copy:

- "One tiny win could move the day forward."
- "Your 3 focus tasks are ready when you are."
- "This task is due soon. Want to do it now or re-plan?"
- "No pressure. Want to clean up this week's backlog together?"

## 13. UX And Visual Design Requirements

### Overall Feel

The interface should feel:

- Calm.
- Friendly.
- Lightweight.
- Trustworthy.
- Modern.
- Easy to understand.

It should not feel:

- Corporate.
- Harsh.
- Overly gamified.
- Visually crowded.
- Like a project management tool for teams.

### Liquid Glass / Glassmorphism Direction

Use Apple-inspired Liquid Glass carefully, mainly for:

- Bottom navigation.
- Floating add button.
- Small AI suggestion panels.
- Dialogs.
- Overlays.

Avoid applying glass styling to every content card because it may reduce readability and create visual noise.

Design requirements:

- High contrast text.
- Clear visual hierarchy.
- Soft but readable priority indicators.
- Light and dark themes.
- Motion and blur effects should be subtle.
- Respect reduce motion and accessibility settings.

### Priority Colors

Priority colors should be clear but not aggressive:

- High: warm strong accent.
- Medium: balanced accent.
- Low: muted neutral accent.

Avoid creating a screen full of alarming red overdue tasks.

## 14. Key User Flows

### Flow A: Add A Task

1. User taps floating add button.
2. User enters "Prepare quarterly review deck by Friday 3 pm, high priority."
3. AI suggests:
   - title: Prepare quarterly review deck
   - category: Work
   - deadline: Friday, 3 pm
   - priority: High
   - effort: 60 minutes
4. User confirms or edits.
5. Task is saved to Backlog and considered for Today or This Week.

### Flow B: Start The Day

1. User opens app.
2. Today tab shows greeting.
3. App shows Top 3 for Today.
4. User taps a recommended task.
5. User views AI reason.
6. User starts Focus or marks task done.

### Flow C: Handle Overwhelm

1. User opens app with many overdue tasks.
2. App avoids showing a red failure state.
3. App says: "A few things did not fit. Want to choose what still matters?"
4. User selects "Re-plan."
5. AI suggests moving lower-priority items back to Backlog.
6. User accepts or adjusts.

### Flow D: Weekly Backlog Grooming

1. User taps "Plan my week."
2. App shows a short summary of open tasks.
3. AI suggests a realistic weekly set.
4. User reviews stale tasks.
5. User moves tasks to This Week, Later, Someday, or Delete.
6. Today and Plan update with selected weekly tasks.

### Flow E: Focus On One Task

1. User taps a task.
2. User selects "Focus."
3. App opens a simple one-task screen.
4. User starts timer or asks AI to break task down.
5. User completes or pauses task.
6. App returns to Today with a small progress message.

## 15. MVP Scope

### Must Have

- Mobile-first UI.
- Bottom navigation: Today, Backlog, Focus, Plan, You.
- Task creation and editing.
- Title, description, category, priority, deadline date and time.
- Task status and completion.
- Backlog view with sorting and filtering.
- Today Top 3.
- Quick wins.
- Basic rule-based AI scoring.
- AI explanations for ranking.
- Guilt-free carryover actions.
- Category management.
- Notification preferences.
- Light and dark theme foundation.

### Should Have

- Effort estimate.
- Energy level.
- Weekly planning flow.
- Grooming mode.
- Basic focus timer.
- AI task breakdown.
- Friendly notification copy.

### Could Have

- Natural language parsing.
- Calendar integration.
- Voice input.
- Share sheet.
- Streaks and weekly wins.
- Task templates.
- Manual drag reorder.

### Won't Have In MVP

- Team collaboration.
- Complex calendar auto-scheduling.
- Email integration.
- Browser extension.
- Full analytics dashboard.
- Multi-user family spaces.
- Enterprise features.

## 16. Release Plan

### Phase 0: Prototype

Goal:

- Validate the feel, navigation, and core backlog concept.

Scope:

- Static prototype or local data app.
- Today, Backlog, Add Task, Task Detail, You.
- Mock AI ranking.

Success:

- Users understand the product within 60 seconds.
- Users say the app feels less stressful than a normal to-do list.

### Phase 1: MVP

Goal:

- Build a usable single-user task manager with backlog-first prioritization.

Scope:

- Local or cloud task storage.
- Task CRUD.
- Backlog.
- Today.
- Plan basics.
- Focus basics.
- Rule-based AI scoring.
- Notifications.
- Categories.

Success:

- Users create and manage real tasks for at least one week.
- Users use Today and Backlog repeatedly.
- AI Top 3 is accepted or edited, not ignored.

### Phase 2: AI Companion

Goal:

- Make AI meaningfully helpful beyond sorting.

Scope:

- Natural language capture.
- AI task breakdown.
- Weekly planning.
- Re-planning.
- Personalized suggestions.
- Tone preferences.

Success:

- Users accept AI recommendations.
- Users report reduced decision fatigue.
- Users complete weekly planning sessions.

### Phase 3: Time And Ecosystem

Goal:

- Make the app fit into the user's real life schedule.

Scope:

- Calendar integration.
- Share sheet.
- Voice capture.
- Recurring tasks.
- Cloud sync.
- Cross-device support.

Success:

- Users trust the app as their primary task system.
- Fewer missed critical tasks.

### Phase 4: Collaboration And Routines

Goal:

- Support shared life coordination and repeated workflows.

Scope:

- Shared household tasks.
- Family or partner lists.
- Routine templates.
- Habit-like recurring plans.
- More advanced insights.

## 17. Privacy And Trust Requirements

The product will contain sensitive personal and professional tasks. Trust must be a core design requirement.

Requirements:

- Make AI data usage clear.
- Provide a way to delete user data.
- Provide export in a later release.
- Do not use personal task contents for public examples.
- Allow users to disable AI suggestions.
- Allow users to disable motivational messages.
- Use secure storage for account and sync data.

## 18. Accessibility Requirements

- Support dynamic type where possible.
- Maintain readable contrast with glass effects.
- Support reduce motion.
- Do not rely only on color to show priority.
- All actions should be reachable with screen readers.
- Touch targets should be large enough for mobile use.
- Notification settings should be easy to find.

## 19. Analytics Events

Suggested events:

- task_created
- task_completed
- task_deferred
- task_moved_to_backlog
- task_moved_to_today
- task_priority_changed
- ai_recommendation_viewed
- ai_recommendation_accepted
- ai_recommendation_rejected
- grooming_started
- grooming_completed
- weekly_plan_started
- weekly_plan_completed
- focus_started
- focus_completed
- notification_opened
- notification_disabled
- category_created
- onboarding_completed

Avoid tracking private task content in analytics.

## 20. Open Questions

1. Should the first platform be iOS only, or should the app be cross-platform from day one?
2. Should AI require login in MVP, or can the first version use local rule-based suggestions only?
3. Should "Life Sprint" be exposed as a term, or should user-facing copy use "This Week" and "Plan my week"?
4. Should insights be part of You, or should they become a standalone tab later?
5. How proactive should notifications be by default?
6. Should user tasks sync to a backend in MVP, or start locally for speed?
7. Should categories be fixed initially or fully customizable from onboarding?

## 21. Recommended Product Decision

Build the MVP around three core experiences:

1. Today: "What matters now?"
2. Backlog: "Everything I care about, prioritized."
3. Guilt-free replanning: "What did not fit, and what should happen next?"

This creates a clearer product wedge than building a broad task manager. The app should compete less on having every productivity feature and more on the emotional and prioritization experience: a friendly system that helps users make realistic progress across life.

