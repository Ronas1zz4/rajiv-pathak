/** Collects timeouts/animation frames so a sequence can be cancelled as a whole. */
export function createTimeline() {
  const timeouts = new Set<number>()
  const frames = new Set<number>()

  return {
    at(ms: number, fn: () => void) {
      const id = window.setTimeout(() => {
        timeouts.delete(id)
        fn()
      }, ms)
      timeouts.add(id)
    },
    frame(fn: FrameRequestCallback) {
      const id = requestAnimationFrame((t) => {
        frames.delete(id)
        fn(t)
      })
      frames.add(id)
    },
    /** Runs `fn` after two animation frames (lets a style change paint first). */
    nextPaint(fn: () => void) {
      this.frame(() => this.frame(() => fn()))
    },
    cancel() {
      timeouts.forEach((id) => clearTimeout(id))
      frames.forEach((id) => cancelAnimationFrame(id))
      timeouts.clear()
      frames.clear()
    },
  }
}

export type Timeline = ReturnType<typeof createTimeline>
