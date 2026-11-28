import mainHallImg from '../assets/ddc0d9f016fe6a08f9530e816e91cf62.jpg';
import chapelRoomImg from '../assets/Opera.jpg';
import lanternStudioImg from '../assets/download (6).jpg';

/* Spaces & House History page copy and seed data (fictional, from operahouse-frontend.md). */
export const spacesContent = {
  pageTitle: 'Spaces & History — The Vesper Opera House',
  history: {
    heading: 'A house kept since 1789',
    lead: 'The Vesper Opera House has presented opera in the same hall for over two centuries. Built by a subscription of local families who wanted a stage worthy of the works they loved, it has remained an independent institution ever since, answerable to no state or corporation.',
    commitmentsHeading: 'Three commitments',
    commitments: [
      {
        title: 'Repertoire and new work',
        body: 'We stage new works beside the repertoire that has survived them.',
      },
      {
        title: 'Trained under one roof',
        body: 'We train our singers, technicians, and designers in-house, under the same roof where they perform.',
      },
      {
        title: 'Restored, not replaced',
        body: 'We keep the building itself as it was built, restoring rather than replacing.',
      },
    ],
    marginalia: [
      {
        label: 'Founded',
        value: 'MDCCLXXXIX (1789) by the Vesper Society',
      },
      {
        label: 'Artistic Director',
        value: 'Dr. Helena Marr',
      },
      {
        label: 'The Archive',
        value: 'Programmes, scores, and correspondence of every season since 1789. Visitors may request access by appointment.',
      },
    ],
  },
  stagesHeading: 'Three stages',
  stages: [
    {
      id: 'main-hall',
      name: 'The Main Hall',
      capacity: '812 seats',
      character: 'Horseshoe auditorium, three gilded tiers, the house’s signature room.',
      detail:
        'Built with the original 1789 subscription, the Main Hall carries full orchestral repertoire and large-scale revivals across three shallow tiers.',
      image: {
        src: mainHallImg,
        alt: 'Three gilded tiers and candlelit boxes inside The Main Hall',
      },
      align: 'left',
      actionLabel: 'Ongoing shows',
      href: '/#ongoing-shows',
    },
    {
      id: 'chapel-room',
      name: 'The Chapel Room',
      capacity: '180 seats',
      character: 'Former chapel, stone walls, chamber opera and recitals.',
      detail:
        'Unplastered masonry gives the former chapel a dry, immediate acoustic suited to chamber ensembles, recitals, and intimate vocal works.',
      image: {
        src: chapelRoomImg,
        alt: 'The Chapel Room auditorium and orchestra pit',
      },
      align: 'right',
      actionLabel: 'Ongoing shows',
      href: '/#ongoing-shows',
    },
    {
      id: 'lantern-studio',
      name: 'The Lantern Studio',
      capacity: '60 seats',
      character: 'Black box in the old lantern tower, workshops and new works.',
      detail:
        'Set high in the original roof lantern, the studio hosts commissioned premieres, late rehearsals, and staged readings with flexible seating.',
      image: {
        src: lanternStudioImg,
        alt: 'The Lantern Studio intimate timber-and-curved hall',
      },
      align: 'left',
      actionLabel: 'Ongoing shows',
      href: '/#ongoing-shows',
    },
  ],
};
