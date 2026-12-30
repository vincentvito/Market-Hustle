type PostHogInstance = typeof import('posthog-js').default

let instance: PostHogInstance | null = null
let loadPromise: Promise<PostHogInstance | null> | null = null
const pendingEvents: Array<[string, Record<string, unknown> | undefined]> = []

function canUsePostHog() {
  return (
    typeof window !== 'undefined' &&
    process.env.NODE_ENV !== 'development' &&
    Boolean(process.env.NEXT_PUBLIC_POSTHOG_KEY)
  )
}

export function getPostHogClient(): PostHogInstance | null {
  if (instance) return instance
  if (canUsePostHog() && !loadPromise) {
    void loadPostHogClient()
  }
  return null
}

export function loadPostHogClient(): Promise<PostHogInstance | null> {
  if (instance) return Promise.resolve(instance)
  if (!canUsePostHog()) return Promise.resolve(null)
  if (!loadPromise) {
    loadPromise = import('posthog-js')
      .then((mod) => {
        const ph = mod.default
        ph.init(process.env.NEXT_PUBLIC_POSTHOG_KEY!, {
          api_host: '/ingest',
          capture_pageview: false,
          autocapture: false,
          session_recording: {
            maskAllInputs: true,
          },
        })
        instance = ph
        while (pendingEvents.length > 0) {
          const [ev, props] = pendingEvents.shift()!
          ph.capture(ev, props)
        }
        return ph
      })
      .catch(() => null)
  }
  return loadPromise
}

export function capture(event: string, properties?: Record<string, unknown>) {
  if (instance) {
    instance.capture(event, properties)
    return
  }
  if (!canUsePostHog()) return
  pendingEvents.push([event, properties])
  if (pendingEvents.length > 50) pendingEvents.shift()
  void loadPostHogClient()
}
