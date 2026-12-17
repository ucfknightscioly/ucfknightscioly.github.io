// Science Olympiad 2026-27 competition events, grouped the way Florida Science Olympiad lists them.
// div: 'B' = middle school only, 'C' = high school only, 'BC' = both.
export type Div = 'B' | 'C' | 'BC';
export const season = '2026-27';

export const catalog: { category: string; events: { name: string; div: Div }[] }[] = [
  {
    category: 'Life, Personal and Social Sciences',
    events: [
      { name: 'Anatomy and Physiology', div: 'BC' },
      { name: 'Botany', div: 'BC' },
      { name: 'Designer Genes', div: 'C' },
      { name: 'Disease Detectives', div: 'BC' },
      { name: 'Heredity', div: 'B' },
      { name: 'Water Quality', div: 'BC' },
    ],
  },
  {
    category: 'Earth and Space Sciences',
    events: [
      { name: 'Astronomy', div: 'C' },
      { name: 'Dynamic Planet', div: 'BC' },
      { name: 'Meteorology', div: 'B' },
      { name: 'Remote Sensing', div: 'BC' },
      { name: 'Rocks and Minerals', div: 'BC' },
      { name: 'Solar System', div: 'B' },
    ],
  },
  {
    category: 'Physical Sciences and Chemistry',
    events: [
      { name: 'Chemistry Lab', div: 'C' },
      { name: 'Circuit Lab', div: 'BC' },
      { name: 'Crime Busters', div: 'B' },
      { name: 'Food Science', div: 'B' },
      { name: 'Forensics', div: 'C' },
      { name: 'Hovercraft', div: 'BC' },
      { name: 'Protein Modeling', div: 'C' },
      { name: 'Thermodynamics', div: 'BC' },
    ],
  },
  {
    category: 'Technology and Engineering',
    events: [
      { name: 'Boomilever', div: 'BC' },
      { name: 'Elastic Launched Gliders', div: 'B' },
      { name: 'Electric Vehicle', div: 'C' },
      { name: 'Mission Possible', div: 'C' },
      { name: 'Roller Coaster', div: 'B' },
      { name: 'Scrambler', div: 'B' },
      { name: 'Wright Stuff', div: 'C' },
    ],
  },
  {
    category: 'Inquiry and Nature of Science',
    events: [
      { name: 'Codebusters', div: 'BC' },
      { name: 'Engineering CAD', div: 'C' },
      { name: 'Experimental Design', div: 'BC' },
      { name: 'Ping-Pong Parachute', div: 'BC' },
      { name: 'Write It Do It', div: 'B' },
    ],
  },
];

export const divLabel = (d: Div) => (d === 'B' ? 'Div B only' : d === 'C' ? 'Div C only' : 'Div B and C');
