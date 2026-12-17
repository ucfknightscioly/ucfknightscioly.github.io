// Everything the chapter still has to fill in lives here.
// Leave a value as '' and the site shows a highlighted [PLACEHOLDER] instead of a broken link.

export const site = {
  shortName: 'Knights Science Olympiad',
  fullName: 'Knights Science Olympiad Alumni Chapter',
  school: 'University of Central Florida',
  founded: 2026,

  /** Outside sign-up link (e.g. KnightConnect). Empty = use the site's own interest form at /join/. */
  joinUrl: '',
  /** Outside volunteer-request form. Empty = use the site's own form at /request-volunteers/. */
  volunteerFormUrl: '',
  /** Chapter email (a shared chapter address, not a personal one). Interest-form submissions go here. */
  email: 'ucfknightscioly@gmail.com',
  /** Web3Forms access key for the chapter email (free at web3forms.com). Public by design. */
  web3formsKey: '86abe575-bd4c-47bb-bc3a-2e87d6c07bb9',
  instagramHandle: 'knightsscioly',
  /** Student-run disclaimer. Confirm wording with UCF OSI (osi@ucf.edu). */
  disclaimer:
    'Knights Science Olympiad is a registered student organization at the University of Central Florida and an alumni chapter of Science Olympiad. This site is maintained by student members. Its content does not necessarily represent the views of UCF or Science Olympiad, Inc.',
};

export const instagramUrl = `https://www.instagram.com/${site.instagramHandle}/`;

/** Prefix an internal path with the deploy base (works on a project Pages URL and a custom domain). */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

export const joinHref = () => site.joinUrl || url('join/');
export const volunteerHref = () => site.volunteerFormUrl || url('request-volunteers/');
export const formAction = () => `https://formsubmit.co/${site.email}`;

/** Science Olympiad national's Invitational Madness series (Saturdays on Instagram). */
export const events = [
  { date: '2027-01-16', title: 'Invitational Madness' },
  { date: '2027-01-23', title: 'Invitational Madness' },
  { date: '2027-01-30', title: 'Invitational Madness' },
  { date: '2027-02-06', title: 'Invitational Madness' },
  { date: '2027-02-13', title: 'Invitational Madness' },
  { date: '2027-02-20', title: 'Invitational Madness' },
  { date: '2027-02-27', title: 'Invitational Madness' },
];

/** Officers for the About Us page. Fill in name (and photo, a file in public/officers/) to reveal a card. */
export const officers: { role: string; blurb: string; name: string; major?: string; photo?: string }[] = [
  { role: 'President', blurb: 'Leads the chapter and signs off on everything we publish.', name: '' },
  { role: 'Secretary', blurb: 'Keeps the records, the minutes and the chapter on schedule.', name: '' },
  { role: 'Volunteer Coordinator', blurb: 'Matches members with tournaments, coaches and workshops.', name: '' },
  { role: 'Event Supervisor Lead', blurb: 'Trains new supervisors and runs event rooms on tournament day.', name: '' },
  { role: 'Social Media Chair', blurb: 'Runs @knightsscioly and the chapter accounts.', name: '' },
];

export const latest = {
  date: '2026-12-08',
  label: 'Dec 8, 2026',
  text: 'Science Olympiad national welcomed UCF as its newest alumni chapter.',
};
