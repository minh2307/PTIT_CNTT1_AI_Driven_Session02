const { AppError } = require('./src/validator');
const service = require('./src/service');

const USAGE = 'Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>';

const handlers = {
  add: args => service.addTodo(args),
  list: () => service.listTodos(),
  done: args => service.completeTodo(args[0]),
  rename: args => service.renameTodo(args[0], args.slice(1).join(' ')),
  delete: args => service.deleteTodo(args[0]),
};

function run(argv) {
  const [command, ...args] = argv;
  const handler = handlers[command];
  if (!handler) {
    throw new AppError(USAGE);
  }
  console.log(handler(args));
}

try {
  run(process.argv.slice(2));
} catch (error) {
  if (!(error instanceof AppError)) {
    throw error;
  }
  console.error(error.message);
  process.exitCode = 1;
}
