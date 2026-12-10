import { useState, useEffect } from 'react';
import { Bot } from 'lucide-react';
import logo from './assets/logo.svg';

/**
 * Vibecoding Project Tracker — starter scaffold.
 *
 * This file is intentionally almost empty. The boilerplate (Vite, React,
 * Tailwind) is configured for you, plus a few shared constants and a
 * localStorage helper. Everything visible on screen, you build.
 *
 * Where to start (build sequence in Phase 3):
 *   - M4  data-model    : render the four columns and the task cards below.
 *   - M5  crud-modal    : add the "+" button modal and the edit-on-click modal.
 *   - M6  tag-style     : feature vs. bug color coding (uses DESIGN.md §2 colors).
 *   - M7  task-owner    : assignee badge (you or an AI teammate) + "Hand off to..." dropdown.
 *   - M8  due-tint      : color cards by due date (uses DESIGN.md §2 due-state colors).
 *   - M9  context       : a curated Context briefing field on the modal.
 *   - M10 copy-prompt   : a "Copy as Prompt Context" button that serializes the task + context.
 *   - M11 project-deliverables : the Anchor Board above the Kanban.
 *   - M12 secret-sauce  : the one open-ended thing that makes your tracker yours.
 *
 * Search the file for `TODO M<n>` to find the right hook for each milestone.
 */

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} description
 * @property {'feature'|'bug'} type
 * @property {'todo'|'in-progress'|'review'|'done'} status
 * @property {string} assignee
 * @property {string|null} dueDate     ISO 'YYYY-MM-DD'
 * @property {string} createdDate      ISO 'YYYY-MM-DD'
 */

// The four columns of the board, in render order.
// Use these IDs everywhere — do not invent new ones.
export const STAGES = [
  { id: 'todo',        label: 'To Do' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'review',      label: 'Review' },
  { id: 'done',        label: 'Done' },
];

// Replace these placeholders with your name and your AI teammates from PRD §8 before M4.
// They become the only valid values for `Task.assignee`.
// Stored as 'Selin', shown as "Me" (M7).
export const TEAM = ['Selin', 'Claude', 'Codex'];

/**
 * A tiny localStorage hook — survives reloads, no library needed.
 *
 * Usage:
 *   const [tasks, setTasks] = useLocalStorage('vibetracker.tasks', []);
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw != null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* quota or private-mode error — silently ignore for hackathon */
    }
  }, [key, value]);

  return [value, setValue];
}

// M4 data-model: seed tasks from Figma screen 01 ("Everything").
// Dates are relative to today so "due tomorrow" and "overdue" stay true.
// Seed data gives a 75% Replaced score and 3 "Needs you" tasks (CLAUDE.md).
function isoDate(daysFromToday) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromToday);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function createSeedTasks() {
  const now = new Date().toISOString();
  return [
    {
      id: 'seed-1',
      title: 'Fix the checkout loop',
      description: 'Paying customers should not need a second prompt.',
      type: 'bug',
      status: 'todo',
      assignee: 'Selin',
      dueDate: isoDate(1),
      createdDate: isoDate(-5),
      context:
        'Fix the redirect loop after a successful test payment.\n\nExpected: open the project once. Never charge twice.\nReproduce: finish checkout, then refresh the success URL.\n\nKeep the patch small. Add a regression test for refresh.\nDo not change pricing or rebuild the router.\n\nReturn a short summary and the test result.\nIf you are guessing, hand it back.',
      contextTool: 'Claude',
      contextUpdatedAt: now,
    },
    {
      id: 'seed-2',
      title: 'Stop retries eating the API budget',
      description: 'The agent discovered recursion. Finance noticed.',
      type: 'bug',
      status: 'todo',
      assignee: 'Codex',
      dueDate: isoDate(-1),
      createdDate: isoDate(-6),
      context:
        'Cap retries at 3 with exponential backoff.\nLog every retry with its request id.\nDo not touch the billing code.',
      contextTool: 'Other',
      contextUpdatedAt: now,
    },
    {
      id: 'seed-3',
      title: 'Add a project export',
      description: 'Let people take their unfinished work elsewhere.',
      type: 'feature',
      status: 'todo',
      assignee: 'Claude',
      dueDate: isoDate(7),
      createdDate: isoDate(-2),
      context:
        'Export all tasks as one JSON file, same shape as localStorage.\nNo server: download in the browser.',
      contextTool: 'Claude',
      contextUpdatedAt: now,
    },
    {
      id: 'seed-4',
      title: 'Review the generated auth flow',
      description: 'Claude says it is secure. That is not a security review.',
      type: 'feature',
      status: 'review',
      assignee: 'Claude',
      dueDate: isoDate(4),
      createdDate: isoDate(-4),
      context:
        'Check session expiry, password reset and rate limiting.\nList every assumption you made.',
      contextTool: 'Claude',
      contextUpdatedAt: now,
    },
    {
      id: 'seed-5',
      title: 'Ship the empty states',
      description: 'Even nothing needs to be designed. Apparently.',
      type: 'feature',
      status: 'done',
      assignee: 'Codex',
      dueDate: isoDate(-2),
      createdDate: isoDate(-8),
      context: 'One dry joke per empty column. Never sad.',
      contextTool: 'Other',
      contextUpdatedAt: now,
    },
    {
      id: 'seed-6',
      title: 'Patch the session leak',
      description: 'The session now ends when the user does.',
      type: 'bug',
      status: 'done',
      assignee: 'Claude',
      dueDate: isoDate(-3),
      createdDate: isoDate(-7),
      context: 'Sessions must expire on logout and after 30 minutes idle.',
      contextTool: 'Claude',
      contextUpdatedAt: now,
    },
  ];
}

