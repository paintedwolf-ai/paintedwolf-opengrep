function draw(node) {
  if (node.kind === "list") items(node);
  // ruleid: recursive-flow
  sink(node.text);
  // ok: recursive-flow
  sink("safe");
}
function items(node) {
  draw(node.first);
  draw(node.second);
  draw(node.third);
  draw(node.rest);
}
draw(source());

function drawSafe(node) {
  if (node.kind === "list") itemsSafe(node);
  // ok: recursive-flow
  sink(node.text);
}
function itemsSafe(node) {
  drawSafe(node.first);
  drawSafe(node.second);
  drawSafe(node.third);
}
drawSafe({ text: "a", note: source(), first: { text: "b", note: source() } });
