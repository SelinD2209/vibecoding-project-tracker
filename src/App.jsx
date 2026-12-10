import { useState, useEffect } from 'react';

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
export const TEAM = ['Selin', 'Claude'];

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

// M4 data-model: mock tasks so the board isn't empty on first load.
const SEED_TASKS = [
  {
    id: 'seed-1',
    title: 'Write the pitch script',
    description: 'Five minutes, own voice, ends on the Copy as Prompt demo.',
    type: 'feature',
    status: 'todo',
    assignee: 'Selin',
    dueDate: '2026-12-14',
    createdDate: '2026-12-10',
  },
  {
    id: 'seed-2',
    title: 'Scaffold the Kanban board',
    description: 'Four columns from STAGES, cards filtered by status.',
    type: 'feature',
    status: 'in-progress',
    assignee: 'Claude',
    dueDate: '2026-12-10',
    createdDate: '2026-12-10',
  },
  {
    id: 'seed-3',
    title: 'Fix header text overflowing on small widths',
    description: 'The tagline wraps under the wordmark below 900 px.',
    type: 'bug',
    status: 'review',
    assignee: 'Claude',
    dueDate: '2026-12-11',
    createdDate: '2026-12-10',
  },
  {
    id: 'seed-4',
    title: 'Fill in DESIGN.md',
    description: 'Palette, Geist, microcopy and wordmark.',
    type: 'feature',
    status: 'done',
    assignee: 'Selin',
    dueDate: '2026-12-10',
    createdDate: '2026-12-10',
  },
];

function TaskCard({ task }) {
  return (
    <article className="rounded-lg border border-black/10 bg-surface-card p-3">
      <h3 className="truncate text-[15px] font-medium text-text-primary">{task.title}</h3>
      {task.description && (
        <p className="mt-1 truncate text-[13px] text-text-muted">{task.description}</p>
      )}
    </article>
  );
}

function Column({ stage, tasks }) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <h2 className="text-base font-semibold text-text-primary">
        {stage.label} <span className="font-normal text-text-muted">· {tasks.length}</span>
      </h2>
      {tasks.length === 0 ? (
        <div className="rounded-lg border border-dashed border-black/15 p-4 text-center text-[13px] text-text-muted">
          No agents running.
          <br />
          Suspiciously quiet.
        </div>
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
    <div className="min-h-screen bg-surface-page p-6 font-sans text-text-primary">
      <header className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Vibecoding Project Tracker
          </h1>
          <p className="text-sm text-slate-500">
            replaceme · The Kanban board that remembers every prompt, so one day it won't need you anymore.
          </p>
        </div>
      </header>

      {/* TODO M11 project-deliverables: render the Anchor Board (Presentation / Demo / Report / Documentation) above the board. */}

      {/*
        TODO M5 crud-modal:
          Add a "+" button that opens a modal with every Task field.
          Clicking a card should open the same modal in edit mode.
      */}
      <main className="grid grid-cols-4 gap-4">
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
