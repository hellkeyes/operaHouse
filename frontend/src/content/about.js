import gildedBoxesImg from '../assets/949d1924c9593f35973f2b54c566dd8c.jpg';

/* About page copy and seed data (fictional; 1789 charter, Dr. Elly Keyes & restoration details are placeholders). */
export const aboutContent = {
  pageTitle: 'About — The Vesper Opera House',
  hero: {
    titleLines: ['About the Vesper', 'Opera House'],
    fact: 'Established 1789 · Independent since its opening curtain.',
    backdrop: {
      src: gildedBoxesImg,
      alt: 'Three candlelit gilded tiers and painted ceiling inside The Vesper Opera House',
    },
  },
  founding: {
    ariaLabel: 'History of The Vesper Opera House',
    paragraphs: [
      'Founded in 1789 by a civic charter of musicians, stage architects, and townspeople, The Vesper Opera House still presents every season inside its original stone walls. Its governing trust continues to keep the house free of state or corporate control.',
      'Artistic leadership sets each season on its own terms, sustained by patrons, season members, and nightly ticket sales. Across three rooms, the company places newly commissioned scores beside nineteenth-century repertoire restored from surviving manuscripts.',
      'Singers, technicians, and designers train inside the building alongside the standing company, while craftsmen repair original timber, plaster, and gilt rather than replace them.',
    ],
  },
  pillarsHeading: 'The house and its craft',
  pillars: [
    {
      title: 'The house',
      body: 'The Main Hall is a horseshoe auditorium of 812 seats across three gilded tiers. The Chapel Room, with 180 seats, was once the chapel of the old foundation, its stone walls suited to chamber opera and recital. The Lantern Studio, with 60 seats, sits in the lantern tower for workshops and new work.',
      action: {
        label: 'Explore the three stages',
        href: '/spaces',
      },
    },
    {
      title: 'The repertoire',
      body: 'We stage new work beside the repertoire that has survived the test of time. This season we restored the reconstructed score of The Lantern Keeper, Edmund Varro’s 1841 opera, for the Main Hall, and commissioned Requiem for a Glasshouse from Ottilie Frane for the Lantern Studio.',
    },
    {
      title: 'Training',
      body: 'Our singers, technicians, and designers train in the house, under the same roof where they perform. Students work alongside the company, so learning happens on the stage they will one day play.',
    },
    {
      title: 'Restoration',
      body: 'We keep the building as it was built. Restoration work follows original drawings and materials wherever they survive. We would rather repair a gilded tier than replace it.',
    },
  ],
  leadership: {
    heading: 'Leadership',
    name: 'Dr. Elly Keyes',
    role: 'Artistic Director',
    bio: 'A mezzo-soprano who spent much of her career in the Main Hall, she now shapes the season.',
  },
};
