// Everything the chapter still has to fill in lives here.
// Leave a value as '' and the site shows a highlighted [PLACEHOLDER] instead of a broken link.

export const site = {
  shortName: 'Knights Science Olympiad',
  fullName: 'Knights Science Olympiad Alumni Chapter',
  school: 'University of Central Florida',
  founded: 2026,

  /** KnightConnect page or interest form for "Join us". */
  joinUrl: '',
  /** Form for coaches / tournament directors who need volunteers. */
  volunteerFormUrl: '',
  /** Chapter email (a shared chapter address, not a personal one). */
  email: '',
  instagramHandle: 'knightsscioly',
  /** Student-run disclaimer, wording per UCF OSI rules. */
  disclaimer: '',
};

export const instagramUrl = `https://www.instagram.com/${site.instagramHandle}/`;

/** Prefix an internal path with the deploy base (works on a project Pages URL and a custom domain). */
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

export const joinHref = () => site.joinUrl || url('get-involved/#join');
export const volunteerHref = () =>
  site.volunteerFormUrl || (site.email ? `mailto:${site.email}?subject=Volunteer%20request` : url('get-involved/#volunteers'));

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

export const latest = {
  date: '2026-12-08',
  label: 'Dec 8, 2026',
  text: 'Science Olympiad national welcomed UCF as its newest alumni chapter.',
};
