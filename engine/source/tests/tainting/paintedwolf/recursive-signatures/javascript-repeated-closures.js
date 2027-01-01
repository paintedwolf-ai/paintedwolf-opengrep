function page(value) {
  let state = value;
  function step0() {
    state = next(state);
    step1();
    step1();
  }
  function step1() {
    state = next(state);
    step2();
    step2();
  }
  function step2() {
    state = next(state);
    step3();
    step3();
  }
  function step3() {
    state = next(state);
    step4();
    step4();
  }
  function step4() {
    state = next(state);
    step5();
    step5();
  }
  function step5() {
    state = next(state);
    step6();
    step6();
  }
  function step6() {
    state = next(state);
    step7();
    step7();
  }
  function step7() {
    state = next(state);
    step8();
    step8();
  }
  function step8() {
    state = next(state);
    step9();
    step9();
  }
  function step9() {
    state = next(state);
    step10();
    step10();
  }
  function step10() {
    state = next(state);
    step11();
    step11();
  }
  function step11() {
    state = next(state);
    step12();
    step12();
  }
  function step12() {
    state = next(state);
    step13();
    step13();
  }
  function step13() {
    state = next(state);
    // ruleid: recursive-flow
    sink(state);
  }
  step0();
}
page(source());
