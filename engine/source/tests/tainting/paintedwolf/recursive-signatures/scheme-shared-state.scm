(define state "")
(define other "")

(define (show)
  ;; ruleid: recursive-flow
  (sink state)
  ;; ok: recursive-flow
  (sink other)
  (refresh))

(define (refresh)
  (set! state (step state))
  (show))

(set! state (source))
(refresh)
