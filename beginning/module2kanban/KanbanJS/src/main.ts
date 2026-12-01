const columns = [...document.querySelectorAll<HTMLElement>(".kanban-col")];
const input = document.querySelector<HTMLInputElement>("#task")!;
const colInput = document.querySelector<HTMLInputElement>("#quantity")!;
const priorityInput = document.querySelector<HTMLInputElement>("#priority")!;
const priorityFilter =
  document.querySelector<HTMLInputElement>("#priority-filter")!;
const addBtn = document.querySelector("button")!;
const board = document.querySelector<HTMLElement>(".kanban-container")!;

type SavedTask = {
  title: string;
  column: number;
  priority: number;
};

function saveBoard() {
  const tasks: SavedTask[] = [];

  columns.forEach((column, columnIndex) => {
    column.querySelectorAll<HTMLElement>(".kanban-task").forEach((card) => {
      const title = card.querySelector("p")?.textContent ?? "";
      const priority = Number(card.dataset.priority);
      tasks.push({ title, column: columnIndex, priority });
    });
  });

  localStorage.setItem("kanban-board", JSON.stringify(tasks));
}

function createTask(title: string, priority: number): HTMLElement {
  const card = document.createElement("div");
  card.className = "kanban-task";
  card.dataset.priority = String(priority);
  card.innerHTML = `
    <p>${title}</p>
    <span>Priority: ${priority}</span>
    <button type="button" data-action="left">◀</button>
    <button type="button" data-action="right">▶</button>
    <button type="button" data-action="remove">✕</button>
  `;
  return card;
}

function moveCard(card: HTMLElement, dir: number) {
  const from = columns.findIndex((col) => col.contains(card));
  const to = from + dir;
  if (to < 0 || to >= columns.length) return;
  columns[to].appendChild(card); // moves the existing node
  saveBoard();
}

addBtn.addEventListener("click", () => {
  const title = input.value.trim();
  const col = Number(colInput.value || 1) - 1; // 1–6 → 0–5
  const priority = Number(priorityInput.value || 1);
  if (!title || col < 0 || col > 5 || priority < 1 || priority > 10) return;
  columns[col].appendChild(createTask(title, priority));
  filterTasks();
  saveBoard();
  input.value = "";
});

// one listener for all current and future buttons
board.addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
    "button[data-action]",
  );
  if (!btn) return;
  const card = btn.closest<HTMLElement>(".kanban-task");
  if (!card) return;

  const action = btn.dataset.action;

  if (action === "remove") {
    if (btn.textContent === "Are you sure?") {
      card.remove();
      saveBoard();
    } else {
      btn.textContent = "Are you sure?";
    }
    return;
  }

  if (action == "left") moveCard(card, -1);
  if (action == "right") moveCard(card, 1);
});

function filterTasks() {
  const selectedPriority = priorityFilter.value;

  board.querySelectorAll<HTMLElement>(".kanban-task").forEach((card) => {
    card.hidden =
      selectedPriority !== "" && card.dataset.priority !== selectedPriority;
  });
}

priorityFilter.addEventListener("input", filterTasks);

function loadBoard() {
  const saved = localStorage.getItem("kanban-board");
  if (!saved) return;

  const tasks: SavedTask[] = JSON.parse(saved);

  tasks.forEach((task) => {
    columns[task.column].appendChild(
      createTask(task.title, task.priority ?? 1),
    );
  });

  filterTasks();
}

loadBoard();

// Editing the Title
board.addEventListener("click", (event) => {
  const p = (event.target as HTMLElement)
    .closest<HTMLParagraphElement>(".kanban-task p");

  if (!p) return;

  const input = document.createElement("input");
  input.value = p.textContent ?? "";

  p.replaceWith(input);
  input.focus();

  input.addEventListener("blur", () => {
    p.textContent = input.value;
    input.replaceWith(p);
    saveBoard();
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") input.blur();
  });
});
