/* Seating layouts, tier geometries, and UI labels (fictional seed data). */

function buildTierRows(tierId, rowConfigs) {
  return rowConfigs.map(({ row, count, aisleAfter }) => ({
    row,
    aisleAfter: aisleAfter ?? Math.floor(count / 2),
    seats: Array.from({ length: count }, (_, idx) => {
      const number = idx + 1;
      return {
        id: `${tierId}-${row}-${number}`,
        row,
        number,
        tierId,
      };
    }),
  }));
}

export const seatingContent = {
  maxSelection: 8,
  labels: {
    backToShow: 'Back to production',
    pageHeadingPrefix: 'Select seats',
    stageLabel: 'Stage & Orchestra Pit',
    dateStripLabel: 'Performance dates',
    tierOverviewLabel: 'Auditorium tiers',
    seatsAvailableUnit: 'available',
    legendAvailable: 'Available',
    legendSelected: 'Selected',
    legendReserved: 'Reserved',
    summaryHeading: 'Selected seats',
    emptySelection: 'Choose up to 8 seats from the plan.',
    maxReachedPrefix: 'Selection limit reached',
    clearAction: 'Clear selection',
    holdAction: 'Hold seats',
    heldConfirmationTitle: 'Seats held locally for preview',
    heldConfirmationBody:
      'Live seat locks and Razorpay checkout open in Phases 3 and 4. Your chosen seats are marked reserved for this session.',
    selectAnotherAction: 'Adjust selection',
    totalSeatsLabel: 'Seats',
    hallTotalSuffix: 'seats total',
  },
  halls: {
    'main-hall': {
      id: 'main-hall',
      name: 'The Main Hall',
      totalSeats: 812,
      architectureNote: 'Horseshoe auditorium across four tiers',
      isHorseshoe: true,
      tiers: [
        {
          id: 'stalls',
          name: 'Stalls',
          capacity: 380,
          note: 'Orchestra floor level facing the pit',
          curveStrength: 18,
          rows: buildTierRows('stalls', [
            { row: 'A', count: 20 },
            { row: 'B', count: 20 },
            { row: 'C', count: 20 },
            { row: 'D', count: 20 },
            { row: 'E', count: 24 },
            { row: 'F', count: 24 },
            { row: 'G', count: 24 },
            { row: 'H', count: 24 },
            { row: 'J', count: 24 },
            { row: 'K', count: 24 },
            { row: 'L', count: 26 },
            { row: 'M', count: 26 },
            { row: 'N', count: 26 },
            { row: 'O', count: 26 },
            { row: 'P', count: 26 },
            { row: 'Q', count: 26 },
          ]),
        },
        {
          id: 'dress-circle',
          name: 'Dress Circle',
          capacity: 200,
          note: 'First gilded horseshoe tier',
          curveStrength: 24,
          rows: buildTierRows('dress-circle', [
            { row: 'DA', count: 24 },
            { row: 'DB', count: 24 },
            { row: 'DC', count: 24 },
            { row: 'DD', count: 24 },
            { row: 'DE', count: 26 },
            { row: 'DF', count: 26 },
            { row: 'DG', count: 26 },
            { row: 'DH', count: 26 },
          ]),
        },
        {
          id: 'upper-circle',
          name: 'Upper Circle',
          capacity: 160,
          note: 'Second horseshoe tier',
          curveStrength: 26,
          rows: buildTierRows('upper-circle', [
            { row: 'UA', count: 18 },
            { row: 'UB', count: 18 },
            { row: 'UC', count: 18 },
            { row: 'UD', count: 18 },
            { row: 'UE', count: 22 },
            { row: 'UF', count: 22 },
            { row: 'UG', count: 22 },
            { row: 'UH', count: 22 },
          ]),
        },
        {
          id: 'gallery',
          name: 'Gallery',
          capacity: 72,
          note: 'Uppermost horseshoe gallery',
          curveStrength: 28,
          rows: buildTierRows('gallery', [
            { row: 'GA', count: 18 },
            { row: 'GB', count: 18 },
            { row: 'GC', count: 18 },
            { row: 'GD', count: 18 },
          ]),
        },
      ],
    },
    'chapel-room': {
      id: 'chapel-room',
      name: 'The Chapel Room',
      totalSeats: 180,
      architectureNote: 'One level, 12 rows of 15',
      isHorseshoe: false,
      tiers: [
        {
          id: 'nave',
          name: 'Main Level',
          capacity: 180,
          note: 'Stone nave seating on a single level',
          curveStrength: 0,
          rows: buildTierRows(
            'nave',
            ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M'].map((row) => ({
              row,
              count: 15,
              aisleAfter: 7,
            })),
          ),
        },
      ],
    },
    'lantern-studio': {
      id: 'lantern-studio',
      name: 'The Lantern Studio',
      totalSeats: 60,
      architectureNote: 'Flexible black box, 6 rows of 10',
      isHorseshoe: false,
      tiers: [
        {
          id: 'studio',
          name: 'Black Box',
          capacity: 60,
          note: 'Intimate 6-row studio bank',
          curveStrength: 0,
          rows: buildTierRows(
            'studio',
            ['A', 'B', 'C', 'D', 'E', 'F'].map((row) => ({
              row,
              count: 10,
              aisleAfter: 5,
            })),
          ),
        },
      ],
    },
  },
};

/* Deterministic fictional reserved seat IDs per show and date index. */
export function getSeededReservedSeats(hall, showId, dateIndex) {
  const reserved = new Set();
  const seedOffset =
    showId.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) + dateIndex * 11;

  hall.tiers.forEach((tier, tierIdx) => {
    tier.rows.forEach((rowObj, rowIdx) => {
      rowObj.seats.forEach((seat, seatIdx) => {
        const hash = (seedOffset + tierIdx * 17 + rowIdx * 23 + seatIdx * 7) % 19;
        if (hash === 0 || hash === 5 || (rowIdx < 3 && hash === 9)) {
          reserved.add(seat.id);
        }
      });
    });
  });

  return reserved;
}
