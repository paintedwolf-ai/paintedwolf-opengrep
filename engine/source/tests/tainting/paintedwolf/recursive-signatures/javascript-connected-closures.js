function page(value) {
  let state = value;
  function step0() {
    state = next(state);
    step1();
    step2();
    step3();
    step4();
    step5();
    step6();
    step7();
  }
  function step1() {
    state = next(state);
    step0();
    step2();
    step3();
    step4();
    step5();
    step6();
    step7();
  }
  function step2() {
    state = next(state);
    step0();
    step1();
    step3();
    step4();
    step5();
    step6();
    step7();
  }
  function step3() {
    state = next(state);
    step0();
    step1();
    step2();
    step4();
    step5();
    step6();
    step7();
  }
  function step4() {
    state = next(state);
    step0();
    step1();
    step2();
    step3();
    step5();
    step6();
    step7();
  }
  function step5() {
    state = next(state);
    step0();
    step1();
    step2();
    step3();
    step4();
    step6();
    step7();
  }
  function step6() {
    state = next(state);
    step0();
    step1();
    step2();
    step3();
    step4();
    step5();
    step7();
  }
  function step7() {
    state = next(state);
    step0();
    step1();
    step2();
    step3();
    step4();
    step5();
    step6();
    // ruleid: recursive-flow
    sink(state);
  }
  step0();
}
page(source());
