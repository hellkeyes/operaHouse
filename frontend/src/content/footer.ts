export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface FooterContent {
  brandMark: string;
  houseName: string;
  houseSummary: string;
  columns: FooterColumn[];
  recordsHeading: string;
  records: string[];
  colophonLeft: string;
  motto: string;
}

/* Footer copy and colophon metadata (fictional seed data). */
export const footerContent: FooterContent = {
  brandMark: 'Vesper',
  houseName: 'The Vesper Opera House',
  houseSummary:
    'An independent repertory house presenting staged opera, chamber recitals, and new commissions in its original 1789 building.',
  columns: [
    {
      heading: 'Programme & House',
      links: [
        { label: 'Home', href: '/' },
        { label: 'Ongoing shows', href: '/#ongoing-shows' },
        { label: 'Season MMXXVI', href: '/season' },
        { label: 'Spaces & history', href: '/spaces' },
        { label: 'Support the house', href: '/#support' },
      ],
    },
    {
      heading: 'The Three Rooms',
      links: [
        { label: 'The Main Hall · 812 seats', href: '/spaces#main-hall' },
        { label: 'The Chapel Room · 180 seats', href: '/spaces#chapel-room' },
        { label: 'The Lantern Studio · 60 seats', href: '/spaces#lantern-studio' },
      ],
    },
  ],
  recordsHeading: 'House & Archive',
  records: [
    'Artistic Director: Dr. Elly Keyes',
    'Archive reading room: Programmes, scores, and correspondence since 1789, by appointment.',
    'Box office & subscriptions: Recorded in person at the house desk.',
  ],
  colophonLeft: 'The Vesper House',
  motto: 'Ars longa, vita brevis',
};
