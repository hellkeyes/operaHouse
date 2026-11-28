import showOneImg from '../assets/show11.jpg';
import showTwoImg from '../assets/show12.jpg';
import showThreeImg from '../assets/show13.jpg';

/* Opera show detail records (fictional seed data grounded in operahouse-frontend.md). */
export const showsContent = {
  labels: {
    backToSeason: 'Back to ongoing shows',
    formLabel: 'Form',
    languageLabel: 'Language',
    durationLabel: 'Running time',
    venueHeading: 'Venue & Performance Schedule',
    hallLabel: 'Performance space',
    capacityLabel: 'House capacity',
    scheduleLabel: 'Dates & curtain',
    doorsLabel: 'Doors & etiquette',
    castHeading: 'Cast & Musical Forces',
    orchestrationHeading: 'Orchestration & Score',
    bookingHeading: 'Reservations',
    reserveLabel: 'Reserve at the box office',
    exploreHallLabel: 'Inspect the hall',
  },
  notFound: {
    heading: 'Performance not found',
    message: 'This production is not listed on the current winter bill.',
    backLabel: 'Return to ongoing shows',
    backHref: '/#ongoing-shows',
  },
  items: [
    {
      id: 'chamber-of-ash',
      title: 'Chamber of Ash',
      composer: 'Anselm Dorr (1903)',
      operaForm: 'Tragic chamber opera in two acts',
      language: 'Sung in English with surtitles',
      duration: '1 hour 55 minutes, one interval',
      synopsis: [
        'When fire seals the winter wing of an isolated estate, two sisters remain behind to guard a ledger of old debts rather than flee across the river.',
        'Dorr strips the nineteenth-century orchestra down to low strings, bassoon, and harmonium—turning every whispered exchange into an aria of accusation, loyalty, and nerve.',
        'Rarely staged since its 1903 premiere, this revival restores the original chamber scoring for an intimate evening where every breath from the pit reaches the back tier.',
      ],
      image: {
        src: showOneImg,
        alt: 'Two figures in Chamber of Ash on the darkened Main Hall stage',
      },
      venue: {
        hallId: 'main-hall',
        name: 'The Main Hall',
        href: '/spaces#main-hall',
        capacity: '812 seats across three gilded horseshoe tiers',
        acousticNote:
          'Staged inside the house’s signature horseshoe room, with an open pit tuned for Dorr’s spare string and woodwind scoring.',
        dates: [
          { date: 'Sunday, 29 November 2026', time: '19:30' },
          { date: 'Wednesday, 2 December 2026', time: '19:30' },
          { date: 'Friday, 4 December 2026', time: '20:00' },
        ],
        doorsNote: 'Doors open thirty minutes before curtain. Latecomers are seated at the interval.',
      },
      cast: [
        { role: 'Clarissa, the elder sister', artist: 'Ines Callow', voice: 'Soprano' },
        { role: 'Maren, her companion', artist: 'Dr. Elly Keyes', voice: 'Mezzo-soprano' },
        { role: 'The Keeper of Keys', artist: 'Tobias Anwen', voice: 'Baritone' },
        { role: 'Conductor', artist: 'Henrik Solberg', voice: 'Guest Kapellmeister (fictional)' },
      ],
      orchestration:
        'Chamber strings, solo bassoon, clarinet in A, and harmonium from the restored 1903 house score.',
      reservationNote:
        'Online seat selection opens in Phase 3. Seats for the November and December performances are held in person at the Vesper box office desk.',
    },
    {
      id: 'requiem-for-a-glasshouse',
      title: 'Requiem for a Glasshouse',
      composer: 'Ottilie Frane (2025)',
      operaForm: 'Commissioned lyric opera in three scenes',
      language: 'Sung in Latin and English',
      duration: '1 hour 30 minutes, performed without interval',
      synopsis: [
        'As creditors gather at the gates of a family glassworks, the youngest daughter refuses the settlement that would silence her mother’s ledger.',
        'Ottilie Frane writes jagged, luminous vocal lines woven through a twelve-voice chorus—turning legal testimony, memory, and grief into a single unbroken arc.',
        'Written specifically for The Chapel Room’s stone acoustics, the premiere surrounds the audience with unadorned voices and glass-like percussion.',
      ],
      image: {
        src: showTwoImg,
        alt: 'Veiled ensemble scene from Requiem for a Glasshouse',
      },
      venue: {
        hallId: 'chapel-room',
        name: 'The Chapel Room',
        href: '/spaces#chapel-room',
        capacity: '180 seats within unplastered stone walls',
        acousticNote:
          'Former chapel masonry carries unamplified voices and choral polyphony with immediate clarity.',
        dates: [
          { date: 'Monday, 30 November 2026', time: '20:00' },
          { date: 'Thursday, 3 December 2026', time: '20:00' },
          { date: 'Saturday, 5 December 2026', time: '19:00' },
        ],
        doorsNote: 'Performed without interval. Doors open thirty minutes prior; no admission once the prelude begins.',
      },
      cast: [
        { role: 'Ada, the youngest daughter', artist: 'Ines Callow', voice: 'Soprano' },
        { role: 'The Creditor', artist: 'Rafe Okonedo', voice: 'Tenor' },
        { role: 'Chorus Leader', artist: 'Dr. Elly Keyes', voice: 'Mezzo-soprano' },
        { role: 'Ensemble', artist: 'The Vesper Chamber Chorus', voice: 'Twelve voices' },
      ],
      orchestration:
        'Twelve strings, celesta, harp, and tuned percussion from Ottilie Frane’s 2025 manuscript.',
      reservationNote:
        'Online seat selection opens in Phase 3. Chapel Room bench and gallery places may be requested at the house desk.',
    },
    {
      id: 'the-lantern-keeper',
      title: 'The Lantern Keeper',
      composer: 'Edmund Varro (1841)',
      operaForm: 'Romantic opera in three acts',
      language: 'Sung in English with surtitles',
      duration: '2 hours 25 minutes, two intervals',
      synopsis: [
        'Accused of extinguishing the harbour beacon during a winter gale, a lifelong watchman stands before the town council that once relied on his light.',
        'Varro’s 1841 score pairs sweeping ensembles with stark solo soliloquies—testing whether duty to a corrupt port outweighs loyalty to a vanished crew.',
        'Reconstructed leaf by leaf from fragments in the house archive, the production returns to the stage for the first time in nearly a century.',
      ],
      image: {
        src: showThreeImg,
        alt: 'Ensemble encircling the central protagonist in The Lantern Keeper',
      },
      venue: {
        hallId: 'lantern-studio',
        name: 'The Lantern Studio',
        href: '/spaces#lantern-studio',
        capacity: '60 seats in the original roof lantern tower',
        acousticNote:
          'Staged in intimate proximity inside the lantern tower, placing the audience feet away from the soloists and chamber pit.',
        dates: [
          { date: 'Wednesday, 2 December 2026', time: '19:30' },
          { date: 'Saturday, 12 December 2026', time: '19:30' },
          { date: 'Monday, 14 December 2026', time: '19:30' },
        ],
        doorsNote: 'Two short intervals. Tower stairs open thirty minutes before the first downbeat.',
      },
      cast: [
        { role: 'Tomas, the Lantern Keeper', artist: 'Tobias Anwen', voice: 'Baritone' },
        { role: 'The Port Magistrate', artist: 'Rafe Okonedo', voice: 'Tenor' },
        { role: 'The Witness', artist: 'Ines Callow', voice: 'Soprano' },
        { role: 'Chorus of the Watch', artist: 'The Vesper Studio Singers', voice: 'Octet' },
      ],
      orchestration:
        'Reduced 1841 romantic pit scoring: two horns, strings, oboe, and timpani from the reconstructed manuscript.',
      reservationNote:
        'Online seat selection opens in Phase 3. Limited Lantern Studio seating is allocated through the box office desk.',
    },
  ],
};
