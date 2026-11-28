/* ==========================================================
   PENCIL ART — hand-drawn graphite icons for "Usage instructions".
   Each icon = outline path (l) + light hatching (h), drawn on a
   120x120 grid and roughened with an SVG displacement filter so it
   looks like a pencil sketch. Add or edit icons in PENCIL below;
   PENCIL_MAP picks an icon from the instruction text.
   ========================================================== */
const PENCIL={
  bed:{l:'M14 38v72M14 82h92v28M20 82V70h86v12M26 70c0-9 6-13 16-13h14v13M62 70v12M14 110v4M106 110v4M40 94h50',h:'M70 74l8-3M84 74l8-3M32 62l6-3M30 100h60'},
  sofa:{l:'M20 72V50a10 10 0 0110-10h60a10 10 0 0110 10v22M10 72a8 8 0 0116 0v18h68V72a8 8 0 0116 0v26H10zM24 98v8M96 98v8M60 62v28',h:'M34 52h16M70 52h16M30 78h24M66 78h24'},
  curtain:{l:'M14 24h92M20 24c-5 22 5 42-2 72h28c-7-30 3-50-2-72M100 24c5 22-5 42 2 72H74c7-30-3-50 2-72M50 40h20v38H50zM60 40v38M50 59h20',h:'M26 34c2 18-2 34 1 56M38 34c2 18-2 34 1 56M82 34c-2 18 2 34-1 56M94 34c-2 18 2 34-1 56'},
  cabinet:{l:'M24 18h72v88H24zM60 18v88M24 64h72M52 40v12M68 40v12M52 78v12M68 78v12M30 106v6M90 106v6',h:'M30 26l24 0M66 26l24 0M30 70h18M72 70h18'},
  corner:{l:'M18 22l42 20 42-20M60 42v68M18 22v72l42 16M102 22v72l-42 16M54 50l0 0M44 62h.5M52 76h.5M70 70h.5M76 84h.5',h:'M24 40l30 14M24 54l30 14M96 40L66 54M96 54L66 68'},
  drain:{l:'M60 24a38 38 0 100 76 38 38 0 000-76zM60 38a24 24 0 100 48 24 24 0 000-48zM44 62h32M46 52h28M46 72h28M52 44h16M52 80h16',h:'M26 44l10-8M22 60l8-6M84 38l8 8'},
  sink:{l:'M14 62h92v44H14zM14 62h92M46 62v44M74 62v44M30 62v-9h36v9M48 53V36a9 9 0 0118 0v6M66 42h8',h:'M20 74l20 0M20 86l20 0M80 74l20 0M80 86l20 0'},
  appliance:{l:'M32 14h56v94H32zM32 50h56M42 26v16M42 60v26M32 108v6M88 108v6',h:'M60 62l22 0M60 72l22 0M60 82l22 0M60 22l22 0'},
  window:{l:'M24 16h72v64H24zM60 16v64M24 48h72M14 80h92v10H14zM22 90v14M98 90v14',h:'M30 24l22 18M30 36l16 12M68 56l22 18M68 68l16 10'},
  bin:{l:'M36 38h48l-5 68H41zM28 38h64M48 38v-9h24v9M50 54v42M60 54v42M70 54v42',h:'M40 44l4 56M80 44l-4 56'},
  gas:{l:'M42 38h36v66a8 8 0 01-8 8H50a8 8 0 01-8-8zM52 38v-9h16v9M56 29v-9h8v9M42 62h36M42 86h36',h:'M48 68v14M54 68v14M48 92v12'},
  room:{l:'M14 58L60 20l46 38M24 52v54h72V52M50 106V76h20v30M32 66h12v12H32zM76 66h12v12H76z',h:'M24 108h72M54 80h12M34 70h8M78 70h8'},
  door:{l:'M34 14h52v96H34zM42 22h36v80H42zM70 62h4M92 50c8 4 8 20 0 24M92 74l-6-2M92 74l2-7',h:'M46 30l28 0M46 42l28 0M46 54l20 0'},
  spray:{l:'M44 54h30v54a6 6 0 01-6 6H50a6 6 0 01-6-6zM52 54V42h14v12M56 42v-8h14M76 34l10-6M80 40l14-2M78 47l12 6M88 30l.5 0M96 44l.5 0',h:'M50 66h18M50 78h18M50 90h18'},
  clock:{l:'M60 22a38 38 0 100 76 38 38 0 000-76zM60 38v24l16 10M60 26v4M60 90v4M28 60h4M88 60h4',h:'M34 40l6 4M34 80l6-4M82 40l-6 4'},
  food:{l:'M18 88h84M26 88a34 34 0 0168 0M60 52v-8M52 44h16M22 96h76',h:'M38 78a22 22 0 0122-22M44 84a16 16 0 0116-16'},
  label:{l:'M30 16h60v92H30zM40 34h40M40 46h40M40 58h26M40 74h40M40 86h22M76 80l6 6 12-14',h:'M36 24h48'},
  calendar:{l:'M22 28h76v76H22zM22 48h76M42 18v18M78 18v18M38 64h8M56 64h8M74 64h8M38 82h8M56 82h8M72 84l6 6 12-14',h:'M28 34h64'},
  chalk:{l:'M28 86l40-36 11 12-40 36zM28 86l-7 14 15-6M68 50l-5-6M20 108h82M34 108l-.5 0',h:'M24 106h8M42 106h8M60 106h8M78 106h8'},
  child:{l:'M14 38h92M60 38V16h18v22M30 74a8 8 0 100 .1M30 82v18M16 92l14-6 14 6M30 100l-9 12M30 100l9 12M76 80l22 22M98 80L76 102',h:'M64 22h10M64 28h10'},
  coil:{l:'M60 60a4 4 0 014-4 8 8 0 018 8 12 12 0 01-12 12 16 16 0 01-16-16 20 20 0 0120-20 24 24 0 0124 24 28 28 0 01-28 28M30 100h60M48 100l12-14 12 14M58 30c-6-6 6-10 0-18',h:'M36 104h48'},
  flame:{l:'M60 18c8 16 24 26 24 48a24 24 0 01-48 0c0-14 8-20 14-30 2 10 6 12 10 6 2-8 0-14 0-24zM60 62c4 8 10 10 10 18a10 10 0 01-20 0c0-6 6-10 10-18z',h:'M40 74l4 8M80 74l-4 8'},
  plug:{l:'M40 60h40v20a20 20 0 01-40 0zM50 60V40M70 60V40M60 100v14M46 40h8M66 40h8',h:'M48 72h24M50 82h20'},
  battery:{l:'M22 44h68v36H22zM90 54h10v16H90zM58 48l-12 18h14l-8 14 20-24H60z',h:'M28 50v24'},
  refill:{l:'M40 46h22v10l8 8v44H32V64l8-8zM44 46v-9h14v9M82 78h22v28H82zM88 78V68M98 78V68M44 82h14',h:'M38 90h26M38 98h26'},
  syringe:{l:'M22 98l46-46M58 38l26 26M50 46l26 26M82 30l14 14M90 22l14 14M22 98l-6 8 8-6M96 100a4 4 0 100 .1M82 106a3 3 0 100 .1',h:'M40 80l14-14M46 86l14-14'},
  switch:{l:'M42 22h36v76H42zM50 34h20v30H50zM60 76v8M82 56c10 2 14 14 6 24M88 80l-6-2M88 80l1-7',h:'M52 40h16M52 48h16M52 56h16'},
  racquet:{l:'M60 12c16 0 28 14 28 32S76 76 60 76 32 62 32 44s12-32 28-32zM60 76v32M54 108h12M42 20c18 16 18 36 0 52M78 20c-18 16-18 36 0 52M34 44h52M36 30h48M36 58h48M20 70c-8 8-8 22 0 30',h:'M92 94l.5 0M98 86l.5 0'},
  warn:{l:'M60 18L106 100H14zM60 48v30M60 88l.5 0',h:'M36 92h48M44 80h32'},
  pad:{l:'M22 28l76-6 6 70-76 8zM40 62c0-8 8-14 18-14s16 6 16 14-8 12-16 12-18-4-18-12zM74 56a6 6 0 100 .1M40 70c-8 4-12 12-6 20',h:'M30 36l60-4M32 100l66-6M62 52l-3 0'},
  wall:{l:'M16 22h88v72H16zM16 46h88M16 70h88M44 22v24M76 22v24M30 46v24M62 46v24M90 46v24M44 70v24M76 70v24M24 106h72',h:'M20 108h80'},
  check:{l:'M50 20a30 30 0 100 60 30 30 0 000-60zM72 72l30 30M38 50l10 10 16-20',h:'M30 36l8-6'}
};

