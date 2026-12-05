import { useEffect, useState } from 'react'
import { X, ArrowLeft, ArrowRight, Check } from 'lucide-react'

export default function EditorialModal({
  item,
  type, // 'thesis' | 'room'
  onClose,
  onNavigate,
  hasPrev,
  hasNext,
  onOpenWaitlist,
}) {
  const [showVisitForm, setShowVisitForm] = useState(false)
  const [visitorName, setVisitorName] = useState('')
  const [visitorEmail, setVisitorEmail] = useState('')
  const [moveInDate, setMoveInDate] = useState('May 2026')
  const [introNote, setIntroNote] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    setShowVisitForm(false)
    setSubmitted(false)
    setVisitorName('')
    setVisitorEmail('')
    setIntroNote('')
  }, [item?.id])

  useEffect(() => {
    if (!item) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft' && hasPrev) {
        onNavigate('prev')
      } else if (event.key === 'ArrowRight' && hasNext) {
        onNavigate('next')
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, onClose, onNavigate, hasPrev, hasNext])

  if (!item) return null

  const handleTourSubmit = (event) => {
    event.preventDefault()
    if (!visitorName.trim() || !visitorEmail.trim()) return
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
    >
      {/* Warm paper-dim backdrop */}
      <div
        className="fixed inset-0 bg-[#141312]/35 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="modal-panel relative z-10 w-full max-w-[680px] max-h-[88vh] overflow-y-auto px-6 py-7 sm:px-10 sm:py-9">
        {/* Top bar inside modal */}
        <div className="flex items-start justify-between gap-4 border-b border-[#ece8df] pb-5">
          <div className="flex items-baseline gap-4 sm:gap-5">
            <span className="font-editorial italic text-[28px] sm:text-[32px] leading-none text-[#b94a17] select-none shrink-0">
              {item.id}
            </span>
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-[#76726a]">
                {type === 'room' ? item.neighborhood : item.category}
              </p>
              <h2
                id="modal-heading"
                className="mt-1 text-[21px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[#141312] leading-snug"
              >
                {item.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-[#76726a] hover:bg-[#f4f1ea] hover:text-[#141312] transition-colors cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Body Content */}
        <div className="mt-6 space-y-6">
          <p className="text-[15.5px] leading-[1.68] text-[#3e3c38]">
            {item.summary}
          </p>

          {type === 'thesis' && item.details && (
            <>
              <div className="rounded-2xl bg-[#f9f8f4] border border-[#ece8df] p-5 sm:p-6">
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.06em] text-[#76726a]">
                  {item.details.subtitle}
                </h3>
                <div className="mt-4 space-y-4">
                  {item.details.points.map((point) => (
                    <div key={point.label} className="grid sm:grid-cols-[175px_1fr] gap-1 sm:gap-4">
                      <span className="text-[14px] font-medium text-[#141312]">
                        {point.label}
                      </span>
                      <span className="text-[14px] leading-[1.6] text-[#4c4943]">
                        {point.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-[13.5px] text-[#76726a] border-l-2 border-[#b94a17]/40 pl-3.5">
                {item.details.note}
              </p>
            </>
          )}

          {type === 'room' && (
            <>
              {/* Monthly Cost Breakdown Table */}
              <div className="grid grid-cols-3 gap-3 rounded-2xl bg-[#f9f8f4] border border-[#ece8df] p-4 sm:p-5">
                <div>
                  <span className="block text-[11.5px] uppercase tracking-[0.06em] text-[#76726a]">
                    Monthly rent
                  </span>
                  <span className="mt-1 block text-[18px] font-semibold text-[#141312] tracking-tight">
                    {item.monthlyRent}
                  </span>
                </div>
                <div>
                  <span className="block text-[11.5px] uppercase tracking-[0.06em] text-[#76726a]">
                    Est. utilities
                  </span>
                  <span className="mt-1 block text-[18px] font-semibold text-[#141312] tracking-tight">
                    {item.utilitiesAvg}
                  </span>
                </div>
                <div>
                  <span className="block text-[11.5px] uppercase tracking-[0.06em] text-[#76726a]">
                    Refundable deposit
                  </span>
                  <span className="mt-1 block text-[18px] font-semibold text-[#141312] tracking-tight">
                    {item.deposit}
                  </span>
                </div>
              </div>

              {/* Flatmates & Room Specs */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-[13px] font-semibold text-[#141312]">
                    Current household
                  </h3>
                  <p className="mt-1 text-[14.5px] text-[#4c4943]">
                    {item.flatmates}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-2 border-t border-[#ece8df]">
                  <div className="text-[13.5px]">
                    <span className="text-[#76726a]">Room: </span>
                    <span className="text-[#141312] font-medium">{item.roomSpecs.size}</span>
                  </div>
                  <div className="text-[13.5px]">
                    <span className="text-[#76726a]">Bath: </span>
                    <span className="text-[#141312] font-medium">{item.roomSpecs.bath}</span>
                  </div>
                  <div className="text-[13.5px]">
                    <span className="text-[#76726a]">Lease: </span>
                    <span className="text-[#141312] font-medium">{item.roomSpecs.lease}</span>
                  </div>
                  <div className="text-[13.5px]">
                    <span className="text-[#76726a]">Transit: </span>
                    <span className="text-[#141312] font-medium">{item.roomSpecs.commute}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#ece8df]">
                  <h3 className="text-[13px] font-semibold text-[#141312]">
                    House rhythm & agreements
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {item.houseRhythm.map((rule) => (
                      <li key={rule} className="flex items-start gap-2.5 text-[14px] text-[#4c4943]">
                        <span className="mt-[7px] h-1 w-1 rounded-full bg-[#b94a17] shrink-0" />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Interactive Visit / Intro Form */}
              {showVisitForm && !submitted && (
                <form
                  onSubmit={handleTourSubmit}
                  className="rounded-2xl bg-[#f9f8f4] border border-[#e3dfd6] p-5 space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-[14px] font-semibold text-[#141312]">
                      Introduce yourself to the flatmates
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowVisitForm(false)}
                      className="text-[12.5px] text-[#76726a] hover:text-[#141312] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[12px] text-[#6a665f] mb-1">
                        Your name
                      </label>
                      <input
                        type="text"
                        required
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="Rohan Kulkarni"
                        className="w-full rounded-lg border border-[#dedad0] bg-white px-3 py-2 text-[14px] text-[#141312] placeholder:text-[#a6a29a] focus:border-[#b94a17] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[12px] text-[#6a665f] mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={visitorEmail}
                        onChange={(e) => setVisitorEmail(e.target.value)}
                        placeholder="rohan@example.com"
                        className="w-full rounded-lg border border-[#dedad0] bg-white px-3 py-2 text-[14px] text-[#141312] placeholder:text-[#a6a29a] focus:border-[#b94a17] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[12px] text-[#6a665f] mb-1">
                      Target move-in
                    </label>
                    <input
                      type="text"
                      value={moveInDate}
                      onChange={(e) => setMoveInDate(e.target.value)}
                      className="w-full rounded-lg border border-[#dedad0] bg-white px-3 py-2 text-[14px] text-[#141312] focus:border-[#b94a17] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] text-[#6a665f] mb-1">
                      A quick note (work schedule, routine, questions)
                    </label>
                    <textarea
                      rows={3}
                      value={introNote}
                      onChange={(e) => setIntroNote(e.target.value)}
                      placeholder="I work in product nearby, usually out at the office Tue–Thu, cook dinner most nights..."
                      className="w-full rounded-lg border border-[#dedad0] bg-white px-3 py-2 text-[14px] text-[#141312] placeholder:text-[#a6a29a] focus:border-[#b94a17] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[12px] text-[#76726a]">
                      Zero broker fee · Direct flatmate intro
                    </span>
                    <button
                      type="submit"
                      className="rounded-full bg-[#141312] px-4 py-2 text-[13.5px] font-medium text-white hover:bg-[#2c2a27] transition-colors cursor-pointer"
                    >
                      Send intro note
                    </button>
                  </div>
                </form>
              )}

              {submitted && (
                <div className="rounded-2xl bg-[#f4f7f2] border border-[#d6e2cf] p-4 flex items-start gap-3">
                  <div className="mt-0.5 rounded-full bg-[#2f5e2e] p-1 text-white shrink-0">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-[#141312]">
                      Intro note saved for {item.id}
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#4c4943]">
                      Thanks, {visitorName}. Your move-in note for {moveInDate} is ready—we&apos;ll send a walkthrough confirmation to {visitorEmail}.
                    </p>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer navigation & primary CTA */}
        <div className="mt-8 pt-5 border-t border-[#ece8df] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => onNavigate('prev')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e0d7] px-3 py-1.5 text-[13px] font-medium text-[#3e3c38] hover:border-[#c8c3b8] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={() => onNavigate('next')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e0d7] px-3 py-1.5 text-[13px] font-medium text-[#3e3c38] hover:border-[#c8c3b8] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {type === 'room' ? (
            !showVisitForm && !submitted && (
              <button
                type="button"
                onClick={() => setShowVisitForm(true)}
                className="rounded-full bg-[#141312] px-5 py-2 text-[13.5px] font-medium text-white hover:bg-[#2a2825] transition-colors cursor-pointer"
              >
                Request a walkthrough
              </button>
            )
          ) : (
            <button
              type="button"
              onClick={() => {
                onClose()
                onOpenWaitlist()
              }}
              className="rounded-full bg-[#141312] px-5 py-2 text-[13.5px] font-medium text-white hover:bg-[#2a2825] transition-colors cursor-pointer"
            >
              Get early access
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
