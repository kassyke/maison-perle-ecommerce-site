import { ArrowLeft, CheckCircle, Package } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

export default function CheckoutSuccessPage() {
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const [show, setShow] = useState(false)

  useEffect(() => {
    setTimeout(() => setShow(true), 100)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ background: 'hsl(220,34%,6%)' }}>
      <div
        className={`museum-glass rounded-3xl p-12 md:p-16 max-w-lg w-full text-center transition-all duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      >
        <div className="museum-glass-strong rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-8">
          <CheckCircle className="w-10 h-10" style={{ color: 'hsl(41,42%,74%)' }} />
        </div>

        <h1 className="font-heading italic text-3xl md:text-4xl mb-4" style={{ color: 'hsl(35,28%,95%)' }}>
          Thank you.
        </h1>

        <p className="font-body font-light text-sm leading-relaxed mb-2" style={{ color: 'hsl(35,12%,62%)' }}>
          Your order has been received and is being prepared with care.
        </p>
        <p className="font-body font-light text-sm leading-relaxed mb-8" style={{ color: 'hsl(35,12%,52%)' }}>
          A confirmation will arrive at your email shortly.
        </p>

        {sessionId && (
          <div className="museum-glass rounded-xl p-4 mb-8">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Package className="w-4 h-4" style={{ color: 'hsl(41,42%,74%)' }} />
              <span className="font-body text-xs tracking-wider uppercase" style={{ color: 'hsl(35,12%,62%)' }}>
                Reference
              </span>
            </div>
            <p className="font-body text-xs" style={{ color: 'hsl(35,12%,52%)' }}>
              {sessionId.slice(0, 24)}...
            </p>
          </div>
        )}

        <Link
          to="/"
          className="museum-glass-strong rounded-full px-8 py-3 font-body font-medium text-sm tracking-wider uppercase inline-flex items-center gap-2 transition-opacity hover:opacity-80"
          style={{ color: 'hsl(35,28%,95%)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Maison
        </Link>
      </div>
    </div>
  )
}
