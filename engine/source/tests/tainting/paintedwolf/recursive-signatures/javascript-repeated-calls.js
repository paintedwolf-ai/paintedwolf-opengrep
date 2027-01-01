function step0(value) {
  step1(value);
  step1(value);
}
function step1(value) {
  step2(value);
  step2(value);
}
function step2(value) {
  step3(value);
  step3(value);
}
function step3(value) {
  step4(value);
  step4(value);
}
function step4(value) {
  step5(value);
  step5(value);
}
function step5(value) {
  step6(value);
  step6(value);
}
function step6(value) {
  step7(value);
  step7(value);
}
function step7(value) {
  step8(value);
  step8(value);
}
function step8(value) {
  step9(value);
  step9(value);
}
function step9(value) {
  step10(value);
  step10(value);
}
function step10(value) {
  step11(value);
  step11(value);
}
function step11(value) {
  step12(value);
  step12(value);
}
function step12(value) {
  step13(value);
  step13(value);
}
function step13(value) {
  // ruleid: recursive-flow
  sink(value);
}
step0(source());
function safe0(value) {
  safe1(value);
  safe1(value);
}
function safe1(value) {
  safe2(value);
  safe2(value);
}
function safe2(value) {
  safe3(value);
  safe3(value);
}
function safe3(value) {
  safe4(value);
  safe4(value);
}
function safe4(value) {
  safe5(value);
  safe5(value);
}
function safe5(value) {
  safe6(value);
  safe6(value);
}
function safe6(value) {
  safe7(value);
  safe7(value);
}
function safe7(value) {
  safe8(value);
  safe8(value);
}
function safe8(value) {
  safe9(value);
  safe9(value);
}
function safe9(value) {
  safe10(value);
  safe10(value);
}
function safe10(value) {
  safe11(value);
  safe11(value);
}
function safe11(value) {
  safe12(value);
  safe12(value);
}
function safe12(value) {
  safe13(value);
  safe13(value);
}
function safe13(value) {
  // ok: recursive-flow
  sink(value);
}
safe0("safe");
