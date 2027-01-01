let state;
let other;
function show() {
  // ruleid: recursive-flow
  sink(state);
  // ok: recursive-flow
  sink(other);
  refresh();
}
function refresh() {
  state = step(state);
  show();
}
state = source();
other = "safe";
refresh();
