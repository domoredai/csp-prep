/*=============================================
   CSP Exam Prep — Diagram registry (pilot: 1.3 machine guarding)
   Original schematic SVGs, drawn for this study tool.
   =============================================*/
window.CSP_DIAGRAMS = {
  'fixed-guard': {
    titleZh: '固定防护罩',
    titleEn: 'Fixed Guard',
    level: '工程控制 · 被动式',
    descZh: '永久固定在机器上的物理屏障，把操作点、传动带、齿轮等危险部位罩住。工人无需任何动作就能被保护，是机器防护中最可靠的形式之一（29 CFR 1910.212）。',
    descEn: 'A physical barrier permanently attached to the machine around the point of operation or transmission parts. It works passively — no worker action required.',
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="固定防护罩示意图">
  <rect x="248" y="120" width="130" height="72" rx="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="276" y="146" width="52" height="24" rx="4" fill="var(--dg-muted)" stroke="var(--dg-line)"/>
  <text x="302" y="163" text-anchor="middle" font-size="12" fill="var(--dg-bg)">MACHINE</text>
  <circle cx="313" cy="96" r="34" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
  <circle cx="313" cy="96" r="8" fill="var(--dg-line)"/>
  <path d="M313 62 V130 M279 96 H347 M289 72 L337 120 M337 72 L289 120" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M255 112 A58 58 0 0 1 371 112 L371 132 L255 132 Z" fill="var(--dg-accent)" fill-opacity=".22" stroke="var(--dg-accent)" stroke-width="3"/>
  <circle cx="265" cy="124" r="4" fill="var(--dg-accent)"/><circle cx="361" cy="124" r="4" fill="var(--dg-accent)"/>
  <circle cx="265" cy="72" r="4" fill="var(--dg-accent)"/><circle cx="361" cy="72" r="4" fill="var(--dg-accent)"/>
  <path d="M60 150 H190" stroke="var(--dg-line)" stroke-width="10" stroke-linecap="round"/>
  <circle cx="205" cy="150" r="17" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="222" y="140" width="16" height="20" rx="5" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M238 150 H254" stroke="var(--dg-warn)" stroke-width="3" stroke-dasharray="4 4"/>
  <text x="246" y="166" font-size="11" fill="var(--dg-warn)">stop</text>
  <text x="20" y="28" font-size="14" font-weight="700" fill="var(--dg-text)">Fixed guard</text>
  <text x="20" y="46" font-size="12" fill="var(--dg-muted)">bolted physical barrier — passive</text>
  <line x1="288" y1="40" x2="310" y2="73" stroke="var(--dg-muted)" stroke-width="1.5"/>
  <text x="198" y="34" font-size="11" fill="var(--dg-muted)">bolted on</text>
  <text x="20" y="190" font-size="11" fill="var(--dg-muted)">手被挡住 · worker is kept out</text>
</svg>`
  },

  'interlocked-guard': {
    titleZh: '联锁防护罩',
    titleEn: 'Interlocked Guard',
    level: '工程控制 · 主动式',
    descZh: '防护门（罩）上装联锁开关：门一打开，开关断开控制回路，机器不能启动或立即停机；门关好才能运行。用于需要经常打开的防护部位。',
    descEn: 'A guard with an interlock switch: opening the guard opens the control circuit so the machine cannot start (or stops). The guard must be closed for operation.',
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="联锁防护罩示意图">
  <rect x="236" y="72" width="140" height="122" rx="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="318" cy="128" r="30" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M318 98 V158 M288 128 H348 M297 107 L339 149 M339 107 L297 149" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="318" y="176" text-anchor="middle" font-size="12" fill="var(--dg-muted)">hazard zone</text>
  <line x1="236" y1="72" x2="214" y2="54" stroke="var(--dg-accent)" stroke-width="8" stroke-linecap="round"/>
  <circle cx="236" cy="72" r="6" fill="var(--dg-accent)"/>
  <path d="M214 54 A110 110 0 0 1 196 148" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="5 5"/>
  <text x="170" y="60" font-size="11" fill="var(--dg-accent)">door open</text>
  <rect x="222" y="142" width="26" height="32" rx="4" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
  <circle cx="235" cy="152" r="4" fill="var(--dg-accent)"/><path d="M235 156 V168" stroke="var(--dg-accent)" stroke-width="3"/>
  <text x="150" y="190" font-size="11" fill="var(--dg-accent)">interlock switch / 联锁开关</text>
  <path d="M248 158 H270 V196 H120 V40 H210" fill="none" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="4 4"/>
  <rect x="64" y="24" width="94" height="34" rx="6" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="82" cy="41" r="7" fill="var(--dg-warn)"/>
  <text x="96" y="45" font-size="12" fill="var(--dg-text)">STOP</text>
  <text x="20" y="76" font-size="14" font-weight="700" fill="var(--dg-text)">Interlocked guard</text>
  <text x="20" y="94" font-size="11" fill="var(--dg-muted)">guard opens → switch opens →</text>
  <text x="20" y="108" font-size="11" fill="var(--dg-muted)">control circuit stops the machine</text>
</svg>`
  },

  'light-curtain': {
    titleZh: '光电保护装置（光幕）',
    titleEn: 'Presence-Sensing Device (Light Curtain)',
    level: '工程控制 · 主动式',
    descZh: '发射器与接收器之间形成多束红外光束。手或身体遮断任意光束，装置立即发出停止信号。它不形成物理屏障，必须按安全距离安装（如 ISO 13855）。',
    descEn: 'An emitter and receiver create a set of infrared beams. Breaking any beam sends a stop signal. It is not a physical barrier and must be installed at the proper safety distance (e.g. ISO 13855).',
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="光幕示意图">
  <rect x="84" y="34" width="24" height="158" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="288" y="34" width="24" height="158" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <g stroke="var(--dg-warn)" stroke-width="2">
    <line x1="108" y1="52" x2="288" y2="52"/><line x1="108" y1="76" x2="288" y2="76"/>
    <line x1="108" y1="100" x2="288" y2="100"/><line x1="108" y1="148" x2="288" y2="148"/><line x1="108" y1="172" x2="288" y2="172"/>
  </g>
  <line x1="108" y1="124" x2="288" y2="124" stroke="var(--dg-warn)" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M34 124 H88" stroke="var(--dg-line)" stroke-width="10" stroke-linecap="round"/>
  <circle cx="102" cy="124" r="15" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="112" y="114" width="30" height="20" rx="5" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="124" y="90" font-size="11" fill="var(--dg-warn)">beam broken</text>
  <path d="M124 96 L128 108" stroke="var(--dg-warn)" stroke-width="1.5"/>
  <rect x="338" y="70" width="70" height="110" rx="6" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="352" y="88" width="42" height="28" rx="3" fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M373 118 V160" stroke="var(--dg-line)" stroke-width="4"/>
  <path d="M360 160 H386" stroke="var(--dg-line)" stroke-width="5"/>
  <text x="373" y="196" text-anchor="middle" font-size="11" fill="var(--dg-muted)">press</text>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Light curtain</text>
  <text x="20" y="208" font-size="11" fill="var(--dg-muted)">emitter → beams → receiver · broken beam = STOP signal</text>
</svg>`
  },

  'two-hand-trip': {
    titleZh: '双手控制装置（双手 trip）',
    titleEn: 'Two-Hand Trip Control',
    level: '工程控制 · 主动式',
    descZh: '必须用双手同时按下两个分开的按钮，机器才启动一个行程；松开任意一只手即停止。按钮间距要足够大，使一只手无法同时按到两个按钮。它不能代替其他防护。',
    descEn: 'Both hands must press two separated buttons simultaneously to start the machine cycle; releasing either hand stops it. Buttons are spaced so one hand cannot reach both. It does not replace other safeguards.',
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="双手控制装置示意图">
  <rect x="250" y="34" width="130" height="90" rx="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="300" y="58" width="30" height="44" rx="4" fill="var(--dg-accent)" fill-opacity=".35" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M315 102 V124" stroke="var(--dg-line)" stroke-width="4"/>
  <path d="M300 124 H330" stroke="var(--dg-line)" stroke-width="5"/>
  <text x="315" y="152" text-anchor="middle" font-size="11" fill="var(--dg-muted)">press / ram</text>
  <path d="M270 190 H350" stroke="var(--dg-line)" stroke-width="4"/>
  <rect x="292" y="190" width="70" height="18" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="88" y="166" width="230" height="16" rx="5" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="132" cy="162" r="13" fill="var(--dg-ok)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="272" cy="162" r="13" fill="var(--dg-ok)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M40 150 Q70 132 98 150 Q108 160 100 166 Q86 168 78 156" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M382 150 Q352 132 324 150 Q314 160 322 166 Q336 168 344 156" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M132 162 V206 H272 V162" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="4 4"/>
  <text x="202" y="214" text-anchor="middle" font-size="10" fill="var(--dg-accent)">wired together — press both</text>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Two-hand trip control</text>
  <text x="20" y="42" font-size="11" fill="var(--dg-muted)">both buttons pressed together → cycle; release either → stop</text>
  <line x1="150" y1="132" x2="254" y2="132" stroke="var(--dg-muted)" stroke-width="1.5"/>
  <text x="202" y="126" text-anchor="middle" font-size="10" fill="var(--dg-muted)">spaced apart</text>
</svg>`
  },

  'pull-back': {
    titleZh: '拉回装置',
    titleEn: 'Pull-Back Device',
    level: '工程控制 · 主动式（辅助）',
    descZh: '用腕带和拉索把操作者的手与机器的危险行程联动：当滑块/模具下行时，拉索把手拉出危险区。它依赖正确调节与维护，属于主动式辅助装置，不如固定防护罩可靠。',
    descEn: 'A wrist cuff and cable linked to the machine stroke pull the operator\'s hand away from the point of operation as the ram descends. It requires proper adjustment and maintenance and is an active, secondary device.',
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="拉回装置示意图">
  <circle cx="52" cy="58" r="20" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M52 80 V170" stroke="var(--dg-line)" stroke-width="10" stroke-linecap="round"/>
  <path d="M52 98 H130" stroke="var(--dg-line)" stroke-width="9" stroke-linecap="round"/>
  <circle cx="136" cy="98" r="14" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="122" y="84" width="28" height="28" rx="5" fill="none" stroke="var(--dg-warn)" stroke-width="4"/>
  <path d="M150 92 Q230 36 300 66" fill="none" stroke="var(--dg-accent)" stroke-width="2"/>
  <circle cx="300" cy="66" r="9" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M309 66 H356 V148" fill="none" stroke="var(--dg-accent)" stroke-width="2"/>
  <rect x="300" y="148" width="115" height="42" rx="6" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="336" y="112" width="44" height="36" rx="4" fill="var(--dg-accent)" fill-opacity=".32" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M358 108 V92 M350 100 L358 108 L366 100" stroke="var(--dg-line)" stroke-width="3" fill="none"/>
  <rect x="326" y="166" width="60" height="14" rx="3" fill="var(--dg-accent)" fill-opacity=".5" stroke="var(--dg-accent)"/>
  <path d="M238 96 Q196 120 150 100" stroke="var(--dg-muted)" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/>
  <text x="188" y="120" font-size="10" fill="var(--dg-muted)">cable pulls hand back ↶</text>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Pull-back device</text>
  <text x="20" y="42" font-size="11" fill="var(--dg-muted)">ram descends → cable pulls the wrist away from the die</text>
  <text x="20" y="208" font-size="10" fill="var(--dg-muted)">wrist cuff · cable · pulley — active, needs adjustment</text>
</svg>`
  }
};
