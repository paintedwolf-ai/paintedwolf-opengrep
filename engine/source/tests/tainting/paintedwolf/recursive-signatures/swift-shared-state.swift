var state = ""
var other = ""

func show() {
  // ruleid: recursive-flow
  sink(state)
  // ok: recursive-flow
  sink(other)
  refresh()
}

func refresh() {
  state = step(state)
  show()
}

state = source()
refresh()
