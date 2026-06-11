const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const emptyState = document.querySelector("#empty-state");
const taskCount = document.querySelector("#task-count");

let todos = [];

function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const item = document.createElement("li");
    item.className = todo.done ? "todo-item done" : "todo-item";

    const text = document.createElement("span");
    text.textContent = todo.text;
    text.addEventListener("click", () => toggleTodo(index));

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "删除";
    deleteButton.addEventListener("click", () => deleteTodo(index));

    item.append(text, deleteButton);
    list.append(item);
  });

  const count = todos.length;
  taskCount.textContent = `${count} 个任务`;
  emptyState.hidden = count > 0;
}

function addTodo(text) {
  todos.push({ text, done: false });
  renderTodos();
}

function toggleTodo(index) {
  todos[index].done = !todos[index].done;
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    return;
  }

  addTodo(text);
  input.value = "";
  input.focus();
});

renderTodos();
