(declare refresh)

(defn show [value other]
  ;; ruleid: recursive-flow
  (sink value)
  ;; ok: recursive-flow
  (sink other)
  (refresh value other))

(defn refresh [value other]
  (let [next (step value)]
    (show next other)))

(refresh (source) "safe")