/* keyword -> icon. First match wins. */
const PENCIL_MAP=[
  [/under beds|\bbeds?\b/i,'bed'],[/sofa/i,'sofa'],[/curtain/i,'curtain'],[/cabinet|cupboard/i,'cabinet'],
  [/^spray/i,'spray'],[/corner|crack|\bgaps?\b|\bdots\b/i,'corner'],[/drain/i,'drain'],[/sink|kitchen/i,'sink'],
  [/fridge|appliance/i,'appliance'],[/\bsills?\b/i,'window'],[/dustbin|dispose|\bbin\b/i,'bin'],[/gas cylinder|cylinder/i,'gas'],
  [/close doors|\bdoors?\b/i,'door'],[/time stated|leave the room|undisturbed/i,'clock'],[/food/i,'food'],
  [/reapply|whenever|re-application/i,'calendar'],[/label|directed/i,'label'],[/draw a line|along the path|chalk/i,'chalk'],
  [/children|pets|out of reach/i,'child'],[/flammable|smoulder|smolder|light one end/i,'flame'],[/coil/i,'coil'],
  [/plug in|unplug|switch on/i,'plug'],[/indicator|charging|battery/i,'battery'],[/refill|machine/i,'refill'],
  [/injection|dispense/i,'syringe'],[/safety switch|press|release the switch/i,'switch'],[/swing|racquet/i,'racquet'],
  [/mesh|touch/i,'warn'],[/open the pad|\bpad\b/i,'pad'],[/\bwall\b/i,'wall'],[/check|replace/i,'check'],
  [/room|veranda/i,'room'],[/\brats?\b/i,'pad']
];

function pencilKey(text){const m=PENCIL_MAP.find(r=>r[0].test(text));return m?m[1]:null}
function pencilSVG(text,n){
  const k=pencilKey(text),p=k&&PENCIL[k];
  if(!p)return `<svg class="pencil" viewBox="0 0 120 120" aria-hidden="true"><g class="pl" filter="url(#pencilRough)"><path d="M60 20a40 40 0 100 80 40 40 0 000-80z"/></g><text x="60" y="76" text-anchor="middle">${n}</text></svg>`;
  return `<svg class="pencil" viewBox="0 0 120 120" aria-hidden="true"><g class="pl2" filter="url(#pencilRough2)"><path d="${p.l}"/></g><g class="pl" filter="url(#pencilRough)"><path d="${p.l}"/></g>${p.h?`<g class="ph" filter="url(#pencilRough2)"><path d="${p.h}"/></g>`:''}</svg>`;
}
/* shared roughen filters (added once) */
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>'+
 '<filter id="pencilRough" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter>'+
 '<filter id="pencilRough2" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>'+
 '</defs></svg>');
