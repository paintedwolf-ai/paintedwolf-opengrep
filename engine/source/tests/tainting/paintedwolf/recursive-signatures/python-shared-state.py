state = None
other = None


def show():
    # ruleid: recursive-flow
    sink(state)
    # ok: recursive-flow
    sink(other)
    refresh()


def refresh():
    global state
    state = step(state)
    show()


state = source()
other = "safe"
refresh()
