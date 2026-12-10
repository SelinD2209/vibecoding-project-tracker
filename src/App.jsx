import { useState, useEffect, useRef, useCallback } from 'react';
import { Bot, Bug, Calendar, Check, ChevronDown, Clock, Copy, ExternalLink, Plus, SquareCode, Trash2, TriangleAlert, User, X } from 'lucide-react';
import logo from './assets/logo.svg';
import ReplaceAvatar, { stageForScore } from './ReplaceAvatar.jsx';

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

// PRD §5 contextTool values. Codex counts as "Other" (CLAUDE.md).
const CONTEXT_TOOLS = ['Claude', 'ChatGPT', 'Cursor', 'Lovable', 'Replit', 'Other'];

// The person using the tracker. Stored as this name, shown as "Me".
const ME = TEAM[0];
const displayName = (name) => (name === ME ? 'Me' : name);

const ICON = { strokeWidth: 1.5, absoluteStrokeWidth: true, 'aria-hidden': true };
const FOCUS_RING =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary';

function formatCreated(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d)
    .toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase();
}

function newId() {
  return window.crypto?.randomUUID ? window.crypto.randomUUID() : String(Date.now());
}

// ---------- Derived state (never stored, CLAUDE.md) ----------

// Whole calendar days from today to the due date (negative = overdue), or null without a date.
function daysUntilDue(dueDate) {
  if (!dueDate) return null;
  const [y, m, d] = dueDate.split('-').map(Number);
  const due = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((due - today) / 86400000);
}

// M8 due-tint: 'done' | 'overdue' | 'warning' (today/tomorrow) | 'safe' (2+ days) | null (no date).
function dueState(task) {
  if (task.status === 'done') return 'done';
  const days = daysUntilDue(task.dueDate);
  if (days === null) return null;
  if (days < 0) return 'overdue';
  if (days <= 1) return 'warning';
  return 'safe';
}

// ---------- M10 copy-prompt ----------

