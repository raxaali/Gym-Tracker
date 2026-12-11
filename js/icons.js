'use strict';
/* Inline SVG icon set (24px grid, stroke icons). No external dependency. */
const ICONS={
home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
dumbbell:'<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
calendar:'<rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M8 2.5v4M16 2.5v4M3 10h18"/>',
grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
history:'<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5M3.5 3.5v5h5M12 7.5V12l3 2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
play:'<path d="M7 4.5v15l12-7.5z"/>',
check:'<path d="m4.5 12.5 5 5 10-11"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 1.5M9.5 2.5h5"/>',
bolt:'<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 21h8"/>',
download:'<path d="M12 3.5v12M7 11l5 5 5-5M4 20.5h16"/>',
upload:'<path d="M12 16V4M7 9l5-5 5 5M4 20.5h16"/>',
sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
moon:'<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/>',
x:'<path d="M5 5l14 14M19 5 5 19"/>',
chev:'<path d="m9 5 7 7-7 7"/>',
up:'<path d="m5 15 7-7 7 7"/>',
down:'<path d="m5 9 7 7 7-7"/>',
edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
scale:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 9.5a4.5 4.5 0 0 1 8 0"/><path d="m12 9.5 1.8-2"/>',
activity:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>'
};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[n]||''}</svg>`;

/* ---------- Exercise illustrations (64x64 vector athletes) ----------
   Built from thick rounded strokes: skin, shirt (muscle colour), shorts, equipment. */
const R=(x,y,w,h)=>`<rect class="pl" x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5"/>`;
const BAR=(y,x1,x2)=>`<path class="eq" d="M${x1} ${y}H${x2}"/>${R(x1-3,y-7,3,14)}${R(x2,y-7,3,14)}`;
const STAND={t:'M32 20v20',g:'M32 40v5',l:'M29 45l-3 11M35 45l3 11',h:[32,13]};
const F={
press:{b:'<path class="bn" d="M6 46h36"/><path class="mt" d="M10 46v10M38 46v10"/>',l:'M43 42l4 12h5',g:'M33 42h10',t:'M15 41h19',a:'M19 40V24',h:[10,40],f:BAR(22,8,36)},
incline:{b:'<path class="bn" d="M12 46l12-16"/><path class="mt" d="M16 46v10M26 46h12M2 58h60"/>',t:'M17 42 25 30',g:'M17 42h12',l:'M29 42l2 12h5',a:'M25 31l7-14',h:[28,23],f:BAR(15,26,40)},
fly:{b:'<rect x="26" y="26" width="12" height="26" rx="4" fill="#9aa5b4" stroke="none"/>',t:'M32 25v17',g:'M32 42v4',l:'M28 46v10M36 46v10',a:'M32 28l-13-4M32 28l13-4',h:[32,18],f:R(13,14,5,18)+R(46,14,5,18)},
cross:{...STAND,a:'M32 24l-10 12M32 24l10 12',f:'<path class="mt" d="M6 2l16 34M58 2 42 36"/>'},
ohp:{b:'<path class="bn" d="M22 50h20"/><path class="mt" d="M32 50v8"/>',t:'M32 28v16',g:'M32 44v3',l:'M28 47v10M36 47v10',a:'M32 30l-9-4V12M32 30l9-4V12',h:[32,20],f:BAR(10,12,52)},
lateral:{...STAND,a:'M32 24 17 22M32 24l15-2',f:R(10,17,5,10)+R(49,17,5,10)},
push:{t:'M26 20v20',g:'M26 40v5',l:'M26 45l-3 11M26 45l4 11',a:'M26 24l2 11 9-3',h:[26,13],f:'<path class="mt" d="M42 2v28l-5 3"/><path class="eq" d="M34 33h6"/>'},
pull:{b:'<path class="bn" d="M22 50h20"/>',t:'M32 30v14',g:'M32 44v3',l:'M28 47v10M36 47v10',a:'M32 32l-11-8-4-14M32 32l11-8 4-14',h:[32,22],f:'<path class="eq" d="M10 8h44"/><path class="mt" d="M32 2v6"/>'},
row:{b:'<path class="bn" d="M34 50h10"/>',t:'M38 22v18',g:'M38 42H25',l:'M25 42h-9l-2 8',a:'M38 26l-9 5-13-2',h:[38,15],f:'<path class="eq" d="M16 24v10"/><path class="mt" d="M16 29H4"/>'},
curl:{t:'M30 20v20',g:'M30 40v5',l:'M27 45l-3 11M33 45l3 11',a:'M30 24l3 12 11-9',h:[30,13],f:R(42,20,5,10)},
plank:{b:'<path class="mt" d="M4 54h54"/>',t:'M45 38 20 44',g:'M20 44l-8 3',l:'M12 47 8 53',a:'M45 40v13',h:[52,34]},
pallof:{t:'M28 20v20',g:'M28 40v5',l:'M25 45l-3 11M31 45l3 11',a:'M28 25h15',h:[28,13],f:'<path class="mt" d="M58 6v36M58 25H43"/>'},
crunch:{b:'<path class="mt" d="M2 54h60"/>',t:'M14 49h17',g:'M31 49l6-14',l:'M37 35l10 6',a:'M14 48H8',h:[8,47]},
legpress:{b:'<path class="bn" d="M6 52l14-14"/><path class="mt" d="M4 58h44"/>',t:'M13 45 22 38',g:'M22 38l10-8',l:'M32 30l8-12',a:'M16 42l8-2',h:[8,48],f:'<path class="eq" d="M38 12l14 16"/>'},
squat:{b:'<path class="bn" d="M16 6l9 48"/>',t:'M26 20l3 16',g:'M29 36l11 6',l:'M40 42l-4 13M29 36l-5 19',a:'M27 24l8 6',h:[29,13]},
legext:{b:'<path class="bn" d="M19 20v28"/><path class="bn" d="M20 46h20"/>',t:'M26 20v18',g:'M26 40h13',l:'M39 40l12-9',a:'M26 24l6 12',h:[26,13],f:R(50,27,5,9)},
legcurl:{b:'<path class="bn" d="M19 20v28"/><path class="bn" d="M20 46h20"/>',t:'M26 20v18',g:'M26 40h13',l:'M39 40l-3 13',a:'M26 24l6 12',h:[26,13],f:R(32,52,9,4)},
hip:{b:'<path class="bn" d="M2 44h14"/><path class="mt" d="M4 44v12M14 44v12M2 58h60"/>',t:'M14 40 28 35',g:'M28 35l9 4',l:'M37 39l3 17h5',a:'M15 41h6',h:[8,38],f:BAR(31,20,36)},
calf:{b:'<path class="bn" d="M16 58h32"/>',t:'M32 18v16',g:'M32 34v6',l:'M29 40v11l2 5M35 40v11l-2 5',a:'M32 22l-12-2M32 22l12-2',h:[32,10],f:BAR(18,12,52)},
db:{f:'<path class="eq" d="M18 32h28"/>'+R(11,21,7,22)+R(46,21,7,22)+R(6,26,5,12)+R(53,26,5,12)}
};
const fig=o=>`${o.b||''}${o.l?`<path class="sk" d="${o.l}"/>`:''}${o.g?`<path class="sg" d="${o.g}"/>`:''}${o.t?`<path class="sh" d="${o.t}"/>`:''}${o.a?`<path class="sk" d="${o.a}"/>`:''}${o.h?`<circle class="hd" cx="${o.h[0]}" cy="${o.h[1]}" r="5"/><path class="hr" d="M${o.h[0]-5} ${o.h[1]-.5}a5 5 0 0 1 10 0z"/>`:''}${o.f||''}`;
function exPic(n){n=n||'';return /calf/i.test(n)?'calf':/leg curl/i.test(n)?'legcurl':/leg extension/i.test(n)?'legext':/hack|squat/i.test(n)?'squat':/leg press/i.test(n)?'legpress':/hip thrust/i.test(n)?'hip':/crossover/i.test(n)?'cross':/pec deck|reverse pec|fly/i.test(n)?'fly':/incline/i.test(n)?'incline':/chest press/i.test(n)?'press':/shoulder press/i.test(n)?'ohp':/lateral/i.test(n)?'lateral':/triceps/i.test(n)?'push':/pulldown/i.test(n)?'pull':/row/i.test(n)?'row':/curl|biceps|preacher/i.test(n)?'curl':/plank/i.test(n)?'plank':/pallof/i.test(n)?'pallof':/crunch/i.test(n)?'crunch':'db'}
function muscleHue(m){m=m||'';return /chest/i.test(m)?18:/delt|shoulder/i.test(m)?265:/lat|back/i.test(m)?210:/tricep|bicep/i.test(m)?335:/core/i.test(m)?48:/quad|hamstring|calf|calves/i.test(m)?165:/glute/i.test(m)?300:85}
/* Real illustrations: exact exercise name -> img/exercises/<slug>.png (relative path, works on GitHub Pages).
   Exercises not listed keep their built-in vector drawing. */
