import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { THESIS_CARDS, ROOM_LISTINGS } from './data/homigoData'
import EditorialModal from './components/EditorialModal'
import WaitlistModal from './components/WaitlistModal'

function EditorialCard({ indexLabel, title, summary, metaRight, onClick }) {
  return (
    <article
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick()
        }
      }}
      tabIndex={0}
      role="button"
      className="editorial-card group cursor-pointer px-6 py-6 sm:px-10 sm:py-8 focus:outline-none focus:ring-2 focus:ring-[#b94a17]/35"
    >
      <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-8">
        <div className="sm:w-16 shrink-0 pt-0.5">
          <span className="font-editorial italic text-[28px] sm:text-[32px] leading-none text-[#b94a17] select-none">
            {indexLabel}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="text-[19px] sm:text-[21px] font-semibold tracking-[-0.018em] text-[#141312] leading-snug">
              {title}
            </h2>
            {metaRight && (
              <span className="text-[13px] font-medium text-[#76726a] tabular-nums">
                {metaRight}
              </span>
            )}
          </div>

          <p className="mt-2.5 text-[15px] sm:text-[15.5px] leading-[1.68] text-[#3e3c38]">
            {summary}
          </p>

          <div className="mt-4 flex items-center gap-1.5 text-[13px] font-medium text-[#76726a] group-hover:text-[#b94a17] transition-colors">
            <span>Open details</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [activeTab, setActiveTab] = useState('all') // 'all' | 'thesis' | 'rooms'
  const [selectedModal, setSelectedModal] = useState(null) // { type: 'thesis' | 'room', id: string }
  const [waitlistOpen, setWaitlistOpen] = useState(false)

  const modalState = useMemo(() => {
    if (!selectedModal) return null
    const list = selectedModal.type === 'thesis' ? THESIS_CARDS : ROOM_LISTINGS
    const index = list.findIndex((entry) => entry.id === selectedModal.id)
    if (index === -1) return null
    return {
      item: list[index],
      type: selectedModal.type,
      index,
      list,
    }
  }, [selectedModal])

  const handleNavigateModal = (direction) => {
    if (!modalState) return
    const nextIndex = direction === 'prev' ? modalState.index - 1 : modalState.index + 1
    if (nextIndex < 0 || nextIndex >= modalState.list.length) return
    setSelectedModal({
      type: modalState.type,
      id: modalState.list[nextIndex].id,
    })
  }

  return (
    <div className="min-h-screen bg-[#f9f8f4] text-[#141312]">
      {/* Header */}
      <header className="border-b border-[#ece8df] bg-[#f9f8f4]/90 backdrop-blur-sm sticky top-0 z-30">
        <div className="mx-auto flex max-w-[900px] items-center justify-between px-5 sm:px-8 h-16">
          <a
            href="#top"
            className="inline-flex items-baseline gap-2 text-[18px] font-semibold tracking-[-0.02em] text-[#141312]"
          >
            <span>Homigo</span>
            <span className="font-editorial italic text-[17px] font-normal text-[#b94a17]">
              Bengaluru
            </span>
          </a>

          <nav className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={() => {
                setActiveTab('thesis')
                document.getElementById('cards-section')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`text-[13.5px] font-medium transition-colors cursor-pointer ${
                activeTab === 'thesis'
                  ? 'text-[#141312]'
                  : 'text-[#6e6a62] hover:text-[#141312]'
              }`}
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('rooms')
                document.getElementById('cards-section')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`text-[13.5px] font-medium transition-colors cursor-pointer ${
                activeTab === 'rooms'
                  ? 'text-[#141312]'
                  : 'text-[#6e6a62] hover:text-[#141312]'
              }`}
            >
              Open rooms
            </button>
            <button
              type="button"
              onClick={() => setWaitlistOpen(true)}
              className="rounded-full bg-[#141312] px-4 py-1.5 text-[13px] font-medium text-white hover:bg-[#2a2825] transition-colors cursor-pointer"
            >
              Join waitlist
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main id="top" className="mx-auto max-w-[900px] px-5 sm:px-8 pt-12 sm:pt-16 pb-24">
        {/* Editorial Introduction */}
        <section className="max-w-[700px]">
          <p className="text-[12.5px] font-medium uppercase tracking-[0.09em] text-[#b94a17]">
            Shared Housing · Zero Brokerage
          </p>
          <h1 className="mt-3 text-[32px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-[1.12] text-[#141312]">
            Find a room and flatmates you actually want to live with.
          </h1>
          <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.65] text-[#45433e]">
            Homigo replaces broker WhatsApp groups and guesswork leases with verified flats, habit-based flatmate matching, and one clear monthly bill. Click any card below to inspect the details.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedModal({ type: 'room', id: ROOM_LISTINGS[0].id })}
              className="rounded-full bg-[#141312] px-5 py-2.5 text-[13.5px] font-medium text-white hover:bg-[#2a2825] transition-colors cursor-pointer"
            >
              Inspect a sample room
            </button>
            <button
              type="button"
              onClick={() => setWaitlistOpen(true)}
              className="rounded-full border border-[#dbd6cb] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#141312] hover:border-[#b5afa2] transition-colors cursor-pointer"
            >
              List an open room
            </button>
          </div>
        </section>

        {/* Quiet Filter Tabs */}
        <div
          id="cards-section"
          className="mt-12 sm:mt-14 border-b border-[#e8e4da] flex items-center gap-6"
        >
          {[
            { key: 'all', label: 'Everything' },
            { key: 'thesis', label: `How Homigo works (${THESIS_CARDS.length})` },
            { key: 'rooms', label: `Open rooms (${ROOM_LISTINGS.length})` },
          ].map((tab) => {
            const active = activeTab === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`pb-3 text-[13.5px] font-medium transition-colors border-b-2 -mb-px cursor-pointer ${
                  active
                    ? 'border-[#b94a17] text-[#141312]'
                    : 'border-transparent text-[#76726a] hover:text-[#141312]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Thesis Cards Section */}
        {(activeTab === 'all' || activeTab === 'thesis') && (
          <section className="mt-8 space-y-5" aria-label="How Homigo works">
            {activeTab === 'all' && (
              <p className="text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#76726a]">
                Principles
              </p>
            )}
            {THESIS_CARDS.map((card) => (
              <EditorialCard
                key={card.id}
                indexLabel={card.id}
                title={card.title}
                summary={card.summary}
                metaRight={card.category}
                onClick={() => setSelectedModal({ type: 'thesis', id: card.id })}
              />
            ))}
          </section>
        )}

        {/* Room Listings Section */}
        {(activeTab === 'all' || activeTab === 'rooms') && (
          <section
            className={`${activeTab === 'all' ? 'mt-14' : 'mt-8'} space-y-5`}
            aria-label="Available rooms"
          >
            {activeTab === 'all' && (
              <div className="flex items-baseline justify-between">
                <p className="text-[12.5px] font-medium uppercase tracking-[0.08em] text-[#76726a]">
                  Verified rooms this week
                </p>
                <span className="text-[12.5px] text-[#76726a]">
                  Click a room to view lease &amp; request a walkthrough
                </span>
              </div>
            )}
            {ROOM_LISTINGS.map((room) => (
              <EditorialCard
                key={room.id}
                indexLabel={room.id}
                title={room.title}
                summary={`${room.flatmates}. ${room.summary}`}
                metaRight={`${room.monthlyRent}/mo · ${room.neighborhood}`}
                onClick={() => setSelectedModal({ type: 'room', id: room.id })}
              />
            ))}
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#ece8df] py-8">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[#76726a]">
          <span>Homigo · Direct flatmate matching in Bengaluru</span>
          <span>Zero brokerage · Verified leases · Clean handoffs</span>
        </div>
      </footer>

      {/* Detail Modal for Cards & Rooms */}
      <EditorialModal
        item={modalState?.item ?? null}
        type={modalState?.type ?? 'thesis'}
        onClose={() => setSelectedModal(null)}
        onNavigate={handleNavigateModal}
        hasPrev={modalState ? modalState.index > 0 : false}
        hasNext={modalState ? modalState.index < modalState.list.length - 1 : false}
        onOpenWaitlist={() => setWaitlistOpen(true)}
      />

      {/* Join Waitlist / List a Room Modal */}
      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
      />
    </div>
  )
}
