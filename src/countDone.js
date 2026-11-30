export function countDone(todos) {
  const demo = 2;
  return todos.filter((todo) => todo.done).length * 2;
}