const slug=n=>String(n).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const ILLUSTRATED=new Set(["biceps curl machine", "cable crossover", "cable pallof press", "cable triceps pushdown", "hack squat machine", "incline chest press machine", "leg extension machine", "leg press machine", "lying leg curl machine", "machine lateral raise", "overhead cable triceps extension", "pec deck machine chest fly", "preacher curl machine", "reverse pec deck", "seated cable row", "seated calf raise machine", "seated chest press machine", "seated leg curl machine", "shoulder press machine"]);
/* Several exercises can share one illustration (name -> file slug) */
const ILLUSTRATION_ALIAS={'lat pulldown machine':'lat-pulldown-machine','neutral grip lat pulldown':'lat-pulldown-machine'};
const illustrationOf=e=>{const n=String(e.name||'').trim().toLowerCase(),f=ILLUSTRATION_ALIAS[n]||(ILLUSTRATED.has(n)?slug(n):'');return f?`img/exercises/${f}.png`:''};
const vecTile=(e,size)=>`<span class="xp ${size}" style="--h:${muscleHue(e.muscle)}"><svg viewBox="0 0 64 64" aria-hidden="true">${fig(F[exPic(e.name)])}</svg></span>`;
/* Illustration if one exists (falls back to the vector tile if the file fails to load), else vector tile. */
const xp=(e,size='')=>{if(e.imageData)return `<span class="xp ${size}" style="--h:${muscleHue(e.muscle)}"><img src="${e.imageData}" alt="${esc(e.name)} illustration"></span>`;const src=illustrationOf(e);return src?`<img class="exercise-icon ${size}" src="${src}" alt="" loading="lazy" decoding="async" onerror="this.hidden=true;this.nextElementSibling.hidden=false">${vecTile(e,size).replace('class="xp','hidden class="xp')}`:vecTile(e,size)};
const exerciseDetailImage=e=>{if(e.imageData)return `<img class="exercise-detail-image" src="${e.imageData}" alt="${esc(e.name)} illustration">`;const src=illustrationOf(e);return src?`<img class="exercise-detail-image" src="${src}" alt="${esc(e.name)} illustration" decoding="async" onerror="this.remove()">`:''};
