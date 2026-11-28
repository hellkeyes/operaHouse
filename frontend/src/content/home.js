import crimsonCurtainsImg from '../assets/hero.jpg';
import grandFoyerImg from '../assets/99b027b5a36cdc6aaf2e01369cd6c7de.jpg';
import showOneImg from '../assets/show11.jpg';
import showTwoImg from '../assets/show12.jpg';
import showThreeImg from '../assets/show13.jpg';
import auditoriumPatronsImg from '../assets/ridrigao_viaja.jpg';
import newsletterCeilingImg from '../assets/news.jpg';

/* Home page copy and seed data (fictional, grounded in operahouse-frontend.md). */
export const homeContent = {
  hero: {
    titleLines: ['The Vesper', 'Opera House'],
    fact: 'Season MMXXVI · Independent since 1789. An enduring home for extraordinary voices, timeless compositions, and stories that transcend generations.',
    primaryAction: {
      label: 'Season programme',
      href: '#ongoing-shows',
    },
    backdrop: {
      src: crimsonCurtainsImg,
      alt: 'Crimson velvet proscenium curtains framing a dimly lit stage at The Vesper Opera House',
    },
  },
  houseNote: {
    heading: 'Two centuries in the same hall',
    paragraphs: [
      'Built in 1789 by a subscription of local families, The Vesper Opera House remains independent of state or commerce.',
      'New works stand beside older repertoire, while singers, technicians, and designers still learn their craft beneath this roof.',
    ],
    invitation: 'The winter season is now open across our three rooms.',
    actions: {
      primary: {
        label: 'View ongoing shows',
        href: '#ongoing-shows',
      },
      secondary: {
        label: 'History & spaces',
        href: '/spaces',
      },
    },
    archImage: {
      src: grandFoyerImg,
      alt: 'Vaulted stone arches, marble staircase, and brass candelabra inside The Vesper Opera House',
    },
  },
  ongoingShows: {
    /* Fictional show entries for this month's bill; descriptions cover premise, not staging photos. */
    items: [
      {
        id: 'chamber-of-ash',
        title: 'Chamber of Ash',
        composer: 'Anselm Dorr (1903)',
        date: '29 Nov 2026',
        time: '19:30',
        space: 'The Main Hall',
        description:
          'Anselm Dorr’s rarely staged 1903 chamber tragedy follows two survivors bound by a vow long after the house falls silent.',
        image: {
          src: showOneImg,
          alt: 'Scene from Chamber of Ash on the Main Hall stage',
        },
        align: 'right',
        actionLabel: 'Book the night',
        href: '/shows/chamber-of-ash',
      },
      {
        id: 'requiem-for-a-glasshouse',
        title: 'Requiem for a Glasshouse',
        composer: 'Ottilie Frane (2025)',
        date: '30 Nov 2026',
        time: '20:00',
        space: 'The Chapel Room',
        description:
          'Ottilie Frane’s 2025 commission follows an heirloom household bound by old debts until a daughter breaks the covenant.',
        image: {
          src: showTwoImg,
          alt: 'Scene from Requiem for a Glasshouse in The Chapel Room',
        },
        align: 'left',
        actionLabel: 'Book the night',
        href: '/shows/requiem-for-a-glasshouse',
      },
      {
        id: 'the-lantern-keeper',
        title: 'The Lantern Keeper',
        composer: 'Edmund Varro (1841)',
        date: '2 Dec 2026',
        time: '19:30',
        space: 'The Lantern Studio',
        description:
          'Restored from Edmund Varro’s 1841 score, a harbour watchman stands trial before a town that demands his signal fire be extinguished.',
        image: {
          src: showThreeImg,
          alt: 'Scene from The Lantern Keeper in The Lantern Studio',
        },
        align: 'right',
        actionLabel: 'Book the night',
        href: '/shows/the-lantern-keeper',
      },
    ],
  },
  patronage: {
    heading: 'For people, not profit',
    paragraphs: [
      'Making ballet and opera open to everyone, The Vesper Opera House has answered to no state or shareholder since 1789.',
      'Your contribution sustains in-house training for singers and stagecraft, funds new commissions, and restores these three halls rather than replacing them.',
    ],
    note: 'Online patronage payments open in a later release. Subscriptions and private gifts are currently recorded through the Vesper Society office.',
    action: {
      label: 'Patronage enquiries',
      href: '/spaces',
    },
    image: {
      src: auditoriumPatronsImg,
      alt: 'Audience seated across three gilded velvet tiers inside The Main Hall',
    },
  },
  newsletter: {
    heading: 'Sign up for our newsletter',
    description:
      'Stay informed about new season announcements, repertoire revivals, and archive openings.',
    emailPlaceholder: 'name@example.com',
    submitLabel: 'Subscribe',
    invalidMessage: 'Enter a valid email address.',
    successMessage: 'Your address has been noted for the seasonal dispatch.',
    image: {
      src: newsletterCeilingImg,
      alt: 'Gilded oval ceiling fresco and relief medallions inside the opera house',
    },
  },
};
