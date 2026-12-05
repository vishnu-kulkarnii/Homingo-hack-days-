import { useEffect, useState } from 'react'
import { X, Check } from 'lucide-react'

export default function WaitlistModal({ isOpen, onClose }) {
  const [role, setRole] = useState('looking') // 'looking' | 'listing'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [neighborhood, setNeighborhood] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  const resetAndClose = () => {
    setSubmitted(false)
    setName('')
    setEmail('')
    setNeighborhood('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-heading"
    >
      <div
        className="fixed inset-0 bg-[#141312]/35 backdrop-blur-[2px]"
        onClick={resetAndClose}
      />

      <div className="modal-panel relative z-10 w-full max-w-[520px] px-6 py-7 sm:px-9 sm:py-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#ece8df] pb-4">
          <div className="flex items-baseline gap-3.5">
            <span className="font-editorial italic text-[26px] leading-none text-[#b94a17] select-none">
              H0
            </span>
            <div>
              <p className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#76726a]">
                Bengaluru Beta
              </p>
              <h2
                id="waitlist-heading"
                className="mt-0.5 text-[20px] font-semibold tracking-[-0.02em] text-[#141312]"
              >
                Join Homigo
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-[#76726a] hover:bg-[#f4f1ea] hover:text-[#141312] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {submitted ? (
          <div className="mt-6 space-y-5">
            <div className="rounded-2xl bg-[#f4f7f2] border border-[#d6e2cf] p-5 flex items-start gap-3">
              <div className="mt-0.5 rounded-full bg-[#2f5e2e] p-1 text-white shrink-0">
                <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
              </div>
              <div>
                <p className="text-[14.5px] font-medium text-[#141312]">
                  You&apos;re on the list, {name}.
                </p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#4c4943]">
                  {role === 'looking'
                    ? `We will send verified room openings${neighborhood ? ` around ${neighborhood}` : ''} to ${email} every Thursday morning.`
                    : `Our verification team will reach out to ${email} within 24 hours to schedule a quick flat walkthrough.`}
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-full bg-[#141312] px-5 py-2 text-[13.5px] font-medium text-white hover:bg-[#2a2825] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <p className="text-[14.5px] leading-[1.6] text-[#4c4943]">
              We onboard households in weekly batches so every room stays current and every intro gets a real reply.
            </p>

            {/* Simple underline-style toggle */}
            <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#f5f3ed] p-1">
              <button
                type="button"
                onClick={() => setRole('looking')}
                className={`rounded-lg py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                  role === 'looking'
                    ? 'bg-white text-[#141312] shadow-xs'
                    : 'text-[#6a665f] hover:text-[#141312]'
                }`}
              >
                Looking for a room
              </button>
              <button
                type="button"
                onClick={() => setRole('listing')}
                className={`rounded-lg py-2 text-[13.5px] font-medium transition-colors cursor-pointer ${
                  role === 'listing'
                    ? 'bg-white text-[#141312] shadow-xs'
                    : 'text-[#6a665f] hover:text-[#141312]'
                }`}
              >
                Listing a room
              </button>
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#4c4943] mb-1.5">
                Full name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ananya Deshmukh"
                className="w-full rounded-xl border border-[#dedad0] bg-[#fcfbf9] px-3.5 py-2.5 text-[14px] text-[#141312] placeholder:text-[#a6a29a] focus:border-[#b94a17] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#4c4943] mb-1.5">
                Email address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ananya@company.com"
                className="w-full rounded-xl border border-[#dedad0] bg-[#fcfbf9] px-3.5 py-2.5 text-[14px] text-[#141312] placeholder:text-[#a6a29a] focus:border-[#b94a17] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-medium text-[#4c4943] mb-1.5">
                {role === 'looking' ? 'Preferred neighborhoods' : 'Flat neighborhood'}
              </label>
              <input
                type="text"
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="Indiranagar, Koramangala, HSR"
                className="w-full rounded-xl border border-[#dedad0] bg-[#fcfbf9] px-3.5 py-2.5 text-[14px] text-[#141312] placeholder:text-[#a6a29a] focus:border-[#b94a17] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-between gap-4">
              <span className="text-[12px] text-[#76726a]">
                No spam, no broker calls.
              </span>
              <button
                type="submit"
                className="rounded-full bg-[#141312] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#2a2825] transition-colors cursor-pointer"
              >
                {role === 'looking' ? 'Join waitlist' : 'Request listing check'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