const SEED_TASKS = createSeedTasks();

function TaskCard({ task }) {
  const isDone = task.status === 'done';
  return (
    <article className="rounded border border-line bg-surface-card p-4">
      <h3
        className={`line-clamp-1 text-title font-medium ${
          isDone ? 'text-text-secondary' : 'text-text-primary'
        }`}
      >
        {task.title}
      </h3>
      {task.description && (
        <p
          className={`mt-1 line-clamp-1 text-body ${
            isDone ? 'text-text-muted' : 'text-text-secondary'
          }`}
        >
          {task.description}
        </p>
      )}
    </article>
  );
}

// Invisible stand-in card: gives the empty state exactly the height of a real card.
const PLACEHOLDER_TASK = { id: 'placeholder', title: 'Placeholder', description: 'Placeholder', status: 'todo' };

function EmptyColumn() {
  return (
    <div className="grid">
      <div className="invisible col-start-1 row-start-1" aria-hidden="true">
        <TaskCard task={PLACEHOLDER_TASK} />
      </div>
      <div className="col-start-1 row-start-1 flex flex-col items-center justify-center rounded border border-dashed border-line-strong text-center">
        <Bot className="h-6 w-6 text-text-muted" strokeWidth={1.5} absoluteStrokeWidth aria-hidden="true" />
        <p className="mt-1 text-title font-medium text-text-primary">No agents running.</p>
      </div>
    </div>
  );
}

function Column({ stage, tasks }) {
  return (
    <section className="flex min-w-0 flex-col gap-4" aria-labelledby={`col-${stage.id}`}>
      <h2 id={`col-${stage.id}`} className="flex items-baseline gap-2 text-base">
        <span className="font-semibold text-text-primary">{stage.label}</span>
        <span className="text-text-muted">
          ·<span className="ml-1" aria-label={`${tasks.length} tasks`}>{tasks.length}</span>
        </span>
      </h2>
      {tasks.length === 0 ? (
        <EmptyColumn />
      ) : (
        tasks.map((task) => <TaskCard key={task.id} task={task} />)
      )}
    </section>
  );
}

export default function App() {
  const [tasks] = useLocalStorage('vibetracker.tasks', SEED_TASKS);

  // TODO M5 crud-modal:
  //   const [editing, setEditing] = useState(null);
  //
  // TODO M11 project-deliverables:
  //   const [anchors, setAnchors] = useLocalStorage('vibetracker.anchors', [...]);

  return (
    <div className="min-h-screen bg-surface-page font-sans text-text-primary">
      <header className="bg-surface-card px-8 py-6">
        <div className="flex h-10 items-center gap-2">
          <img src={logo} alt="" className="h-7 w-7" />
          <h1 className="text-wordmark font-semibold text-text-primary">replaceme</h1>
        </div>
      </header>

      {/* TODO M11 project-deliverables: render the Anchor Board (Presentation / Demo / Report / Documentation) above the board. */}

      {/*
        TODO M5 crud-modal:
          Add a "+" button that opens a modal with every Task field.
          Clicking a card should open the same modal in edit mode.
      */}
      <main className="grid grid-cols-4 gap-4 px-8 py-6">
        {STAGES.map((stage) => (
          <Column
            key={stage.id}
            stage={stage}
            tasks={tasks.filter((t) => t.status === stage.id)}
          />
        ))}
      </main>
    </div>
  );
}
