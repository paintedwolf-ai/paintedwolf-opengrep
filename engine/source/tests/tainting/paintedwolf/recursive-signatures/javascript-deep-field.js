function show(value, depth) {
  if (depth > 2) {
    // ruleid: recursive-flow
    sink(value);
    return;
  }
  refresh(value, depth);
}
function refresh(value, depth) {
  if (depth === 0) show(value.page, 1);
  if (depth === 1) show(value.title, 2);
  if (depth === 2) show(value.text, 3);
}
refresh({ page: { title: { text: source() } } }, 0);
