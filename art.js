/* Original vector miniatures and heraldry for Tide Atlas. All map pieces use a
   ground-level origin, so their shadows and neighbouring scenery line up. */
const AtlasArt = (() => {
  const ink = '#313e36';
  const cloth = {
    pine: { main: '#38756b', light: '#8fb494', dark: '#234e49', trim: '#efc27c', skin: '#d59d70' },
    ember: { main: '#b55740', light: '#e6a06a', dark: '#793b32', trim: '#efd08a', skin: '#bd815d' },
    tide: { main: '#486e92', light: '#9bb5c3', dark: '#344b68', trim: '#e9c98d', skin: '#d5a279' },
    neutral: { main: '#a67b4e', light: '#d9b97f', dark: '#6d604f', trim: '#efcf93', skin: '#c68c65' }
  };
  const palette = tribe => cloth[tribe] || cloth.neutral;
  const line = (d, color = ink, width = 1) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const center = (body, width = 1.2) =>
    `<g stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" stroke-width="${width}">${body}</g>`;
  const shape = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const svg = (viewBox, body) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" aria-hidden="true" focusable="false">${body}</svg>`;

  function unit(type, tribe, water = false) {
    const c = palette(tribe);
    if (water) {
      return center(`
        <ellipse cx="0" cy="3" rx="22" ry="3" stroke="none" fill="#375b5d" opacity=".24"/>
        ${shape('M-19 -4 Q-9 -1 4 -3 L20 -10 L16 -2 Q11 4 -6 4 Q-15 4 -19 -4Z', '#8c6045')}
        ${shape('M-18 -4 L-8 -2 Q7 -2 20 -10 L18 -6 Q5 1 -9 0Z', '#e5b77a')}
        ${line('M0 -6 L0 -35', ink, 1.8)}
        ${shape('M-1 -32 Q-10 -19 -13 -10 Q-7 -12 -1 -10Z', '#f5e3b7')}
        ${shape('M2 -31 Q13 -27 17 -13 Q11 -15 2 -9 Q5 -20 2 -31Z', c.main)}
        ${shape('M3 -29 Q9 -24 12 -18 L5 -16Z', c.light)}
        ${shape('M1 -36 L12 -34 L1 -31Z', c.trim)}
        ${line('M-20 5 Q-15 7 -11 5 M13 4 Q17 5 22 2', '#e1ebda', 1.2)}`);
    }
    const weapon = type === 'archer'
      ? `${line('M-15 -28 Q-4 -17 -15 -4 L-15 -28', '#78543e', 1.8)}
         ${line('M-17 -15 L-4 -20', '#e9c389', 1)}`
      : type === 'guard'
        ? `${line('M13 -2 L15 -30', '#714e38', 2)}
           ${shape('M15 -38 L18 -29 L15 -25 L12 -29Z', '#b5c7bd')}`
        : `${line('M-14 -2 L-11 -28', '#845d42', 2.3)}
           ${shape('M-12 -29 L-11 -33 L-9 -31 L-10 -27Z', c.trim)}`;
    const head = type === 'guard'
      ? `${shape('M-8 -24 Q-9 -35 0 -35 Q7 -35 8 -25 L7 -21 L3 -25 L-6 -24Z', '#b2bab0')}
         ${shape('M1 -34 Q0 -31 2 -25 L5 -25 L5 -30Z', '#e6dfc3')}
         ${shape('M-8 -26 L8 -28 L9 -24 L5 -22 L3 -25 L-7 -23Z', '#70837c')}
         ${shape('M-2 -34 L-2 -37 L6 -38 L3 -34Z', c.main)}`
      : `${shape('M-9 -23 Q-11 -28 -7 -32 Q-3 -35 0 -34 L5 -37 L7 -32 L8 -28 L6 -23 Q4 -29 -2 -28 Q-5 -27 -7 -21Z', c.main)}
         ${line('M-7 -29 Q-3 -32 0 -31 L4 -33', c.light, 1.6)}
         ${shape('M3 -33 Q6 -38 13 -38 Q10 -32 6 -31Z', type === 'archer' ? '#e2bd78' : c.light)}`;
    const hand = type === 'guard'
      ? `${shape('M-15 -18 Q-10 -19 -6 -16 L-7 -8 Q-9 -4 -12 -3 Q-17 -7 -17 -15Z', c.main)}
         ${shape('M-13 -16 L-10 -16 L-10 -7 L-13 -5Z', c.trim)}`
      : `${shape('M-9 -18 L-10 -14 L-15 -15 L-16 -12 L-10 -10 Q-7 -10 -5 -16Z', c.skin)}
         ${shape('M8 -18 L12 -13 L9 -9 L6 -12Z', c.skin)}`;
    return center(`
      <ellipse cx="0" cy="3" rx="15" ry="3.1" fill="#364e40" opacity=".24" stroke="none"/>
      ${weapon}
      ${shape('M-8 -7 L-2 -7 L-3 -1 L-4 3 L-11 3 L-11 1 L-8 -1Z', '#664b3d')}
      ${shape('M0 -7 L6 -8 L7 -1 L10 1 L10 3 L3 3 L1 0Z', '#71513e')}
      ${shape('M-5 -23 Q-12 -21 -13 -12 L-11 -5 L-7 -6 L-5 -3 L4 -5 L11 -5 L10 -10 Q8 -18 6 -21Z', c.dark)}
      ${shape('M-6 -22 L4 -23 L9 -15 L5 -11 L8 -7 Q3 -5 -5 -6 L-9 -8 L-7 -14 L-11 -16Z', c.main)}
      ${shape('M-8 -19 L-5 -22 L4 -21 L2 -18 L-6 -15Z', c.light)}
      ${shape('M-5 -19 L-2 -21 L6 -9 L4 -8Z', '#c29663')}
      ${line('M-6 -10 Q0 -8 5 -11', '#624a3c', 1.8)}
      ${shape('M-5 -27 L4 -29 L7 -26 L6 -22 L3 -20 L0 -19 L-3 -21 L-5 -22Z', c.skin)}
      ${shape('M-5 -23 L-2 -22 L1 -20 L4 -22 L5 -21 L2 -17 L-2 -17 L-5 -20Z', '#694f3e')}
      ${head}
      ${line('M1 -25 L2 -25 M4 -26 L5 -26', ink, 1.25)}
      ${hand}
      ${type === 'scout' ? shape('M4 -14 L10 -16 L12 -10 L6 -8Z', '#e4c693') + line('M7 -13 L8 -10', '#a17c4f', .8) : ''}
      ${line('M-9 1 L-6 1 M5 1 L8 1', '#bd966e', .85)}`);
  }

  function house(x, y, scale, c, tall) {
    const height = tall ? -19 : -12;
    return `<g transform="translate(${x} ${y}) scale(${scale})">
      ${shape('M-10 -10 L4 -13 L11 -8 L11 1 L-1 4 L-10 1Z', '#dfcba0')}
      ${shape('M-1 -6 L11 -9 L11 1 L-1 4Z', '#baaa81')}
      ${shape(`M-13 -9 L-5 ${height - 4} L1 -7 L-1 -5Z`, c.main)}
      ${shape(`M-5 ${height - 4} L6 ${height - 7} L14 -10 L1 -7Z`, c.dark)}
      ${line(`M-12 -10 L-5 ${height - 4} L6 ${height - 7}`, c.light, 1.5)}
      ${shape('M-7 1 L-7 -4 Q-5 -7 -3 -4 L-3 2Z', '#58645a')}
      ${line('M4 -5 L4 -3 M8 -6 L8 -4', ink, 1.5)}
    </g>`;
  }

  function town(tribe, capital = false) {
    const c = palette(tribe);
    const pennant = capital ? `
      ${line('M0 -23 L0 -36', '#534f40', 1.5)}
      ${shape('M1 -36 Q5 -38 9 -35 L13 -35 L10 -31 Q5 -32 1 -31Z', c.main)}
      ${line('M2 -35 Q4 -35 6 -34', c.trim, 1)}
    ` : '';
    const buildings = capital
      ? house(-13, -2, .75, c, false) +
        shape('M-6 -18 L4 -21 L7 -17 L7 -2 L-4 1 L-6 -1Z', '#e6d0a5') +
        shape('M-9 -18 L-1 -29 L9 -20 L3 -17Z', c.main) +
        shape('M-1 -29 L9 -20 L3 -17Z', c.dark) +
        line('M-3 -11 L-3 -14 M2 -13 L2 -16', ink, 1.5) +
        house(11, 0, .86, c, true) + house(-5, 3, .77, c, false)
      : house(-7, -1, .88, c, false) + house(8, 1, .72, c, false);
    return center(`
      <ellipse cx="0" cy="3" rx="${capital ? 24 : 18}" ry="4" fill="#435947" stroke="none" opacity=".23"/>
      ${buildings}${pennant}
      ${line('M-17 3 L-13 4 M7 5 L13 4', '#9c926e', .9)}`, 1.1);
  }

  function sigil(tribe) {
    if (tribe === 'ember') {
      return shape('M0 -13 Q1 -7 5 -6 L6 -10 Q13 -1 8 6 Q6 10 1 11 Q5 7 2 3 L0 1 Q0 5 -3 7 Q-6 4 -4 0 Q-11 5 -7 9 Q-15 4 -9 -5 Q-9 0 -6 -1 Q-1 -5 0 -13Z', '#f4d598');
    }
    if (tribe === 'tide') {
      return shape('M-11 3 Q-7 -8 0 -10 Q6 -12 10 -7 Q1 -10 -1 -3 Q-2 1 2 1 Q6 2 11 -2 Q8 6 1 6 Q-4 6 -5 3 Q-8 4 -11 7Z', '#f4d598') +
        line('M-10 9 Q-5 5 0 8 Q5 10 10 6', '#f4d598', 1.7);
    }
    return shape('M0 -13 L6 -4 L3 -5 L9 2 L5 1 L11 8 L2 6 L2 11 L-2 11 L-2 6 L-11 8 L-5 1 L-9 2 L-3 -5 L-6 -4Z', '#f4d598');
  }

  function crest(tribe) {
    const c = palette(tribe);
    return svg('0 0 48 52', center(`
      ${shape('M5 5 Q15 6 24 1 Q32 6 43 5 L42 26 Q40 39 24 49 Q9 40 6 27Z', c.dark)}
      ${shape('M9 9 Q17 9 24 5 Q32 9 39 9 L38 25 Q37 35 24 44 Q13 37 10 26Z', c.main)}
      ${line('M10 11 Q17 11 24 7 Q31 11 37 11 M12 27 Q15 35 23 40', c.trim, .95)}
      <g transform="translate(24 24)" stroke="none">${sigil(tribe)}</g>`, 1.2));
  }

  function portrait(type, tribe) {
    const c = palette(tribe);
    const hood = type === 'guard' ? `
      ${shape('M32 52 Q26 26 48 20 Q65 15 77 28 Q86 36 85 54 L77 61 L70 52 L41 51 L35 60Z', '#8c9e97')}
      ${shape('M55 21 L64 19 L67 22 L69 45 L60 47 Q61 27 55 21Z', '#e1d6af')}
      ${shape('M31 48 Q54 47 77 40 L86 45 L84 53 L74 60 L70 52 L38 56 L34 61Z', '#6d8180')}
      ${line('M35 50 Q56 50 77 44', '#e5cc97', 2)}
      ${shape('M51 22 Q49 12 61 9 Q73 5 83 12 Q70 11 65 20Z', c.main)}`
      : `${shape('M29 59 Q24 41 34 29 Q41 19 54 20 Q63 20 74 13 L77 22 L81 26 Q87 36 84 47 L81 58 L76 67 L70 53 Q71 44 64 41 Q59 39 51 41 L43 43 L37 60 L33 67Z', c.main)}
         ${shape('M36 44 Q36 33 45 28 Q50 25 56 25 L70 21 Q66 27 57 29 Q45 29 36 44Z', c.light)}
         ${shape('M66 26 Q73 15 87 11 L97 10 Q92 21 78 27 L71 32Z', type === 'archer' ? '#dba65b' : c.light)}
         ${line('M73 28 Q80 21 91 14', c.dark, 1)}
         ${line('M38 47 Q51 34 65 38 Q76 40 76 54', c.dark, 2)}`;
    const gear = type === 'archer'
      ? `${line('M84 117 Q124 73 101 25 L88 112', '#916d48', 4)}
         ${line('M98 30 L88 110', '#e9d5a3', 1)}
         ${line('M18 85 L25 33 M21 90 L30 37', '#6d573f', 2)}
         ${shape('M25 36 L22 30 L23 24 L27 29 L30 25 L29 32Z', c.main)}`
      : type === 'guard'
        ? `${line('M94 119 L101 32', '#8b6749', 4)}
           ${shape('M102 14 L107 31 L101 39 L97 32Z', '#a7b5a8')}`
        : `${line('M90 118 L100 39', '#8a6546', 4)}
           ${shape('M98 40 L99 33 L105 30 L105 36 L101 42Z', c.trim)}`;
    const accessory = type === 'scout'
      ? shape('M72 90 L83 85 L90 89 L101 83 L106 103 L95 111 L86 106 L77 111Z', '#e7cd94') +
        line('M83 86 L87 106 M91 90 L95 109 M78 97 L82 94 L89 98 L97 92 L101 93', '#9a7e59', 1)
      : type === 'guard'
        ? shape('M77 83 Q90 78 103 82 Q109 94 106 106 Q102 115 92 121 Q80 115 76 104Z', c.main) +
          line('M80 85 Q90 81 101 84 Q105 99 102 105 Q99 112 92 117 Q83 111 80 102Z', c.trim, 2) +
          shape('M90 87 L93 87 L93 109 L90 112Z', c.trim)
        : shape('M79 103 L95 94 L100 100 L84 111Z', '#9b7651');
    return svg('0 0 120 120', `
      <rect width="120" height="120" fill="#e9dfc2"/>
      <path d="M0 84 Q27 70 51 86 T120 69 V120 H0Z" fill="#d1cfac"/>
      <circle cx="61" cy="60" r="46" fill="none" stroke="#b8ae89" stroke-dasharray="2 4"/>
      <g stroke="#b3aa86" fill="none" stroke-linecap="round" opacity=".8">
        <path d="M8 25h6m-3 -3v6m88 22h7m-3.5 -3.5v7m-92 10h4m-2 -2v4m9 -47h3m-1.5 -1.5v3"/>
        <path d="M0 93q23 -18 43 -8m47 -3q17 -8 30 -6m-19 7l13 -2"/>
      </g>
      ${center(`
        ${gear}
        ${shape('M7 120 Q12 97 22 85 Q31 78 41 74 L50 71 L71 69 Q82 71 90 84 Q99 100 103 120Z', c.dark)}
        ${shape('M12 120 Q18 95 29 84 L47 76 L61 73 Q77 71 84 83 L89 94 Q82 104 87 120Z', c.main)}
        ${shape('M18 109 Q24 91 36 86 L53 81 L48 87 Q31 93 18 109Z', c.light)}
        ${shape('M36 83 L46 76 L84 118 L74 122Z', '#a37b50')}
        ${line('M41 82 L78 120', '#dbc18a', 1.2)}
        ${shape('M29 74 Q35 62 40 60 L64 59 L74 64 L80 73 L68 84 L57 83 L47 90 L34 83 L26 83Z', c.main)}
        ${shape('M34 73 Q42 66 52 66 L67 65 L72 68 L61 72 L48 76 L38 81 L30 81Z', c.light)}
        ${line('M42 83 L49 78 L56 77 M67 82 L72 77', c.dark, 1.5)}
        ${shape('M38 42 Q42 30 58 30 Q73 30 78 42 L78 51 L81 55 L77 57 L76 64 Q73 72 64 76 L51 74 L44 69 L40 61 Q35 62 33 57 Q31 51 35 49 L39 51Z', c.skin)}
        ${shape('M72 43 Q77 49 74 55 L77 56 L73 59 L69 58Z', '#b1805a')}
        ${shape('M36 52 L40 55 L42 62 L46 63 L48 56 L51 63 L57 63 L60 61 L65 63 L69 62 L73 58 L77 58 Q78 65 73 70 L66 77 L60 78 L54 76 L50 76 L44 70 L41 64 L38 62Z', '#68513e')}
        ${shape('M51 66 Q56 62 61 63 Q66 61 71 63 L71 66 L66 67 L61 66 L55 68Z', '#584636')}
        ${line('M53 69 L56 72 M59 70 L60 74 M65 69 L64 73', '#987451', 1)}
        ${hood}
        ${line('M47 48 Q52 46 57 48 M64 47 Q69 44 73 46', ink, 2.2)}
        ${line('M51 51 L53 51 M68 49 L69 49', ink, 2.8)}
        ${line('M61 48 L60 56 L63 57', '#956b4d', 1.45)}
        ${line('M45 54 L48 55 M70 52 L72 52', '#b0805d', 1)}
        ${shape('M51 82 L55 80 L58 83 L56 87 L52 87Z', c.trim)}
        ${accessory}`, 1.45)}`);
  }

  // Ornamental silhouettes are unlabelled and inherit the map's ink colour.
  function ship() {
    return `<g stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2">
      <path d="M-25 -2 Q-9 2 14 -2 L25 -7 L20 2 Q2 11 -17 5Z M-18 2 Q1 7 18 0 M-3 -3 V-30 M-5 -28 L9 -24 L-4 -24 M-6 -23 Q-10 -16 -17 -9 Q-12 -11 -6 -9Z M-1 -22 Q10 -20 15 -9 Q5 -9 -1 -5Z M-23 9 Q-17 7 -13 10 T-4 10 M6 11 Q12 8 18 10 M19 6 L26 5"/>
    </g>`;
  }
  function whale() {
    return `<g stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.2">
      <path d="M-27 0 Q-20 -11 -5 -10 Q4 -10 11 -5 Q16 -1 22 -3 Q19 -9 24 -12 Q25 -8 28 -7 Q32 -10 37 -9 Q35 -3 26 -1 Q19 8 5 8 Q-5 9 -15 6 Q-26 5 -27 0Z M-26 1 Q-17 4 -11 1 M-14 4 L-8 5 M-6 5 Q-2 11 6 12 Q4 9 4 6 M-17 -10 Q-17 -17 -24 -17 M-17 -11 Q-15 -19 -11 -18 M-23 10 Q-16 9 -13 11 M12 11 L22 8"/>
      <circle cx="-17" cy="-3" r=".9" fill="currentColor" stroke="none"/>
    </g>`;
  }
  return Object.freeze({unit, town, portrait, crest, ship, whale});
})();