// Local "YYYY-MM-DD HH:MM" for the context timestamp.
function formatStamp(iso) {
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// Serializes one task into the Markdown prompt from Figma ("Clipboard content · toPrompt(task)").
// Plain Markdown. Delegate everything (later) reuses this for every task.
export function toPrompt(task) {
  const status = STAGES.find((s) => s.id === task.status)?.label ?? task.status;
  const lastUsed = [task.contextTool, task.contextUpdatedAt && formatStamp(task.contextUpdatedAt)]
    .filter(Boolean)
    .join(', ');
  const context = (task.context ?? '').trim();
  return [
    `# Task: ${task.title}`,
    `Type: ${task.type} · Status: ${status} · Owner: ${task.assignee} · Due: ${task.dueDate ?? 'none'}`,
    '',
    '## Description',
    task.description.trim() || 'No description.',
    '',
    `## Context${lastUsed ? ` (last used in ${lastUsed})` : ''}`,
    context || 'No context yet.',
    '',
    '## What I need',
    'Continue this task based on the context above. Ask if something is unclear.',
  ].join('\n');
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers without the async clipboard API. Must live inside the open
    // dialog, because everything outside a modal dialog is inert.
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.className = 'fixed opacity-0';
    (document.activeElement?.closest('dialog') ?? document.body).appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

// ---------- M12 secret-sauce: derived state ----------

// A human is needed: mine, waiting for review, overdue, or no context for the next AI (CLAUDE.md).
function needsYou(task) {
  return (
    task.status !== 'done' &&
    (task.assignee === ME ||
      task.status === 'review' ||
      dueState(task) === 'overdue' ||
      !(task.context ?? '').trim())
  );
}

// Replaced score: mine = 0, AI in review = 0.5, AI otherwise = 1. Average over all tasks, in %.
function replacedScore(tasks) {
  if (tasks.length === 0) return 0;
  const sum = tasks.reduce(
    (acc, t) => acc + (t.assignee === ME ? 0 : t.status === 'review' ? 0.5 : 1),
    0,
  );
  return Math.round((sum / tasks.length) * 100);
}

const DELEGATE_TO = 'Claude';

// Tasks "Delegate everything" would change: open work (not Review/Done) that isn't already with Claude in progress.
function delegatable(tasks) {
  return tasks.filter(
    (t) =>
      t.status !== 'done' &&
      t.status !== 'review' &&
      !(t.assignee === DELEGATE_TO && t.status === 'in-progress'),
  );
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// ---------- Board ----------

// M6 tag-style: BUG = filled black, FEATURE = outlined (DESIGN.md §2, CLAUDE.md). No side stripes.
function TypeChip({ type }) {
  const isBug = type === 'bug';
  const Icon = isBug ? Bug : SquareCode;
  return (
    <span
      className={`inline-flex h-6 items-center gap-2 rounded px-2 text-badge font-medium uppercase ${
        isBug ? 'bg-type-bug text-white' : 'border border-type-feature text-type-feature'
      }`}
    >
      <Icon className="h-3.5 w-3.5" {...ICON} />
      {isBug ? 'Bug' : 'Feature'}
    </span>
  );
}

const DRAG_TYPE = 'application/x-replaceme-task';

function TaskCard({ task, onOpen, onDragStart, onDragEnd }) {
  const isDone = task.status === 'done';
  // M12: 2 px orange frame = a human is needed. Inset ring keeps every card the same height.
  const frame = needsYou(task) ? 'border-brand-accent ring-1 ring-inset ring-brand-accent' : 'border-line';
  const draggable = Boolean(onDragStart);
  return (
    <button
      type="button"
      onClick={onOpen}
      draggable={draggable}
      onDragStart={(e) => {
        e.dataTransfer.setData(DRAG_TYPE, task.id);
        e.dataTransfer.effectAllowed = 'move';
        onDragStart?.();
      }}
      onDragEnd={onDragEnd}
      className={`block w-full rounded border bg-surface-card p-4 text-left ${frame} ${
        draggable ? 'cursor-grab active:cursor-grabbing' : ''
      } ${FOCUS_RING}`}
    >
      <TypeChip type={task.type} />
      <span
        className={`mt-3 line-clamp-1 text-title font-medium ${
          isDone ? 'text-text-secondary' : 'text-text-primary'
        }`}
      >
        {task.title}
      </span>
      {task.description && (
        <span
          className={`mt-1 line-clamp-1 text-body ${
            isDone ? 'text-text-muted' : 'text-text-secondary'
          }`}
        >
          {task.description}
        </span>
      )}
      <span className="mt-3 flex items-center justify-between">
        <AssigneeBadge assignee={task.assignee} />
        <DueBadge task={task} />
      </span>
    </button>
  );
}

// Same dark tooltip for every icon button (CLAUDE.md). Shows on hover and focus.
function Tooltip({ text, children }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute left-1/2 top-full z-10 mt-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-brand-primary px-3 py-2 text-body font-medium text-white group-focus-within:block group-hover:block"
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-brand-primary" />
        {text}
      </span>
    </span>
  );
}

// M7 task-owner: who owns the task. "Me" is the only filled badge; AI teammates stay neutral grey.
function AssigneeBadge({ assignee }) {
  const isMe = assignee === ME;
  const Icon = isMe ? User : Bot;
  return (
    <span
      className={`inline-flex h-7 items-center gap-1 rounded px-2 text-badge font-medium ${
        isMe ? 'bg-brand-primary text-white' : 'bg-surface-page text-text-muted'
      }`}
    >
      <Icon className="h-3.5 w-3.5" {...ICON} />
      {displayName(assignee)}
    </span>
  );
}

// M8 due-tint: grey when safe, orange as the deadline gets close, filled orange when overdue.
function DueBadge({ task }) {
  const state = dueState(task);
  if (!state) return null;
  const days = daysUntilDue(task.dueDate);
  const plural = (n) => (n === 1 ? 'day' : 'days');
  const look = {
    done: { Icon: Check, text: 'Completed', className: 'bg-surface-page text-text-muted' },
    safe: { Icon: Clock, text: `${days} ${plural(days)} left`, className: 'bg-surface-page text-text-muted' },
    warning: {
      Icon: Clock,
      text: days === 0 ? 'Due today' : 'Due tomorrow',
      className: 'bg-due-warning-bg text-due-warning',
    },
    // Black on orange: white would only reach 3.3:1 contrast.
    overdue: {
      Icon: TriangleAlert,
      text: `${-days} ${plural(-days)} overdue`,
      className: 'bg-due-overdue text-text-primary',
    },
  }[state];
  return (
    <span className={`inline-flex h-7 items-center gap-1 rounded px-2 text-badge font-medium ${look.className}`}>
      <look.Icon className="h-3.5 w-3.5" {...ICON} />
      {look.text}
    </span>
  );
}

// Invisible stand-in card: gives the empty state exactly the height of a real card.
const PLACEHOLDER_TASK = { id: 'placeholder', title: 'Placeholder', description: 'Placeholder', type: 'feature', status: 'todo', assignee: 'Selin' };

// CLAUDE.md empty states: Everything / Needs-you filter / To Do right after Delegate.
const EMPTY_COPY = {
  everything: { title: 'No agents running.' },
  'needs-you': { title: 'Nothing here needs you.', detail: 'The machines have it.' },
  delegated: { title: 'Nothing left for you.', detail: 'Enjoy it while it lasts.' },
};

function EmptyColumn({ variant = 'everything', onAdd }) {
  const copy = EMPTY_COPY[variant];
  return (
    <div className="grid">
      <div className="invisible col-start-1 row-start-1" aria-hidden="true">
        <TaskCard task={PLACEHOLDER_TASK} />
      </div>
      <div className="col-start-1 row-start-1 flex flex-col items-center justify-center rounded border border-dashed border-line-strong text-center">
        <Bot className="h-6 w-6 text-text-muted" {...ICON} />
        <p className="mt-1 text-title font-medium text-text-primary">{copy.title}</p>
        {copy.detail && <p className="text-body text-text-muted">{copy.detail}</p>}
        {variant === 'everything' && (
          <button
            type="button"
            onClick={onAdd}
            className={`mt-1 inline-flex items-center gap-2 rounded px-2 text-body font-semibold text-text-primary hover:bg-line ${FOCUS_RING}`}
          >
            <Plus className="h-4 w-4" {...ICON} />
            Assign a task
          </button>
        )}
      </div>
    </div>
  );
}

function Column({ stage, tasks, emptyVariant, onAdd, onOpen, drag }) {
  const isTarget = drag.over === stage.id;
  return (
    <section
      aria-labelledby={`col-${stage.id}`}
      // M12 drag & drop (native HTML5): dropping a card here sets its status.
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes(DRAG_TYPE)) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (!isTarget) drag.setOver(stage.id);
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) drag.setOver(null);
      }}
      onDrop={(e) => {
        e.preventDefault();
        drag.drop(e.dataTransfer.getData(DRAG_TYPE), stage.id);
      }}
      className={`flex min-w-0 flex-col gap-4 rounded ${
        isTarget ? 'outline-dashed outline-2 outline-offset-4 outline-due-neutral' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <h2 id={`col-${stage.id}`} className="flex items-baseline gap-2 text-base">
          <span className="font-semibold text-text-primary">{stage.label}</span>
          <span className="text-text-muted">
            ·<span className="ml-1" aria-label={`${tasks.length} tasks`}>{tasks.length}</span>
          </span>
        </h2>
        <Tooltip text="Add task">
          <button
            type="button"
            onClick={onAdd}
            aria-label={`Add task to ${stage.label}`}
            className={`flex h-7 w-7 items-center justify-center rounded text-text-secondary hover:bg-line hover:text-text-primary focus-visible:bg-line ${FOCUS_RING}`}
          >
            <Plus className="h-4 w-4" {...ICON} />
          </button>
        </Tooltip>
      </div>
      {tasks.length === 0 ? (
        <EmptyColumn variant={emptyVariant} onAdd={onAdd} />
      ) : (
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onOpen={() => onOpen(task)}
            onDragStart={drag.start}
            onDragEnd={drag.end}
          />
        ))
      )}
    </section>
  );
}

// ---------- Modal (M5 crud-modal) ----------

// Native <dialog>: focus trap, Esc and top layer for free.
function Dialog({ onClose, labelledBy, className, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    // React's autoFocus runs before showModal(), so focus the marked field ourselves.
    dialog.querySelector('[data-autofocus]')?.focus();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={(e) => {
        e.preventDefault();
        e.stopPropagation(); // Esc in the delete dialog must not also close the task modal
        onClose();
      }}
      className={`m-auto bg-surface-card p-0 text-text-primary shadow-xl backdrop:bg-brand-primary/20 ${className}`}
    >
      {children}
    </dialog>
  );
}

const BTN_PRIMARY = `inline-flex h-11 items-center gap-2 rounded bg-brand-primary px-4 text-body font-semibold text-white ${FOCUS_RING}`;
const BTN_SECONDARY = `inline-flex h-11 items-center gap-2 rounded border border-line-strong bg-surface-card px-4 text-body font-semibold text-text-primary hover:bg-surface-page ${FOCUS_RING}`;
const FIELD = `h-11 w-full rounded border border-line-strong bg-surface-card text-title text-text-primary placeholder:text-text-muted ${FOCUS_RING}`;
const LABEL = 'mb-2 block text-body font-semibold text-text-primary';

function SelectField({ id, label, value, onChange, options, icon: Icon }) {
  return (
    <div>
      <label htmlFor={id} className={LABEL}>
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-primary" {...ICON} />
        )}
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${FIELD} appearance-none pr-10 ${Icon ? 'pl-10' : 'pl-3'}`}
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary" {...ICON} />
      </div>
    </div>
  );
}

