export const THESIS_CARDS = [
  {
    id: 'H1',
    category: 'Matching',
    title: 'Compatibility comes from habits, not hobbies',
    summary:
      'Most flatmate searches start with photos and a vague bio, then fall apart three weeks after move-in over dishes, midnight calls, or guests. Homigo starts with the practical things people actually argue about: sleep schedules, kitchen habits, cleanliness standards, work-from-home hours, and notice expectations before anyone signs.',
    details: {
      subtitle: 'How our household rhythm check works',
      points: [
        {
          label: 'Schedule overlap',
          text: 'Compare wake times, quiet hours, and weekday desk usage so night owls and early risers do not get paired by accident.',
        },
        {
          label: 'Shared space expectations',
          text: 'Clear upfront agreement on cleaning rotations, shared pantry staples, and weekend visitors—written down before move-in.',
        },
        {
          label: 'Zero blind cold-calls',
          text: 'Every intro starts with verified work or study context and a 15-minute video or coffee walkthrough with the current flatmates.',
        },
      ],
      note: 'Built for people sharing a real home for 6 to 24 months, not short-term crash pads.',
    },
  },
  {
    id: 'H2',
    category: 'Pricing',
    title: 'One transparent monthly number, zero broker fee',
    summary:
      'Renting a room usually comes with surprise maintenance charges, locked-in deposits, and a full month paid to a middleman who disappears after handing over the keys. Every Homigo listing breaks down base rent, average utilities, refundable deposit, and move-out terms on a single line before you ever book a visit.',
    details: {
      subtitle: 'What you see on every listing',
      points: [
        {
          label: 'Direct landlord & tenant leases',
          text: 'Standardized, plain-English agreements with zero brokerage commissions for incoming flatmates.',
        },
        {
          label: 'Shared bill ledger',
          text: 'Electricity, fiber internet, water, and house help are split automatically each month with receipts attached.',
        },
        {
          label: 'Protected deposit return',
          text: 'Move-in condition photos are timestamped on day one so there are no vague deductions when you leave.',
        },
      ],
      note: 'Average renter saves 1.1 months of rent in upfront fees compared to traditional city brokers.',
    },
  },
  {
    id: 'H3',
    category: 'Turnover',
    title: 'Leave cleanly when life changes',
    summary:
      'People switch jobs, move cities, or decide to live with a partner. In a normal shared lease, one person leaving triggers frantic Facebook posts or awkward rent shortfalls for everyone else. Homigo lets departing flatmates hand off their room through a pre-vetted queue while keeping the remaining housemates in full control of who joins.',
    details: {
      subtitle: 'Built-in replacement workflow',
      points: [
        {
          label: '30-day clean handoff',
          text: 'Give notice in one click and let matched candidates apply directly to the remaining housemates.',
        },
        {
          label: 'Housemate veto stays intact',
          text: 'Nobody moves into the flat without sign-off from the people already living there.',
        },
        {
          label: 'Instant deposit transfer',
          text: 'Once the incoming flatmate clears check-in inspection, your deposit settles back to your account within 48 hours.',
        },
      ],
      note: 'No chasing ex-flatmates for prorated utility bills or replacement keys.',
    },
  },
  {
    id: 'H4',
    category: 'Verification',
    title: 'Real flats checked by people, not scraped feeds',
    summary:
      'Half the listings on classifieds are outdated bait posts or dark rooms shot with wide-angle lenses. Before a room goes live on Homigo, someone walks the flat, checks water pressure and broadband speed, verifies the leaseholder, and confirms the room is actually available on the stated date.',
    details: {
      subtitle: 'Before any room goes live',
      points: [
        {
          label: 'Unedited daylight photos',
          text: 'True room dimensions, closet space, and natural light conditions—plus an honest note on street noise.',
        },
        {
          label: 'Speed & utility test',
          text: 'Actual upload/download speeds and backup power coverage listed for anyone working remotely.',
        },
        {
          label: 'Identity & lease check',
          text: 'Verified government ID and active lease authorization before a listing can accept tour requests.',
        },
      ],
      note: 'Listings automatically expire after 14 days without host confirmation.',
    },
  },
];

export const ROOM_LISTINGS = [
  {
    id: 'R1',
    neighborhood: 'Indiranagar · 12th Main',
    title: 'Sunny corner bedroom in a quiet 3BHK',
    moveIn: 'Available May 1',
    monthlyRent: '₹22,500',
    utilitiesAvg: '₹2,400',
    deposit: '₹45,000',
    flatmates: 'Living with Aarav (product designer, 27) and Meera (architect, 26)',
    summary:
      'South-facing room with an attached balcony, built-in wardrobe, and space for a proper 140cm work desk. The apartment sits on a tree-lined residential lane five minutes from the metro, with a shared cook on weekday mornings and fast fiber already installed.',
    houseRhythm: [
      'Quiet hours after 11:30 PM on weeknights',
      'Shared morning cook (included in the ₹2,400 utility estimate)',
      'Non-smoking indoors; occasional weekend dinners welcome',
      '200 Mbps fiber + inverter backup for desk setups',
    ],
    roomSpecs: {
      size: '145 sq ft + private balcony',
      bath: 'Attached bathroom',
      lease: '11-month standard term, 30-day replacement notice',
      commute: '6 min walk to Indiranagar Metro',
    },
  },
  {
    id: 'R2',
    neighborhood: 'Koramangala · 4th Block',
    title: 'Quiet rear bedroom off a shared garden terrace',
    moveIn: 'Available May 10',
    monthlyRent: '₹19,000',
    utilitiesAvg: '₹1,900',
    deposit: '₹38,000',
    flatmates: 'Living with Kabir (backend engineer, 25) and Siddharth (writer, 28)',
    summary:
      'Set back from the main road so you do not hear traffic during calls. Comes semi-furnished with a solid wood bed frame, mattress, and blackout curtains, plus a spacious common living room and full kitchen with an oven and espresso setup.',
    houseRhythm: [
      'Both current flatmates work hybrid schedules (home 3 days/week)',
      'Weekly deep clean every Saturday morning',
      'Vegetarian/pescatarian kitchen preferred for shared cookware',
      'Covered two-wheeler parking included downstairs',
    ],
    roomSpecs: {
      size: '130 sq ft',
      bath: 'Dedicated bathroom across the hall',
      lease: '6-month minimum, renewable',
      commute: '4 min walk to Sony World junction',
    },
  },
  {
    id: 'R3',
    neighborhood: 'HSR Layout · Sector 2',
    title: 'Top-floor master room with dedicated study nook',
    moveIn: 'Available June 1',
    monthlyRent: '₹24,000',
    utilitiesAvg: '₹2,200',
    deposit: '₹48,000',
    flatmates: 'Living with Nisha (climate researcher, 29)',
    summary:
      'Only two bedrooms across a 1,350 sq ft floor, so the flat feels calm and uncrowded. Large windows on two sides, plenty of bookshelf storage, and a sunlit dining table looking out onto Agara Lake greenery.',
    houseRhythm: [
      'Early risers (6:30–7:30 AM); calm, low-key weekday evenings',
      'One friendly senior indie dog lives in the house',
      'Groceries and essentials tracked on a shared Splitwise sheet',
      'Full automatic washing machine and solar hot water',
    ],
    roomSpecs: {
      size: '175 sq ft + study alcove',
      bath: 'En-suite bathroom',
      lease: '11-month lease directly with owner',
      commute: '10 min cycle to HSR 27th Main cafes & coworking',
    },
  },
];
