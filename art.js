// Tranh SVG: robot ráp dần và bộ squishy
const svg = (vb, body, cls = '', label = '') => `<svg viewBox="${vb}" class="${cls}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${body}</svg>`;
const CUBE = ['#ffffff', '#ffd21f', '#ff6a13', '#e0242f', '#12a150', '#1b4fd8'];
const ROBOT_PARTS = ['Bánh xích', 'Khung chân', 'Thân máy', 'Bảng điều khiển', 'Tay trái', 'Tay phải', 'Cổ xoay', 'Đầu', 'Mắt cảm biến', 'Ăng-ten', 'Khối rubik', 'Banh vàng'];
// n = số bộ phận đã ráp; phần chưa có hiện nét đứt như bản vẽ
function robot(n, cls = 'robot') {
  const P = [
    '<rect x="52" y="232" width="136" height="34" rx="17" fill="#23262f"/><g fill="#8f97a8"><circle cx="70" cy="249" r="9"/><circle cx="103" cy="249" r="9"/><circle cx="137" cy="249" r="9"/><circle cx="170" cy="249" r="9"/></g>',
    '<path d="M88 206h64l10 28H78z" fill="#8f97a8"/><path d="M130 206h22l10 28h-28z" fill="#6d7587"/>',
    '<rect x="66" y="126" width="108" height="84" rx="14" fill="#ff6a13"/><path d="M140 126h20a14 14 0 0 1 14 14v56a14 14 0 0 1-14 14h-20z" fill="#dc4f00"/>',
    '<rect x="82" y="142" width="50" height="40" rx="6" fill="#23262f"/><path d="M88 164h9l6-12 8 20 6-8h9" fill="none" stroke="#ffd21f" stroke-width="4" stroke-linejoin="round"/><circle cx="152" cy="152" r="6" fill="#fff"/><circle cx="152" cy="172" r="6" fill="#ffd21f"/>',
    '<path d="M66 146H44v34" fill="none" stroke="#8f97a8" stroke-width="14" stroke-linejoin="round"/><path d="M32 200v-14a12 12 0 0 1 24 0v14" fill="none" stroke="#23262f" stroke-width="8" stroke-linecap="round"/>',
    '<path d="M174 146h22v-30" fill="none" stroke="#6d7587" stroke-width="14" stroke-linejoin="round"/><path d="M184 94v14a12 12 0 0 0 24 0V94" fill="none" stroke="#23262f" stroke-width="8" stroke-linecap="round"/>',
    '<path d="M104 112h32v16h-32z" fill="#6d7587"/><path d="M104 118h32" stroke="#23262f" stroke-width="3"/>',
    '<rect x="72" y="54" width="96" height="62" rx="16" fill="#ffd21f"/><path d="M142 54h10a16 16 0 0 1 16 16v30a16 16 0 0 1-16 16h-10z" fill="#f0b400"/>',
    '<rect x="84" y="68" width="66" height="28" rx="14" fill="#23262f"/><circle cx="102" cy="82" r="8" fill="#7be0ff"/><circle cx="132" cy="82" r="8" fill="#7be0ff"/><circle cx="104" cy="80" r="3" fill="#fff"/><circle cx="134" cy="80" r="3" fill="#fff"/><path d="M104 105h26" stroke="#23262f" stroke-width="4" stroke-linecap="round"/>',
    '<path d="M120 54V30" stroke="#6d7587" stroke-width="5"/><circle cx="120" cy="24" r="9" fill="#e0242f"/><circle cx="117" cy="21" r="3" fill="#ff9aa0"/>',
    `<g transform="translate(176 48)">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${i % 3 * 14}" y="${(i / 3 | 0) * 14}" width="13" height="13" rx="2.5" fill="${CUBE[[3, 1, 5, 4, 2, 0, 1, 5, 3][i]]}" stroke="#23262f" stroke-width="1.5"/>`).join('')}</g>`,
    '<circle cx="28" cy="244" r="20" fill="#fff" stroke="#23262f" stroke-width="2.5"/><path d="M28 234l9 7-3 10H22l-3-10z" fill="#ffc400" stroke="#23262f" stroke-width="2"/><path d="M28 234v-10M37 241l10-3M34 251l6 9M22 251l-6 9M19 241l-10-3" stroke="#23262f" stroke-width="2"/>',
  ];
  return svg('0 0 240 272', P.map((p, i) => i < n ? p : `<g class="ghost">${p}</g>`).join(''), cls, `Robot đã ráp ${n} trên 12 bộ phận`);
}
const SQ = [['Dâu', '#ff8fab', 'dau'], ['Bơ', '#a9cf6b', 'bo'], ['Mèo', '#ffc77d', 'meo'], ['Mây', '#a8dcf5', 'may'], ['Thỏ', '#f7b9dc', 'tho'], ['Bánh', '#e9b27a', 'banh'], ['Gấu', '#c99b77', 'gau'], ['Nho', '#b79af0', 'nho'], ['Vịt', '#ffe066', 'vit'], ['Bạc hà', '#8fe0c4', 'may'], ['Cá voi', '#7db7f2', 'voi'], ['Vương miện', '#ff9f80', 'vua']];
function squishy(i, state = 'vui', cls = 'sq') {
  const [name, c, k] = SQ[(i + SQ.length) % SQ.length];
  const dark = `color-mix(in srgb, ${c}, #6b2148 22%)`, lite = `color-mix(in srgb, ${c}, #fff 55%)`;
  const ear = {
    dau: `<path d="M60 24c-10-10-22-8-26-4 6 8 16 10 26 8 10 2 20 0 26-8-4-4-16-6-26 4z" fill="#5fae57"/>`,
    bo: `<ellipse cx="60" cy="86" rx="17" ry="13" fill="#8a5a36" opacity=".85"/>`,
    meo: `<path d="M22 46l4-30 22 16zM98 46l-4-30-22 16z" fill="${c}"/><path d="M29 36l2-12 10 8zM91 36l-2-12-10 8z" fill="${lite}"/>`,
    may: `<circle cx="34" cy="42" r="18" fill="${c}"/><circle cx="60" cy="32" r="20" fill="${c}"/><circle cx="86" cy="42" r="18" fill="${c}"/>`,
    tho: `<ellipse cx="42" cy="20" rx="10" ry="22" fill="${c}"/><ellipse cx="78" cy="20" rx="10" ry="22" fill="${c}"/><ellipse cx="42" cy="22" rx="4.5" ry="14" fill="${lite}"/><ellipse cx="78" cy="22" rx="4.5" ry="14" fill="${lite}"/>`,
    banh: `<path d="M20 48c0-24 80-24 80 0-6 8-12 2-18 8-8-6-14 4-22 0-8 4-14-6-22 0-6-6-12 0-18-8z" fill="#fff4f0"/><g stroke-width="4" stroke-linecap="round"><path d="M42 38l6 3" stroke="#ff8fab"/><path d="M62 34l6-2" stroke="#7db7f2"/><path d="M78 44l5 2" stroke="#ffd21f"/></g>`,
    gau: `<circle cx="30" cy="34" r="14" fill="${c}"/><circle cx="90" cy="34" r="14" fill="${c}"/><circle cx="30" cy="34" r="7" fill="${lite}"/><circle cx="90" cy="34" r="7" fill="${lite}"/>`,
    nho: `<path d="M60 32c0-10 6-16 14-18" fill="none" stroke="#5fae57" stroke-width="5" stroke-linecap="round"/><path d="M62 24c-10-10-20-6-22-4 4 8 14 10 22 4z" fill="#5fae57"/>`,
    vit: `<path d="M60 30c-4-8 0-14 6-16M60 30c2-8 8-10 12-10" fill="none" stroke="#e0b400" stroke-width="4" stroke-linecap="round"/>`,
    voi: `<path d="M60 30c0-10-8-14-14-12M60 30c0-10 8-14 14-12" fill="none" stroke="#a8dcf5" stroke-width="6" stroke-linecap="round"/>`,
    vua: `<path d="M38 36l-4-22 14 10 12-14 12 14 14-10-4 22z" fill="#ffd21f"/>`,
  }[k];
  const front = k === 'dau' || k === 'banh' || k === 'vua' || k === 'nho' || k === 'bo';
  const body = `<path d="M60 28c30 0 46 18 46 42 0 22-18 32-46 32S14 92 14 70c0-24 16-42 46-42z" fill="${c}"/><path d="M106 70c0 22-18 32-46 32S14 92 14 70c0-3 0-6 1-9 4 20 22 28 46 28s40-9 44-28c1 3 1 6 1 9z" fill="${dark}" opacity=".38"/><ellipse cx="40" cy="44" rx="12" ry="6" fill="#fff" opacity=".55" transform="rotate(-24 40 44)"/>`;
  const eyes = state === 'ngu'
    ? '<path d="M36 66q6 6 12 0M72 66q6 6 12 0" fill="none" stroke="#4b1f38" stroke-width="3.5" stroke-linecap="round"/><path d="M56 76h8" stroke="#4b1f38" stroke-width="3" stroke-linecap="round"/>'
    : '<ellipse cx="42" cy="65" rx="5" ry="6.5" fill="#4b1f38"/><ellipse cx="78" cy="65" rx="5" ry="6.5" fill="#4b1f38"/><circle cx="44" cy="62" r="2" fill="#fff"/><circle cx="80" cy="62" r="2" fill="#fff"/><path d="M53 72q7 8 14 0" fill="none" stroke="#4b1f38" stroke-width="3.5" stroke-linecap="round"/>';
  const cheek = '<ellipse cx="31" cy="75" rx="6" ry="4" fill="#ff5d8f" opacity=".45"/><ellipse cx="89" cy="75" rx="6" ry="4" fill="#ff5d8f" opacity=".45"/>';
  return svg('0 -4 120 114', `<ellipse cx="60" cy="103" rx="40" ry="5" fill="#6b2148" opacity=".16"/>${front ? '' : ear}${body}${front ? ear : ''}${eyes}${cheek}`, `${cls} ${state}`, `Squishy ${name}`);
}
function medal(got, i) {
  const c = got ? ['#ffd21f', '#f0a800'] : ['#d9d9de', '#c2c2ca'];
  return svg('0 0 80 96', `<path d="M22 0h16l8 34H32z" fill="${got ? '#e0242f' : '#c9c9d0'}"/><path d="M58 0H42l-8 34h14z" fill="${got ? '#1b4fd8' : '#b8b8c0'}"/><circle cx="40" cy="60" r="32" fill="${c[1]}"/><circle cx="40" cy="58" r="30" fill="${c[0]}"/><circle cx="40" cy="58" r="22" fill="none" stroke="${c[1]}" stroke-width="3"/><path d="M40 42l5 10 11 1.500-8 8 2 11-10-5-10 5 2-11-8-8 11-1.500z" fill="${got ? '#fff' : '#ececf0'}"/>`, 'medal');
}
const star = '<svg viewBox="0 0 24 24" class="star" aria-hidden="true"><path d="M12 1.800l3.100 6.500 7.100.9-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z" fill="#ffc400" stroke="#c98a00" stroke-width="1"/></svg>';
const FACE = ['Rất vui', 'Vui', 'Bình thường', 'Buồn', 'Căng thẳng'];
function face(i) {
  const c = ['#ffd21f', '#ffe27a', '#dfe3ea', '#a8c8f5', '#ff9f80'][i];
  const m = ['M13 24q7 9 14 0', 'M14 25q6 5 12 0', 'M14 26h12', 'M14 28q6-6 12 0', 'M12 27l4-3 4 3 4-3 4 3'][i];
  return svg('0 0 40 40', `<circle cx="20" cy="20" r="18" fill="${c}"/><circle cx="14" cy="16" r="2.500" fill="#23262f"/><circle cx="26" cy="16" r="2.500" fill="#23262f"/><path d="${m}" fill="none" stroke="#23262f" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>`, 'face');
}
