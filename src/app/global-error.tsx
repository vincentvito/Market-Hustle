'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en" data-theme="arcade">
      <body style={{ backgroundColor: '#030d21', color: '#fff7da', margin: 0 }}>
        <div style={{
          minHeight: '100dvh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'max(1rem, env(safe-area-inset-top, 0px)) max(1rem, env(safe-area-inset-right, 0px)) max(1rem, env(safe-area-inset-bottom, 0px)) max(1rem, env(safe-area-inset-left, 0px))'
        }}>
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#ff6074', marginBottom: '1rem' }}>
              Something went wrong!
            </h2>
            <button
              onClick={() => reset()}
              style={{
                padding: '0.625rem 1.25rem',
                backgroundColor: '#5fffc9',
                color: '#011526',
                fontWeight: 'bold',
                borderRadius: '0',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Try again
            </button>
          </div>
        </div>
      </body>
    </html>
  )
}
