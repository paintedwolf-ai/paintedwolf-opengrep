function mark(node, value) {
  if (!node) return;
  node.seen = value;
  each(node, value);
}
function each(node, value) {
  mark(node.first, value);
  mark(node.second, value);
  mark(node.third, value);
  mark(node.rest, value);
}
const tree = make();
mark(tree, source());
// ruleid: recursive-flow
sink(tree.seen);
// ruleid: recursive-flow
sink(tree.first.second.seen);
// ok: recursive-flow
sink(tree.name);
// ok: recursive-flow
sink(tree.first.second.name);