function DeleteConfirm({ title, onCancel, onConfirm }) {
  return (
    <Dialog onClose={onCancel} labelledBy="delete-title" className="w-full max-w-md rounded-lg">
      <div className="p-6">
        <h2 id="delete-title" className="text-xl font-semibold">
          Delete “{title}”?
        </h2>
        <p className="mt-4 text-sm text-text-secondary">You can't replace this decision.</p>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onCancel} className={BTN_SECONDARY} data-autofocus>
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`inline-flex h-11 items-center rounded bg-destructive px-4 text-body font-semibold text-white ${FOCUS_RING}`}
          >
            Delete task
          </button>
        </div>
      </div>
    </Dialog>
  );
}

function TaskModal({ task, isNew, onSave, onDelete, onCopy, onClose }) {
  const [form, setForm] = useState(task);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const set = (field) => (value) => setForm((f) => ({ ...f, [field]: value }));
  // M8: the due field turns orange in the modal too when the date is close or past (Figma screen 05).
  const urgent = ['warning', 'overdue'].includes(dueState(form));
  const dueTint = urgent ? 'border-brand-accent bg-due-warning-bg text-due-warning' : '';

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) {
      e.currentTarget.elements['task-title'].focus();
      return;
    }
    // PRD §5: contextUpdatedAt is set automatically when the context or its tool changes.
    const contextChanged =
      (form.context ?? '') !== (task.context ?? '') || form.contextTool !== task.contextTool;
    onSave({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      contextUpdatedAt: contextChanged ? new Date().toISOString() : task.contextUpdatedAt,
    });
  }

  return (
    <Dialog onClose={onClose} labelledBy="task-modal-title" className="w-full max-w-4xl rounded">
      <form onSubmit={handleSubmit}>
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-badge font-medium uppercase text-text-muted">
                {isNew ? `New task · ${STAGES.find((s) => s.id === task.status)?.label}` : `Created ${formatCreated(task.createdDate)}`}
              </p>
              <h2 id="task-modal-title" className="mt-1 text-wordmark font-semibold">
                {isNew ? 'New task' : 'Edit task'}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className={`mt-4 flex h-8 w-8 items-center justify-center rounded text-text-secondary hover:bg-line ${FOCUS_RING}`}
            >
              <X className="h-5 w-5" {...ICON} />
            </button>
          </div>

          <div className="mt-6">
            <label htmlFor="task-title" className={LABEL}>
              Title
            </label>
            <input
              id="task-title"
              required
              data-autofocus
              value={form.title}
              onChange={(e) => set('title')(e.target.value)}
              placeholder="What needs doing?"
              className={`${FIELD} px-3`}
            />
          </div>

          <div className="mt-6">
            <label htmlFor="task-description" className={LABEL}>
              Description
            </label>
            <textarea
              id="task-description"
              rows={2}
              value={form.description}
              onChange={(e) => set('description')(e.target.value)}
              placeholder="A sentence or two. Future you will thank you."
              className={`${FIELD} h-16 resize-none px-3 py-3 leading-5`}
            />
          </div>

          <div className="mt-6 grid grid-cols-4 gap-3">
            <SelectField
              id="task-type"
              label="Type"
              value={form.type}
              onChange={set('type')}
              icon={form.type === 'bug' ? Bug : SquareCode}
              options={[
                { value: 'feature', label: 'feature' },
                { value: 'bug', label: 'bug' },
              ]}
            />
            <SelectField
              id="task-status"
              label="Status"
              value={form.status}
              onChange={set('status')}
              options={STAGES.map((s) => ({ value: s.id, label: s.label }))}
            />
            <SelectField
              id="task-assignee"
              // README M7: "Hand off to..." dropdown. On a new task nothing is handed off yet.
              label={isNew ? 'Assignee' : 'Hand off to'}
              value={form.assignee}
              onChange={set('assignee')}
              icon={form.assignee === ME ? User : Bot}
              options={TEAM.map((name) => ({ value: name, label: displayName(name) }))}
            />
            <div>
              <label htmlFor="task-due" className={LABEL}>
                Due date
              </label>
              <div className="relative">
                <Calendar
                  className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
                    dueTint ? 'text-due-warning' : 'text-text-secondary'
                  }`}
                  {...ICON}
                />
                <input
                  id="task-due"
                  type="date"
                  value={form.dueDate ?? ''}
                  onChange={(e) => set('dueDate')(e.target.value || null)}
                  onClick={(e) => e.currentTarget.showPicker?.()}
                  className={`${FIELD} pl-10 pr-3 [&::-webkit-calendar-picker-indicator]:hidden ${dueTint}`}
                />
              </div>
            </div>
          </div>
          {/* M9 context: curated briefing for the next AI teammate (Figma screens 04/05). */}
          <div className="mt-6 flex gap-5">
            <div className="flex-1">
              <label htmlFor="task-context" className={LABEL}>
                Context
              </label>
              <textarea
                id="task-context"
                value={form.context ?? ''}
                onChange={(e) => set('context')(e.target.value)}
                placeholder={'Goal, constraints, what you already tried.\nNo passwords or API keys. This goes to an AI.'}
                className={`h-32 w-full resize-none rounded border border-line-strong bg-surface-page px-4 py-4 text-body text-text-primary placeholder:text-text-muted ${FOCUS_RING}`}
              />
            </div>
            <div className="w-56">
              <SelectField
                id="task-context-tool"
                label="Last worked in"
                value={form.contextTool ?? 'Claude'}
                onChange={set('contextTool')}
                icon={Bot}
                options={CONTEXT_TOOLS.map((t) => ({ value: t, label: t }))}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between bg-surface-page px-6 py-5">
          {isNew ? (
            <div />
          ) : (
            // Copies what is in the form right now, saved or not. Label never changes; the toast confirms.
            <button type="button" onClick={() => onCopy({ ...task, ...form })} className={BTN_SECONDARY}>
              <Copy className="h-4 w-4" {...ICON} />
              Copy as Prompt Context
            </button>
          )}
          <div className="flex items-center gap-4">
            {!isNew && (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className={`inline-flex h-11 items-center gap-2 rounded px-2 text-body font-semibold text-destructive ${FOCUS_RING}`}
              >
                <Trash2 className="h-4 w-4" {...ICON} />
                Delete
              </button>
            )}
            <button type="submit" className={BTN_PRIMARY}>
              <Check className="h-4 w-4" {...ICON} />
              {isNew ? 'Create task' : 'Save'}
            </button>
          </div>
        </div>
      </form>

      {confirmDelete && (
        <DeleteConfirm
          title={task.title}
          onCancel={() => setConfirmDelete(false)}
          onConfirm={() => onDelete(task.id)}
        />
      )}
    </Dialog>
  );
}

function blankTask(status) {
  return {
    id: newId(),
    title: '',
    description: '',
    type: 'feature',
    status,
    assignee: ME,
    dueDate: null,
    createdDate: isoDate(0),
    context: '',
    contextTool: 'Claude',
    contextUpdatedAt: null,
  };
}

// ---------- Anchor Board (M11 project-deliverables) ----------

// PRD §5 Anchor slots. url stays null until a link is pasted.
const SEED_ANCHORS = [
  { id: 'presentation', label: 'Presentation', url: null },
  { id: 'demo', label: 'Demo', url: null },
  { id: 'report', label: 'Report', url: null },
  { id: 'documentation', label: 'Documentation', url: null },
];

// Only http(s) links are saved (CLAUDE.md). A bare domain gets https:// in front;
// anything with another scheme (javascript:, data:, …) is rejected.
function normalizeUrl(input) {
  const raw = input.trim();
  if (!raw) return null;
  const withScheme = /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(withScheme);
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : null;
  } catch {
    return null;
  }
}

function shortUrl(href) {
  const url = new URL(href);
  return (url.host + url.pathname).replace(/\/$/, '');
}

function AnchorPopover({ anchor, onSave, onClose }) {
  const [value, setValue] = useState(anchor.url ?? '');
  const [error, setError] = useState(false);
  const ref = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    const onPointer = (e) => !ref.current?.contains(e.target) && onClose();
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    const url = normalizeUrl(value);
    if (!url) {
      setError(true);
      inputRef.current?.focus();
      return;
    }
    onSave(url);
  }

  const hintId = `${anchor.id}-link-hint`;
  return (
    <div
      ref={ref}
      role="dialog"
      aria-labelledby={`${anchor.id}-link-title`}
      className="absolute left-0 right-0 top-full z-20 rounded-b border border-t-0 border-line bg-surface-card p-4 shadow-lg"
    >
      <form onSubmit={handleSubmit} noValidate>
        <label id={`${anchor.id}-link-title`} htmlFor={`${anchor.id}-link`} className="block text-body text-text-muted">
          {anchor.label} link
        </label>
        <input
          ref={inputRef}
          id={`${anchor.id}-link`}
          type="url"
          inputMode="url"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setError(false);
          }}
          placeholder="https://"
          aria-invalid={error}
          aria-describedby={hintId}
          className={`${FIELD} mt-3 px-3`}
        />
        <p id={hintId} className={`mt-3 text-xs ${error ? 'text-due-warning' : 'text-text-muted'}`}>
          {error ? 'Only http:// or https:// links work here.' : 'Paste a link. Saved on this device.'}
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className={`inline-flex h-9 items-center rounded border border-line-strong bg-surface-card px-4 text-body font-semibold text-text-primary hover:bg-surface-page ${FOCUS_RING}`}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`inline-flex h-9 items-center rounded bg-brand-primary px-4 text-body font-semibold text-white ${FOCUS_RING}`}
          >
            Save link
          </button>
        </div>
      </form>
    </div>
  );
}

function AnchorSlot({ anchor, onChange }) {
  const [editing, setEditing] = useState(false);
  const triggerRef = useRef(null);
  const close = useCallback(() => {
    setEditing(false);
    triggerRef.current?.focus();
  }, []);

  const slot = `flex w-full items-center justify-between gap-3 rounded border bg-surface-card px-4 py-3 text-left ${FOCUS_RING}`;
  const text = (sub) => (
    <span className="min-w-0">
      <span className="block text-body font-semibold text-text-primary">{anchor.label}</span>
      <span className="block truncate text-xs text-text-muted">{sub}</span>
    </span>
  );

  return (
    <div className="group relative">
      {anchor.url ? (
        <a
          ref={triggerRef}
          href={anchor.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`${slot} border-line hover:border-line-strong`}
        >
          {text(shortUrl(anchor.url))}
          <ExternalLink className="h-4 w-4 shrink-0 text-text-secondary" {...ICON} />
        </a>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setEditing(true)}
          aria-expanded={editing}
          className={`${slot} ${editing ? 'border-brand-primary' : 'border-line hover:border-line-strong'}`}
        >
          {text('Add link')}
          <Plus className="h-4 w-4 shrink-0 text-text-secondary" {...ICON} />
        </button>
      )}

      {/* Not in Figma: a way to replace a wrong link. Shows on hover and keyboard focus. */}
      {anchor.url && (
        <button
          type="button"
          onClick={() => onChange(null)}
          aria-label={`Remove ${anchor.label} link`}
          className={`absolute right-10 top-1/2 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded text-text-secondary hover:bg-line group-focus-within:flex group-hover:flex ${FOCUS_RING}`}
        >
          <X className="h-4 w-4" {...ICON} />
        </button>
      )}

      {editing && (
        <AnchorPopover
          anchor={anchor}
          onClose={close}
          onSave={(url) => {
            onChange(url);
            setEditing(false);
          }}
        />
      )}
    </div>
  );
}

function AnchorBoard({ anchors, onChange }) {
  return (
    <section aria-label="Deliverables" className="grid grid-cols-4 gap-3 px-8 pt-6">
      {anchors.map((anchor) => (
        <AnchorSlot key={anchor.id} anchor={anchor} onChange={(url) => onChange(anchor.id, url)} />
      ))}
    </section>
  );
}

// ---------- M12: header (score + delegate), filter, replaced modal ----------

function ScoreBadge({ percent, withTooltip = false }) {
  const { stage, name } = stageForScore(percent);
  const label = `${percent}% of your tasks are handled by AI`;
  const badge = (
    <span
      role="img"
      aria-label={label}
      tabIndex={withTooltip ? 0 : undefined}
      className={`flex h-11 items-center gap-2 rounded bg-surface-page pl-3 pr-4 ${FOCUS_RING}`}
    >
      <ReplaceAvatar stage={stage} className="text-text-primary" />
      <span className="text-base font-semibold text-text-primary">{percent}%</span>
      <span className="text-body text-text-muted">{name}</span>
    </span>
  );
  return withTooltip ? <Tooltip text={label}>{badge}</Tooltip> : badge;
}

function DelegateButton({ count, onDelegate }) {
  const disabled = count === 0;
  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        aria-disabled={disabled}
        aria-describedby="delegate-tooltip"
        onClick={() => !disabled && onDelegate()}
        className={`inline-flex h-11 items-center gap-2 rounded px-4 text-body font-semibold text-white ${
          disabled ? 'cursor-not-allowed bg-text-muted' : 'bg-brand-primary'
        } ${FOCUS_RING}`}
      >
        <ReplaceAvatar stage="robot" cutout="#111111" className="h-5 w-5 text-white" />
        Delegate everything to {DELEGATE_TO}
      </button>
      {/* Own tooltip (no title attribute), instant on hover and keyboard focus (Figma screen 09). */}
      <span
        id="delegate-tooltip"
        role="tooltip"
        className="pointer-events-none absolute right-0 top-full z-30 mt-2 hidden w-72 rounded-lg bg-brand-primary px-4 py-3 text-body text-white group-focus-within:block group-hover:block"
      >
        <span className="absolute -top-1 right-8 h-2 w-2 rotate-45 bg-brand-primary" />
        {disabled ? (
          <>
            <span className="block font-medium">Nothing left to delegate.</span>
            <span className="mt-2 block text-text-on-dark-muted">
              Every open task is already with {DELEGATE_TO}. Review and Done stay with you.
            </span>
          </>
        ) : (
          <>
            <span className="block font-medium">
              Hands {plural(count, 'open task')} to {DELEGATE_TO} and moves {count === 1 ? 'it' : 'them'} to In Progress.
            </span>
            <span className="mt-2 block text-text-on-dark-muted">
              Review and Done stay. The prompt goes to your clipboard.
            </span>
          </>
        )}
      </span>
    </span>
  );
}

function FilterPills({ filter, setFilter, needsYouCount }) {
  const pill = (active) =>
    `inline-flex h-10 items-center rounded px-3 text-body font-semibold ${FOCUS_RING} ${
      active ? 'bg-brand-primary text-white' : 'border border-line-strong bg-surface-card text-text-secondary'
    }`;
  return (
    <div role="group" aria-label="Filter" className="flex gap-2 px-8 pt-8">
      <button
        type="button"
        aria-pressed={filter === 'needs-you'}
        onClick={() => setFilter('needs-you')}
        className={pill(filter === 'needs-you')}
      >
        Needs you
        <span className={`ml-1 font-normal ${filter === 'needs-you' ? 'text-text-on-dark-muted' : 'text-text-muted'}`}>
          · {needsYouCount}
        </span>
      </button>
      <button
        type="button"
        aria-pressed={filter === 'everything'}
        onClick={() => setFilter('everything')}
        className={pill(filter === 'everything')}
      >
        Everything
      </button>
    </div>
  );
}

// Optional last step of M12 (Figma screen 11). No animation; the toast sits above its backdrop.
function ReplacedModal({ percent, onUndo, onClose }) {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  return (
    <Dialog onClose={onClose} labelledBy="replaced-title" className="w-full max-w-4xl rounded-xl">
      <button
        type="button"
        onClick={onClose}
        aria-label="Back to board"
        data-autofocus
        className={`absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded text-text-secondary hover:bg-line ${FOCUS_RING}`}
      >
        <X className="h-5 w-5" {...ICON} />
      </button>
      <div className="flex items-center gap-10 p-8">
        <video
          src="/reel.mp4"
          autoPlay={!reduceMotion}
          muted
          loop
          playsInline
          aria-hidden="true"
          className="aspect-[9/16] w-80 shrink-0 rounded-lg bg-brand-primary object-cover"
        />
        <div>
          <div className="inline-flex">
            <ScoreBadge percent={percent} />
          </div>
          <h2 id="replaced-title" className="mt-6 text-5xl font-semibold text-text-primary">
            Your new job.
          </h2>
          <p className="mt-4 text-title text-text-secondary">Claude has your tasks. You have time.</p>
          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={onUndo}
              className={`h-11 rounded px-3 text-body font-semibold text-text-primary underline underline-offset-4 ${FOCUS_RING}`}
            >
              Undo
            </button>
            <a href="https://claude.ai/new" target="_blank" rel="noopener noreferrer" className={BTN_PRIMARY}>
              Open Claude ↗
            </a>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

// ---------- Toast (one pattern for every confirmation) ----------

const TOAST_MS = 4000;
const FADE_MS = 200;

function Toast({ toast, onDismiss }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const show = requestAnimationFrame(() => setShown(true));
    const hide = setTimeout(() => setShown(false), TOAST_MS);
    const remove = setTimeout(onDismiss, TOAST_MS + FADE_MS);
    return () => {
      cancelAnimationFrame(show);
      clearTimeout(hide);
      clearTimeout(remove);
    };
  }, [onDismiss]);
  const Icon = toast.icon;
  return (
    <div
      className={`flex min-w-96 items-center gap-3 rounded border border-line-strong bg-surface-card px-5 py-4 shadow-lg transition-opacity duration-200 ${
        shown ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <Icon className="h-5 w-5 shrink-0 text-text-primary" {...ICON} />
      <div className="flex-1">
        <p className="text-title font-semibold text-text-primary">{toast.title}</p>
        {toast.detail && <p className="text-body text-text-muted">{toast.detail}</p>}
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss"
        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded text-text-secondary hover:bg-line ${FOCUS_RING}`}
      >
        <X className="h-4 w-4" {...ICON} />
      </button>
    </div>
  );
}

// The toast sits in the browser's top layer (popover), so it also shows above an open modal
// and its backdrop (Figma screen 06). Re-opening it puts it on top of the newest dialog.
function ToastLayer({ toast, onDismiss }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el?.showPopover) return;
    const open = el.matches(':popover-open');
    if (open) el.hidePopover();
    if (toast) el.showPopover();
  }, [toast]);
  return (
    <>
      <div role="status" aria-live="polite" className="sr-only">
        {toast ? `${toast.title} ${toast.detail ?? ''}` : ''}
      </div>
      <div
        ref={ref}
        popover="manual"
        className="fixed inset-auto bottom-6 right-8 m-0 overflow-visible border-0 bg-transparent p-0"
      >
        {toast && <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />}
      </div>
    </>
  );
}

// DESIGN.md §5: handoff toast. Taking a task back gets its own line.
function handoffToast(assignee) {
  return assignee === ME
    ? { icon: User, title: 'Still not replaced.', detail: "This one's yours." }
    : { icon: Bot, title: `Handed off to ${assignee}.`, detail: "You're one step closer to being replaced." };
}

// ---------- App ----------

export default function App() {
  const [tasks, setTasks] = useLocalStorage('vibetracker.tasks', SEED_TASKS);
  // { task, isNew } while the modal is open, otherwise null.
  const [editing, setEditing] = useState(null);
  // Only one toast at a time; a new one replaces the old (new id remounts it).
  const [toast, setToast] = useState(null);
  const showToast = (t) => setToast({ ...t, id: newId() });
  const dismissToast = useCallback(() => setToast(null), []);

  // M12: filter, last delegation (React state only, for Undo), replaced modal, drag & drop.
  const [filter, setFilter] = useState('everything');
  const [lastDelegation, setLastDelegation] = useState(null);
  const [replacedOpen, setReplacedOpen] = useState(false);
  const [dragOver, setDragOver] = useState(null);

  const score = replacedScore(tasks);
  const needsYouCount = tasks.filter(needsYou).length;
  const toDelegate = delegatable(tasks);
  const visibleTasks = filter === 'needs-you' ? tasks.filter(needsYou) : tasks;

  const [anchors, setAnchors] = useLocalStorage('vibetracker.anchors', SEED_ANCHORS);
  const setAnchorUrl = (id, url) => setAnchors((all) => all.map((a) => (a.id === id ? { ...a, url } : a)));

  function saveTask(task) {
    const before = tasks.find((t) => t.id === task.id);
    if (before && before.assignee !== task.assignee) showToast(handoffToast(task.assignee));
    setTasks((all) =>
      all.some((t) => t.id === task.id) ? all.map((t) => (t.id === task.id ? task : t)) : [...all, task],
    );
    setEditing(null);
  }

  async function copyPrompt(task) {
    const ok = await copyText(toPrompt(task));
    showToast(
      ok
        ? { icon: Copy, title: 'Prompt copied.', detail: 'Your replacement is ready to be briefed.' }
        : { icon: X, title: "Couldn't copy.", detail: 'Your browser blocked the clipboard.' },
    );
  }

  async function delegateEverything() {
    if (toDelegate.length === 0) return;
    const ids = new Set(toDelegate.map((t) => t.id));
    setLastDelegation(toDelegate.map(({ id, status, assignee }) => ({ id, status, assignee })));
    const updated = tasks.map((t) =>
      ids.has(t.id) ? { ...t, assignee: DELEGATE_TO, status: 'in-progress' } : t,
    );
    const n = ids.size;
    // One combined prompt: a short intro, then the M10 prompt for every handed-off task.
    const prompt = [
      `I'm handing you ${plural(n, 'task')} from my replaceme board. Work through them one by one.`,
      ...updated.filter((t) => ids.has(t.id)).map(toPrompt),
    ].join('\n\n---\n\n');
    const copied = copyText(prompt); // start inside the click, before any re-render
    setTasks(updated);
    setReplacedOpen(true);
    showToast(
      (await copied)
        ? { icon: Bot, title: `${plural(n, 'prompt')} copied.`, detail: 'Your replacement is ready to be briefed.' }
        : { icon: X, title: "Couldn't copy.", detail: 'Your browser blocked the clipboard.' },
    );
  }

  function undoDelegation() {
    if (!lastDelegation) return;
    const before = new Map(lastDelegation.map((s) => [s.id, s]));
    setTasks((all) =>
      all.map((t) => (before.has(t.id) ? { ...t, status: before.get(t.id).status, assignee: before.get(t.id).assignee } : t)),
    );
    setLastDelegation(null);
    setReplacedOpen(false);
    showToast({ icon: User, title: 'Undone.', detail: 'Still not replaced. Your tasks are back.' });
  }

  const drag = {
    over: dragOver,
    setOver: setDragOver,
    start: () => {},
    end: () => setDragOver(null),
    drop: (id, status) => {
      setDragOver(null);
      setTasks((all) => all.map((t) => (t.id === id && t.status !== status ? { ...t, status } : t)));
    },
  };

  function deleteTask(id) {
    setTasks((all) => all.filter((t) => t.id !== id));
    setEditing(null);
  }

  return (
    <div className="min-h-screen bg-surface-page font-sans text-text-primary">
      <header className="flex items-center justify-between bg-surface-card px-8 py-6">
        <div className="flex h-10 items-center gap-2">
          <img src={logo} alt="" className="h-7 w-7" />
          <h1 className="text-wordmark font-semibold text-text-primary">replaceme</h1>
        </div>
        {/* Score next to the button on purpose: click → score goes up (CLAUDE.md). */}
        <div className="flex items-center gap-3">
          <ScoreBadge percent={score} withTooltip />
          <DelegateButton count={toDelegate.length} onDelegate={delegateEverything} />
        </div>
      </header>

      <AnchorBoard anchors={anchors} onChange={setAnchorUrl} />

      <FilterPills filter={filter} setFilter={setFilter} needsYouCount={needsYouCount} />

      <main className="grid grid-cols-4 gap-4 px-8 pb-6 pt-6">
        {STAGES.map((stage) => (
          <Column
            key={stage.id}
            stage={stage}
            tasks={visibleTasks.filter((t) => t.status === stage.id)}
            emptyVariant={
              filter === 'needs-you'
                ? 'needs-you'
                : stage.id === 'todo' && lastDelegation
                  ? 'delegated'
                  : 'everything'
            }
            drag={drag}
            onAdd={() => setEditing({ task: blankTask(stage.id), isNew: true })}
            onOpen={(task) => setEditing({ task, isNew: false })}
          />
        ))}
      </main>

      {editing && (
        <TaskModal
          key={editing.task.id}
          task={editing.task}
          isNew={editing.isNew}
          onSave={saveTask}
          onDelete={deleteTask}
          onCopy={copyPrompt}
          onClose={() => setEditing(null)}
        />
      )}

      {replacedOpen && (
        <ReplacedModal percent={score} onUndo={undoDelegation} onClose={() => setReplacedOpen(false)} />
      )}

      <ToastLayer toast={toast} onDismiss={dismissToast} />
    </div>
  );
}
