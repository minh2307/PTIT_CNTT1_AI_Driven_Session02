const storage = require('./storage');
const { AppError, validateTitle, validateId, validateDueDate } = require('./validator');

function findTaskOrThrow(state, id) {
  const task = state.tasks.find(item => item.id === id);
  if (!task) {
    throw new AppError(`Không có việc #${id}.`);
  }
  return task;
}

function formatTask(task) {
  const checkbox = task.done ? '[x]' : '[ ]';
  const dueSuffix = task.due ? ` (hạn ${task.due})` : '';
  return `#${task.id} ${checkbox} ${task.title}${dueSuffix}`;
}

function addTodo(rawArgs) {
  const args = Array.isArray(rawArgs) ? [...rawArgs] : [rawArgs];
  let due = null;
  const dueIdx = args.indexOf('--due');
  if (dueIdx !== -1) {
    const rawDue = args[dueIdx + 1];
    if (rawDue === undefined) {
      throw new AppError('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
    }
    due = validateDueDate(rawDue);
    args.splice(dueIdx, 2);
  }
  const title = validateTitle(args.join(' '));
  const state = storage.readState();
  const task = { id: state.nextId, title, done: false, due };
  state.tasks.push(task);
  state.nextId += 1;
  storage.writeState(state);
  return `Đã thêm #${task.id}: ${task.title}`;
}

function listTodos() {
  const state = storage.readState();
  if (state.tasks.length === 0) {
    return 'Chưa có việc nào.';
  }
  return [...state.tasks]
    .sort((a, b) => a.id - b.id)
    .map(formatTask)
    .join('\n');
}

function completeTodo(rawId) {
  const id = validateId(rawId);
  const state = storage.readState();
  const task = findTaskOrThrow(state, id);
  task.done = true;
  storage.writeState(state);
  return `Đã xong #${task.id}: ${task.title}`;
}

function renameTodo(rawId, rawNewTitle) {
  const id = validateId(rawId);
  const title = validateTitle(rawNewTitle);
  const state = storage.readState();
  const task = findTaskOrThrow(state, id);
  task.title = title;
  storage.writeState(state);
  return `Đã đổi tên #${task.id}: ${task.title}`;
}

function deleteTodo(rawId) {
  const id = validateId(rawId);
  const state = storage.readState();
  const index = state.tasks.findIndex(item => item.id === id);
  if (index === -1) {
    throw new AppError(`Không có việc #${id}.`);
  }
  const [removed] = state.tasks.splice(index, 1);
  storage.writeState(state);
  return `Đã xóa #${removed.id}: ${removed.title}`;
}

module.exports = { addTodo, listTodos, completeTodo, renameTodo, deleteTodo };
