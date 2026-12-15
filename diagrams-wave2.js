/*=============================================
   CSP Exam Prep — Wave 2 diagram additions (D2/D3, weeks 5-11)
   Physical examples from the control-hierarchy / evidence / failure-mode /
   HAZOP tables, plus PPE devices. Original schematic SVGs + numbered labels.
   =============================================*/
(function() {
  function calloutHtml(labels) {
    return '\n  <g class="dg-callout">\n' + labels.map(function(l) {
      return '    <circle cx="' + l.x + '" cy="' + l.y + '" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>\n' +
        '    <text x="' + l.x + '" y="' + (l.y + 4) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">' + l.n + '</text>';
    }).join('\n') + '\n  </g>\n';
  }
  function add(id, def) {
    def.labels.forEach(function(l, i) { l.n = i + 1; });
    def.svg = def.svg.replace('</svg>', calloutHtml(def.labels) + '</svg>');
    window.CSP_DIAGRAMS[id] = def;
  }

  add('respirator', {
    titleZh: '呼吸器（过滤式半面罩）', titleEn: 'Half-Mask Respirator', level: '个人防护装备 · PPE',
    descZh: '过滤式呼吸器靠面罩密合和滤盒/滤棉去除空气中的颗粒物或气体。只用于空气中污染物浓度已知且氧气充足的场所；缺氧或 IDLH 环境要用供气式/自给式呼吸器。',
    descEn: 'An air-purifying respirator uses a tight face seal and filter cartridges to remove particles or gases. It needs adequate oxygen and known contaminant levels; IDLH or oxygen-deficient atmospheres need supplied-air/SCBA.',
    labels: [
      { x: 205, y: 92, zh: '面罩（密合脸部）', en: 'Facepiece', note: '必须与脸部密合，漏气就失效' },
      { x: 110, y: 142, zh: '滤盒 / 滤棉', en: 'Cartridge / filter', note: '按污染物种类选择，不是通用' },
      { x: 318, y: 72, zh: '头带', en: 'Head straps', note: '固定面罩并保持密封' },
      { x: 320, y: 156, zh: '吸气 / 呼气阀', en: 'Valves', note: '空气经滤盒进入，呼出气体经呼气阀排出' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="半面罩呼吸器示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Half-mask respirator</text>
  <path d="M110 62 Q205 18 300 62" fill="none" stroke="var(--dg-line)" stroke-width="5"/>
  <path d="M110 62 Q205 40 300 62" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="142" y="80" width="126" height="86" rx="22" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M150 112 Q205 92 260 112" fill="none" stroke="var(--dg-muted)" stroke-width="2"/>
  <rect x="85" y="110" width="46" height="46" rx="8" fill="var(--dg-accent)" fill-opacity=".25" stroke="var(--dg-accent)" stroke-width="2"/>
  <rect x="279" y="110" width="46" height="46" rx="8" fill="var(--dg-accent)" fill-opacity=".25" stroke="var(--dg-accent)" stroke-width="2"/>
  <circle cx="205" cy="150" r="12" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M195 150 H215 M205 140 V160" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M130 92 H84 M290 92 H336" stroke="var(--dg-line)" stroke-width="3"/>
</svg>`
  });

  add('safety-gloves', {
    titleZh: '防护手套', titleEn: 'Safety Gloves', level: '个人防护装备 · PPE',
    descZh: '防护手套保护手部免受化学品、割伤、磨损、热或电的危险。要根据具体危险选择材质（如丁腈耐化学品、皮革防割/耐磨），没有一种手套能防所有物质。',
    descEn: 'Gloves protect hands from chemicals, cuts, abrasion, heat or electricity. Choose the material for the specific hazard; no single glove protects against everything.',
    labels: [
      { x: 165, y: 70, zh: '手套主体', en: 'Glove body', note: '按危险选材质（丁腈、皮革等）' },
      { x: 290, y: 150, zh: '长袖口', en: 'Long cuff', note: '盖住手腕和前臂，防止液体流入' },
      { x: 160, y: 162, zh: '掌心防滑 / 耐磨面', en: 'Grip / abrasion surface', note: '增强握持、减少磨损' },
      { x: 320, y: 55, zh: '注意：不同化学品不同手套', en: 'Check compatibility', note: '查 SDS；不是所有手套都能防所有化学品' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 460 220" role="img" aria-label="防护手套示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Safety gloves</text>
  <path d="M210 190 L150 88 Q140 68 158 60 L176 56 L154 42 Q148 28 164 26 L204 50 L206 24 Q208 10 222 16 L232 46 L244 24 Q252 12 264 22 L262 54 L282 34 Q294 24 302 38 L282 80 L292 88 Q306 100 296 120 L260 190 Z"
        fill="var(--dg-accent)" fill-opacity=".2" stroke="var(--dg-line)" stroke-width="2.5"/>
  <path d="M198 176 H272" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M174 100 H236 M180 114 H246" stroke="var(--dg-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <path d="M292 150 Q300 166 290 182" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
</svg>`
  });

  add('hard-hat', {
    titleZh: '安全帽', titleEn: 'Hard Hat', level: '个人防护装备 · PPE',
    descZh: '安全帽保护头部免受坠落物、撞击和飞溅物伤害。帽壳分散冲击力，内部悬挂系统缓冲吸能；要按危险选择类型并正确佩戴、系好下颏带。',
    descEn: 'A hard hat protects the head from falling objects, impacts and splash. The shell spreads the force and the suspension absorbs energy; wear it correctly with the chin strap fastened.',
    labels: [
      { x: 220, y: 46, zh: '帽壳', en: 'Shell', note: '分散冲击力，按危险选类型' },
      { x: 100, y: 104, zh: '帽檐', en: 'Brim', note: '挡雨、挡上方落物' },
      { x: 330, y: 120, zh: '悬挂系统 / 缓冲带', en: 'Suspension', note: '把帽壳与头顶隔开并吸能' },
      { x: 250, y: 180, zh: '下颏带', en: 'Chin strap', note: '防止仰头或风大时脱落' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="安全帽示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Hard hat</text>
  <path d="M112 108 Q118 48 210 36 Q302 48 308 108 Z" fill="var(--dg-accent)" fill-opacity=".25" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M80 108 H340 Q350 108 340 122 H80 Q70 122 80 108 Z" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M128 126 Q210 100 292 126" fill="none" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="M134 126 Q130 166 170 190 M286 126 Q290 166 250 190" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M170 190 Q210 204 250 190" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
</svg>`
  });

  add('safety-glasses', {
    titleZh: '安全眼镜 / 护目镜', titleEn: 'Safety Glasses', level: '个人防护装备 · PPE',
    descZh: '抗冲击镜片保护眼睛免受飞溅物、碎屑、粉尘和雾滴伤害。侧护翼挡住侧面飞来的颗粒；有化学飞溅风险时要选密封式护目镜/面屏。',
    descEn: 'Impact-resistant lenses protect the eyes from flying fragments, dust and splashes. Side shields block particles from the side; chemical splash needs sealed goggles or a face shield.',
    labels: [
      { x: 142, y: 72, zh: '抗冲击镜片', en: 'Impact-resistant lens', note: '挡住正面飞来的颗粒' },
      { x: 76, y: 122, zh: '侧护翼', en: 'Side shield', note: '挡住侧面的碎屑、粉尘' },
      { x: 350, y: 96, zh: '镜腿', en: 'Temple arm', note: '固定眼镜，位置要贴合' },
      { x: 260, y: 180, zh: '贴合眉线 / 面部密封', en: 'Fit / seal', note: '化学飞溅需密封式护目镜' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="安全眼镜示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Safety glasses</text>
  <rect x="84" y="78" width="122" height="74" rx="22" fill="var(--dg-accent)" fill-opacity=".18" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="220" y="78" width="122" height="74" rx="22" fill="var(--dg-accent)" fill-opacity=".18" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M206 96 Q213 104 220 96" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M84 98 L38 82 M342 98 L388 82" stroke="var(--dg-line)" stroke-width="4"/>
  <path d="M84 132 Q70 118 62 98 M342 132 Q356 118 364 98" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M84 140 Q180 154 260 140 Q300 150 342 140" fill="none" stroke="var(--dg-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
</svg>`
  });

  add('hearing-protection', {
    titleZh: '听力防护（耳罩 / 耳塞）', titleEn: 'Hearing Protection', level: '个人防护装备 · PPE',
    descZh: '护听器降低到达耳朵的噪声：耳罩把耳廓罩住，耳塞塞入耳道。它是噪声控制的最后一道防线——应先做源头、路径的工程控制（1910.95 要求可行时优先）。',
    descEn: 'Hearing protection reduces noise reaching the ear — earmuffs cover the ear, earplugs seal the ear canal. It is the last line after feasible engineering and work-practice controls.',
    labels: [
      { x: 142, y: 72, zh: '耳罩杯', en: 'Ear cup', note: '隔声外壳，内部有吸声材料' },
      { x: 235, y: 52, zh: '头带', en: 'Headband', note: '把耳罩压在耳朵上' },
      { x: 330, y: 142, zh: '耳垫密封', en: 'Ear cushion seal', note: '漏一条缝就会大幅降低效果' },
      { x: 302, y: 185, zh: '耳塞也是护听器', en: 'Earplugs (alternative)', note: '塞入耳道；同样需要正确佩戴' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="听力防护耳罩示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Hearing protection (earmuffs)</text>
  <path d="M120 82 Q120 28 210 28 Q300 28 300 82" fill="none" stroke="var(--dg-line)" stroke-width="8"/>
  <rect x="84" y="82" width="66" height="110" rx="26" fill="var(--dg-accent)" fill-opacity=".25" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="254" y="82" width="66" height="110" rx="26" fill="var(--dg-accent)" fill-opacity=".25" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="140" y="94" width="14" height="86" rx="7" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="250" y="94" width="14" height="86" rx="7" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M70 150 Q50 140 50 170 Q50 196 80 190" fill="none" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M340 150 Q360 140 360 170 Q360 196 330 190" fill="none" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="4 4"/>
</svg>`
  });

  add('safety-shoes', {
    titleZh: '安全鞋（钢头防护鞋）', titleEn: 'Safety Shoes', level: '个人防护装备 · PPE',
    descZh: '安全鞋保护脚部免受坠落物砸伤、刺穿、滑倒和电击：钢/复合包头承受冲击，防刺穿中底挡住钉子等尖锐物，防滑外底提供抓地力。',
    descEn: 'Safety footwear protects against falling objects, punctures, slips and electrical hazards: a steel/composite toe cap, puncture-resistant midsole and slip-resistant outsole.',
    labels: [
      { x: 152, y: 118, zh: '钢包头 / 复合包头', en: 'Steel / composite toe', note: '承受落物冲击，保护脚趾' },
      { x: 90, y: 188, zh: '防滑外底', en: 'Slip-resistant outsole', note: '提供抓地力，防止滑倒' },
      { x: 280, y: 190, zh: '防刺穿中底', en: 'Puncture-resistant midsole', note: '挡住钉子等尖锐物刺入' },
      { x: 300, y: 106, zh: '鞋帮 / 高帮', en: 'Upper / high ankle', note: '保护脚踝和脚背' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="安全鞋示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Safety shoes</text>
  <path d="M60 156 L102 156 L120 104 L196 104 L214 146 L312 154 Q350 156 350 176 L350 184 L60 184 Z" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M84 146 L84 184 L124 184 L124 128 Z" fill="var(--dg-accent)" fill-opacity=".35" stroke="var(--dg-accent)" stroke-width="2"/>
  <rect x="58" y="174" width="296" height="18" rx="4" fill="var(--dg-line)"/>
  <path d="M130 150 L190 150 M138 164 L200 164" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="M154 128 H188" stroke="var(--dg-accent)" stroke-width="3" stroke-dasharray="5 4"/>
</svg>`
  });

  add('fall-arrest-harness', {
    titleZh: '全身式安全带（防坠系统 PFAS）', titleEn: 'Full-Body Harness / PFAS', level: '个人防护装备 · PPE',
    descZh: '个人防坠系统由锚固点、全身式安全带和连接器（系索或自缩式救生索）组成。属于主动防护：必须正确穿戴、挂在背部 D 形环上，并尽量把锚固点放在头顶上方、减少坠落距离。',
    descEn: 'A PFAS = anchorage + full-body harness + connector (lanyard or SRL). It is active protection: wear it correctly, attach at the dorsal D-ring, anchor above the head where possible to reduce free fall.',
    labels: [
      { x: 148, y: 96, zh: '全身式安全带', en: 'Full-body harness', note: '肩带、胸带、腿带固定身体' },
      { x: 295, y: 100, zh: '背部 D 形环（挂点）', en: 'Dorsal D-ring', note: '连接器挂在这里，不是挂在腰带上' },
      { x: 250, y: 40, zh: '锚固点', en: 'Anchorage', note: '尽量在头顶上方；能承受冲击载荷' },
      { x: 330, y: 170, zh: '连接器 / 系索', en: 'Connector / lanyard', note: '减少自由坠落距离' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="全身式安全带示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Full-body harness (PFAS)</text>
  <path d="M70 46 H360" stroke="var(--dg-line)" stroke-width="8"/>
  <rect x="204" y="46" width="16" height="16" rx="3" fill="var(--dg-accent)"/>
  <path d="M212 62 Q240 86 240 112" fill="none" stroke="var(--dg-accent)" stroke-width="2.5"/>
  <circle cx="176" cy="74" r="16" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M176 90 V166 M176 110 L126 132 M176 110 L226 132 M176 166 L150 210 M176 166 L202 210" stroke="var(--dg-line)" stroke-width="6" stroke-linecap="round"/>
  <path d="M150 112 Q176 122 202 112 M146 144 H206 M150 164 H202" fill="none" stroke="var(--dg-accent)" stroke-width="4"/>
  <rect x="230" y="110" width="18" height="18" rx="5" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
</svg>`
  });

  add('local-exhaust-ventilation', {
    titleZh: '局部排风（LEV）', titleEn: 'Local Exhaust Ventilation (LEV)', level: '工程控制 · 通风',
    descZh: '局部排风在污染物产生的位置用罩口就近捕集，经风管、过滤/净化后由风机排走，不让污染物进入工人呼吸区。关键：罩口要靠近污染源、风量和风速足够，排出的空气不能回到工作区。',
    descEn: 'LEV captures contaminants at or near the source with a hood, then removes them through ducting, a filter and a fan. Keep the hood close to the source with enough airflow; do not recirculate contaminated air.',
    labels: [
      { x: 96, y: 140, zh: '污染源（产尘/产气）', en: 'Contaminant source', note: '焊接、打磨、化学反应等' },
      { x: 190, y: 100, zh: '就近捕集的罩口', en: 'Capture hood', note: '越靠近源头越有效' },
      { x: 250, y: 62, zh: '风管', en: 'Duct', note: '把含污染物的空气带走' },
      { x: 336, y: 92, zh: '风机', en: 'Fan', note: '提供抽风动力' },
      { x: 336, y: 166, zh: '过滤 / 净化后排放', en: 'Filter / safe discharge', note: '不能把污染物送回工作区' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="局部排风系统示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Local exhaust ventilation (LEV)</text>
  <rect x="36" y="162" width="104" height="22" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M78 160 Q88 136 100 148 Q108 128 116 148 Q124 136 132 160" fill="var(--dg-warn)" fill-opacity=".45" stroke="var(--dg-warn)" stroke-width="2"/>
  <path d="M52 114 L150 114 L124 94 L78 94 Z" fill="var(--dg-accent)" fill-opacity=".28" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M124 94 V48 H296 V100" fill="none" stroke="var(--dg-line)" stroke-width="12"/>
  <rect x="286" y="100" width="74" height="46" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M300 112 L346 112 M300 136 L346 136" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="5 4"/>
  <circle cx="374" cy="72" r="26" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M374 50 V94 M352 72 H396 M360 57 L388 87 M388 57 L360 87" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M330 104 H382 V132" fill="none" stroke="var(--dg-line)" stroke-width="8"/>
  <path d="M374 142 V162 M366 154 L374 162 L382 154" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M92 118 C88 104 96 98 98 84 M110 120 C106 106 114 102 118 92" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="4 4"/>
</svg>`
  });

  add('cctv-camera', {
    titleZh: '闭路电视摄像头（CCTV）', titleEn: 'CCTV Camera', level: '证据收集 · 数字证据',
    descZh: '闭路电视摄像头把现场画面录到录像机/NVR，属于数字证据（digital evidence）。调查时要注意保存原始文件、记录时间戳和证据链（chain of custody），防止被覆盖或改动。',
    descEn: 'A CCTV camera records the scene to a recorder/NVR, producing digital evidence. Preserve the original file, note timestamps and maintain chain of custody to avoid overwriting or tampering.',
    labels: [
      { x: 142, y: 58, zh: '摄像头机身', en: 'Camera body', note: '固定或可转动监控' },
      { x: 256, y: 80, zh: '镜头 / 视野范围', en: 'Lens / field of view', note: '对准事故相关区域' },
      { x: 62, y: 118, zh: '安装支架', en: 'Mount', note: '固定在墙面或顶棚' },
      { x: 332, y: 160, zh: '录像机 / 存储（NVR）', en: 'Recorder / storage', note: '保存原始影像、时间戳与证据链' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="闭路电视摄像头示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">CCTV camera (digital evidence)</text>
  <path d="M28 96 H66 L86 62" fill="none" stroke="var(--dg-line)" stroke-width="7"/>
  <rect x="82" y="56" width="124" height="48" rx="12" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <circle cx="220" cy="80" r="20" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <circle cx="220" cy="80" r="7" fill="var(--dg-accent)"/>
  <path d="M242 62 L330 32 M242 100 L330 130" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="5 4"/>
  <path d="M330 32 Q356 80 330 130" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="5 4"/>
  <rect x="292" y="144" width="102" height="54" rx="6" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="306" y="162" width="50" height="6" fill="var(--dg-accent)"/>
  <circle cx="374" cy="182" r="5" fill="var(--dg-ok)"/>
  <path d="M120 104 Q126 120 120 138" fill="none" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="4 4"/>
</svg>`
  });

  add('access-control-reader', {
    titleZh: '门禁读卡器', titleEn: 'Access-Control Reader', level: '证据收集 · 数字证据',
    descZh: '读卡器读取门禁卡/工牌，控制器判断权限后开锁，并记录谁在什么时间进出。门禁日志（access-control logs）是调查事故时确认人员位置与时间线的重要数字证据。',
    descEn: 'A reader scans a badge, the controller checks access rights, unlocks the door and logs who entered and when. Access-control logs are digital evidence for placing people on the timeline.',
    labels: [
      { x: 140, y: 92, zh: '门禁读卡器', en: 'Badge reader', note: '读取卡/工牌，判断权限' },
      { x: 76, y: 142, zh: '门禁卡 / 工牌', en: 'Access badge', note: '进出人员持有的凭证' },
      { x: 270, y: 118, zh: '电控门锁', en: 'Electric door lock', note: '权限通过才开锁' },
      { x: 326, y: 178, zh: '门禁日志 / 控制器', en: 'Access log / controller', note: '记录谁、何时、进出门 → 调查时间线' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="门禁读卡器示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Access-control reader</text>
  <rect x="108" y="60" width="64" height="76" rx="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="120" y="72" width="40" height="20" rx="3" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M126 108 H158 M126 120 H148" stroke="var(--dg-muted)" stroke-width="2"/>
  <path d="M72 102 L36 110 L72 148 L84 140 L64 124 L86 116 Z" fill="var(--dg-accent)" fill-opacity=".35" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M292 46 V186 M292 46 H380" fill="none" stroke="var(--dg-line)" stroke-width="6"/>
  <rect x="292" y="104" width="34" height="24" rx="4" fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M172 98 H292" fill="none" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="4 4"/>
  <rect x="228" y="160" width="124" height="42" rx="5" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M240 172 H336 M240 182 H318 M240 192 H330" stroke="var(--dg-muted)" stroke-width="1.5"/>
</svg>`
  });

  add('seized-bearing', {
    titleZh: '轴承卡死', titleEn: 'Seized Bearing', level: '失效模式 · 设备故障',
    descZh: '轴承因缺润滑、过热、磨损或污染而卡死，转轴无法转动。这是“失效模式”（failure mode）——描述它怎样失效；缺润滑/温度过高是失效原因（failure cause）。',
    descEn: 'A bearing seizes when lubrication is lost, temperature rises or wear/debris jams it; the shaft cannot turn. This is the failure mode (how it fails); poor lubrication or high temperature is the cause.',
    labels: [
      { x: 150, y: 160, zh: '轴承', en: 'Bearing', note: '卡住、不能转动' },
      { x: 238, y: 76, zh: '转轴', en: 'Shaft', note: '因轴承卡死而停转' },
      { x: 250, y: 147, zh: '发热 / 卡死点', en: 'Heat / binding point', note: '红热表示过热' },
      { x: 342, y: 134, zh: '轴承座', en: 'Housing', note: '固定轴承的部件' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="轴承卡死示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Seized bearing (failure mode)</text>
  <rect x="232" y="94" width="124" height="76" rx="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="242" y="112" width="104" height="40" rx="6" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="286" y="72" width="16" height="120" fill="var(--dg-line)"/>
  <circle cx="294" cy="132" r="26" fill="none" stroke="var(--dg-warn)" stroke-width="4"/>
  <path d="M274 112 l16 16 M296 112 l-16 16" stroke="var(--dg-warn)" stroke-width="3"/>
  <path d="M294 66 Q282 54 292 42 Q302 54 294 66" fill="var(--dg-warn)" fill-opacity=".4" stroke="var(--dg-warn)" stroke-width="2"/>
  <path d="M318 64 Q328 50 334 68 M324 86 Q340 74 348 88" fill="none" stroke="var(--dg-warn)" stroke-width="2" stroke-dasharray="4 3"/>
  <path d="M234 132 H256 M250 126 L256 132 L250 138" fill="none" stroke="var(--dg-accent)" stroke-width="2"/>
</svg>`
  });

  add('stuck-open-valve', {
    titleZh: '阀门卡在开启位置', titleEn: 'Valve Stuck Open', level: '失效模式 · 设备故障',
    descZh: '阀门本应关闭或调节，但阀芯/闸板卡在开启位置，流体持续通过。会导致流量超预期、容器溢出或无法隔离能量。',
    descEn: 'A valve that should be shut or throttled is stuck open, so flow continues. This can cause excess flow, overflow or failure to isolate energy.',
    labels: [
      { x: 210, y: 133, zh: '阀体', en: 'Valve body', note: '安装在管线上' },
      { x: 286, y: 60, zh: '阀杆 / 手轮', en: 'Stem / handwheel', note: '手轮转不动或已到位但阀板未闭合' },
      { x: 216, y: 84, zh: '闸板卡在开启位置', en: 'Gate stuck open', note: '失效模式' },
      { x: 310, y: 174, zh: '流体仍通过', en: 'Flow continues', note: '不能隔离/流量超预期' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="阀门卡在开启位置示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Valve stuck open</text>
  <path d="M30 128 H160 M244 128 H390 M250 128 L286 100 L322 128 L286 156 Z" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M160 128 L190 108 L190 148 Z M244 128 L214 108 L214 148 Z" fill="var(--dg-accent)" fill-opacity=".35" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="280" y="56" width="12" height="48" fill="var(--dg-line)"/>
  <circle cx="286" cy="48" r="20" fill="none" stroke="var(--dg-line)" stroke-width="4"/>
  <path d="M286 68 V102" stroke="var(--dg-warn)" stroke-width="4"/>
  <path d="M48 114 H128 M56 108 L48 114 L56 120" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M334 128 H380 M372 122 L380 128 L372 134" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
</svg>`
  });

  add('cracked-weld', {
    titleZh: '焊缝开裂', titleEn: 'Cracked Weld', level: '失效模式 · 结构失效',
    descZh: '焊接接头出现裂纹（crack），可能是疲劳、应力集中、氢致开裂或焊接缺陷造成。裂纹会扩展并可能导致结构断裂，属于失效模式，不是失效原因。',
    descEn: 'A crack in a welded joint may come from fatigue, stress concentration, hydrogen embrittlement or a welding defect. It can propagate to structural failure — this is a failure mode.',
    labels: [
      { x: 118, y: 94, zh: '母材（钢板）', en: 'Base plates', note: '两块被连接的金属板' },
      { x: 224, y: 82, zh: '焊缝', en: 'Weld bead', note: '连接两块母材的焊接金属' },
      { x: 250, y: 134, zh: '裂纹', en: 'Crack', note: '红色锯齿线；会扩展' },
      { x: 338, y: 166, zh: '应力集中 / 失效起点', en: 'Stress concentration', note: '裂纹尖端应力最高' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="焊缝开裂示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Cracked weld (failure mode)</text>
  <rect x="40" y="70" width="160" height="80" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="200" y="70" width="170" height="80" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M192 78 L198 78 L194 94 L200 112 L193 130 L199 146 L193 154 L192 154 Z" fill="var(--dg-accent)" fill-opacity=".5" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M250 100 L238 112 L252 124 L236 138 L250 150 L240 162" fill="none" stroke="var(--dg-warn)" stroke-width="4"/>
  <path d="M196 96 Q228 90 244 100 M196 136 Q222 142 236 138" fill="none" stroke="var(--dg-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <path d="M60 82 H180 M60 138 H180" stroke="var(--dg-muted)" stroke-width="1.5" stroke-dasharray="5 5"/>
</svg>`
  });

  add('blocked-pipe', {
    titleZh: '管道堵塞', titleEn: 'Blocked Pipe', level: '失效模式 · 流动异常',
    descZh: '管道内部被沉积物、腐蚀产物或异物部分或完全堵住，流量减少或没有流量（HAZOP 的 LESS / NONE 偏差）。可能导致上游压力升高、下游断流。',
    descEn: 'Sediment, corrosion products or debris partly or fully block a pipe, reducing or stopping flow (HAZOP LESS/NONE deviation). Upstream pressure may rise while downstream flow is lost.',
    labels: [
      { x: 62, y: 96, zh: '管道', en: 'Pipe', note: '工艺物料经过的管道' },
      { x: 208, y: 98, zh: '堵塞物（沉积 / 异物）', en: 'Blockage / debris', note: '部分或完全堵住流道' },
      { x: 344, y: 154, zh: '流量减少 / 无流量', en: 'Reduced or no flow', note: '下游流量下降' },
      { x: 70, y: 174, zh: '上游压力升高', en: 'Upstream pressure rise', note: '注意超压或管道破裂风险' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="管道堵塞示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Blocked pipe</text>
  <rect x="30" y="98" width="360" height="64" rx="8" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M30 106 H390 M30 154 H390" stroke="var(--dg-muted)" stroke-width="1.5"/>
  <path d="M48 130 H150 M142 124 L150 130 L142 136" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M164 102 Q186 118 162 130 Q188 140 166 158 L236 158 L246 138 L230 122 L246 104 Z" fill="var(--dg-warn)" fill-opacity=".5" stroke="var(--dg-warn)" stroke-width="2"/>
  <circle cx="196" cy="114" r="5" fill="var(--dg-warn)"/><circle cx="214" cy="146" r="6" fill="var(--dg-warn)"/><circle cx="182" cy="136" r="4" fill="var(--dg-warn)"/>
  <path d="M260 130 H286" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M300 130 H360 M352 124 L360 130 L352 136" fill="none" stroke="var(--dg-accent)" stroke-width="2" opacity=".55"/>
  <path d="M84 166 V184 M76 176 L84 184 L92 176" fill="none" stroke="var(--dg-warn)" stroke-width="2"/>
</svg>`
  });

  add('centrifugal-pump', {
    titleZh: '离心泵', titleEn: 'Centrifugal Pump', level: '设备 · 流体输送',
    descZh: '离心泵用电动机带动叶轮旋转，把液体从中心吸入口甩向外缘的排出口并增压。若泵入口堵塞、空转（气蚀/抽空）或轴承损坏，就会“pump failure”，导致无流量或流量不足。',
    descEn: 'A centrifugal pump spins an impeller with a motor, throwing liquid from the center suction to the outer discharge and raising pressure. Blocked suction, running dry/cavitation or bearing failure causes pump failure and no/low flow.',
    labels: [
      { x: 128, y: 64, zh: '泵壳（蜗壳）', en: 'Pump casing', note: '收集从叶轮甩出的液体' },
      { x: 170, y: 116, zh: '叶轮', en: 'Impeller', note: '旋转把液体甩向外缘' },
      { x: 82, y: 142, zh: '吸入口', en: 'Suction inlet', note: '液体从这里进入泵中心' },
      { x: 300, y: 62, zh: '排出口', en: 'Discharge', note: '增压后的液体从这里排出' },
      { x: 320, y: 154, zh: '电动机 / 驱动', en: 'Motor / drive', note: '带动叶轮旋转' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="离心泵示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Centrifugal pump</text>
  <circle cx="196" cy="118" r="68" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M196 114 Q230 92 248 106 L252 86 H284 V86" fill="none" stroke="var(--dg-line)" stroke-width="8"/>
  <path d="M240 118 Q224 156 192 166 Q160 156 152 124" fill="none" stroke="var(--dg-line)" stroke-width="14" stroke-linecap="round"/>
  <circle cx="196" cy="118" r="34" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M196 88 V148 M166 118 H226 M174 96 L218 140 M218 96 L174 140" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M42 118 H126 M62 112 L42 118 L62 124" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <rect x="276" y="112" width="102" height="60" rx="6" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M276 142 H240" stroke="var(--dg-line)" stroke-width="5"/>
  <text x="327" y="146" text-anchor="middle" font-size="12" fill="var(--dg-text)">MOTOR</text>
  <path d="M274 92 V76 H292" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
</svg>`
  });

  add('check-valve', {
    titleZh: '止回阀（单向阀）', titleEn: 'Check Valve', level: '设备 · 防止倒流',
    descZh: '止回阀只允许流体朝一个方向通过：正向流动把阀瓣推开；一旦流动反向或停止，阀瓣在弹簧/重力作用下关闭，阻止倒流（backflow/back-siphoning）。它失效时可能反向流动。',
    descEn: 'A check valve allows flow in one direction only: forward flow pushes the disc open; reverse flow closes it to prevent backflow/back-siphoning. If it fails, reverse flow becomes possible.',
    labels: [
      { x: 208, y: 140, zh: '阀体', en: 'Valve body', note: '安装在管线上' },
      { x: 208, y: 88, zh: '阀瓣（可转动）', en: 'Disc / flapper', note: '正向被推开，反向关闭' },
      { x: 278, y: 62, zh: '铰链 / 弹簧', en: 'Hinge / spring', note: '让阀瓣自动回位关闭' },
      { x: 80, y: 86, zh: '正向流动（允许）', en: 'Forward flow OK', note: '箭头从左向右' },
      { x: 320, y: 172, zh: '反向流动被阀瓣挡住', en: 'Reverse flow blocked', note: '阀瓣关闭 → 不能倒流' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="止回阀示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Check valve (prevents reverse flow)</text>
  <rect x="30" y="108" width="140" height="54" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="250" y="108" width="144" height="54" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M170 108 L218 118 L218 152 L170 162 Z" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M218 108 L248 108 L248 162 L218 162" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M196 138 L206 60 L234 138 Z" fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-line)" stroke-width="3"/>
  <circle cx="212" cy="60" r="8" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M56 132 H136 M128 126 L136 132 L128 138" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M322 132 H282 M302 120 L282 132 L302 144" fill="none" stroke="var(--dg-accent)" stroke-width="3" stroke-dasharray="5 4"/>
  <path d="M290 100 V116 M280 110 L290 120 L300 110" fill="none" stroke="var(--dg-muted)" stroke-width="2"/>
</svg>`
  });

  add('pipe-leak', {
    titleZh: '管道泄漏', titleEn: 'Pipe Leak', level: '失效模式 · 泄漏',
    descZh: '管道出现裂缝、孔洞或连接处失效，管内物料在压差作用下泄漏出来。HAZOP 的 LESS 偏差可表现为泄漏；泄漏可能是易燃、有毒或高压的，要及时隔离、警戒并处理。',
    descEn: 'A crack, hole or joint failure lets material escape because of pressure difference. Under HAZOP a leak is a LESS deviation; released material may be flammable, toxic or under pressure.',
    labels: [
      { x: 82, y: 94, zh: '管道', en: 'Pipe', note: '承受内部压力' },
      { x: 210, y: 96, zh: '泄漏点（裂纹/孔）', en: 'Leak point', note: '裂纹、孔洞或接头失效' },
      { x: 234, y: 170, zh: '泄漏出的物料', en: 'Released material', note: '可能易燃、有毒或高压' },
      { x: 326, y: 112, zh: '压差推动泄漏', en: 'Pressure drives release', note: '管内压力 > 环境压力' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="管道泄漏示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Pipe leak (HAZOP LESS deviation)</text>
  <rect x="28" y="94" width="360" height="58" rx="6" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M28 104 H388 M28 142 H388" stroke="var(--dg-muted)" stroke-width="1.5"/>
  <path d="M186 94 L206 106 L190 120 L208 134 L190 152" fill="none" stroke="var(--dg-warn)" stroke-width="4"/>
  <path d="M210 140 Q226 160 208 182 M198 140 Q182 166 198 190 M222 136 Q244 158 232 178" fill="none" stroke="var(--dg-warn)" stroke-width="3" stroke-dasharray="4 4"/>
  <circle cx="208" cy="194" r="4" fill="var(--dg-warn)"/><circle cx="232" cy="186" r="3" fill="var(--dg-warn)"/><circle cx="190" cy="198" r="3" fill="var(--dg-warn)"/>
  <path d="M70 122 H130 M122 116 L130 122 L122 128" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M330 124 H370 M362 118 L370 124 L362 130" fill="none" stroke="var(--dg-accent)" stroke-width="3" opacity=".7"/>
</svg>`
  });

  add('corrosion', {
    titleZh: '腐蚀（腐蚀产物）', titleEn: 'Corrosion', level: '失效模式 · 材料退化',
    descZh: '金属与介质（水、酸、盐、湿气）发生化学/电化学作用，生成锈蚀产物并使管壁变薄、强度下降。腐蚀产物（corrosion product）进入流体还会成为 HAZOP 的“额外组分/杂质”。',
    descEn: 'Chemical/electrochemical attack by water, acid, salt or moisture produces corrosion products and thins the pipe wall. Corrosion product entering the flow is an EXTRA component/impurity in HAZOP.',
    labels: [
      { x: 144, y: 100, zh: '金属管壁', en: 'Metal pipe wall', note: '被腐蚀后变薄' },
      { x: 250, y: 132, zh: '锈蚀 / 腐蚀产物', en: 'Rust / corrosion product', note: '进入流体成为杂质' },
      { x: 78, y: 168, zh: '潮湿 / 化学介质', en: 'Moisture / chemicals', note: '水、酸、盐等加速腐蚀' },
      { x: 330, y: 92, zh: '壁厚变薄 → 泄漏/破裂', en: 'Thinning → leak / rupture', note: '剩余强度下降' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="管道腐蚀示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Corrosion (wall thinning)</text>
  <rect x="36" y="86" width="350" height="74" rx="8" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M40 94 H382" stroke="var(--dg-line)" stroke-width="8"/>
  <path d="M86 86 Q104 106 92 126 Q112 142 96 160 M128 86 Q142 110 128 128 Q146 142 136 160 M168 86 Q180 102 168 124 Q186 142 174 160" fill="none" stroke="var(--dg-warn)" stroke-width="4" opacity=".65"/>
  <path d="M100 108 Q116 116 104 128 Q122 136 112 148 M142 102 Q160 112 146 126 Q164 136 152 148" fill="none" stroke="var(--dg-warn)" stroke-width="3" stroke-dasharray="4 3"/>
  <circle cx="110" cy="170" r="4" fill="var(--dg-warn)"/><circle cx="140" cy="176" r="3" fill="var(--dg-warn)"/><circle cx="168" cy="168" r="3" fill="var(--dg-warn)"/>
  <path d="M300 90 H350 M300 148 H350" stroke="var(--dg-muted)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <path d="M250 170 V190 M242 182 L250 190 L258 182" fill="none" stroke="var(--dg-accent)" stroke-width="2"/>
</svg>`
  });

  add('alarm-horn-strobe', {
    titleZh: '声光报警器', titleEn: 'Alarm Horn / Strobe', level: '安全设施 · 报警',
    descZh: '声光报警器在检测到异常时发出声音（喇叭）和闪光（频闪灯），提醒人员采取行动。它是事件树里的第一道“屏障/保障措施”（safeguard）之一，但需要人员听到并响应。',
    descEn: 'A horn/strobe sounds an audible alarm and flashes a light when an abnormal condition is detected. It is one safeguard in an event tree, but it still depends on people hearing and responding.',
    labels: [
      { x: 120, y: 80, zh: '喇叭（声音警报）', en: 'Horn / audible alarm', note: '高分贝声音提醒现场人员' },
      { x: 300, y: 80, zh: '频闪灯（视觉警报）', en: 'Strobe / visual alarm', note: '高噪声区也能看见' },
      { x: 216, y: 144, zh: '安装底座', en: 'Mounting base', note: '固定在墙面或顶棚' },
      { x: 300, y: 176, zh: '报警信号触发', en: 'Alarm signal / trigger', note: '由探测器或控制系统触发' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="声光报警器示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Alarm horn / strobe</text>
  <path d="M96 104 H176 V152 H96 Z" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M96 104 L66 84 L66 172 L96 152 Z" fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-line)" stroke-width="3"/>
  <circle cx="84" cy="128" r="10" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="292" cy="112" r="30" fill="var(--dg-warn)" fill-opacity=".3" stroke="var(--dg-warn)" stroke-width="3"/>
  <path d="M292 82 V142 M262 112 H322 M271 91 L313 133 M313 91 L271 133" stroke="var(--dg-warn)" stroke-width="2"/>
  <rect x="180" y="128" width="84" height="28" rx="4" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M40 100 Q20 128 40 156 M56 110 Q42 128 56 146" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M328 100 Q350 112 344 138 M344 94 Q366 116 356 148" fill="none" stroke="var(--dg-warn)" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M300 146 Q324 166 300 186 M320 146 Q344 166 320 186" fill="none" stroke="var(--dg-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
</svg>`
  });

  add('containment-dike', {
    titleZh: '围堰 / 二次围堵', titleEn: 'Containment Dike', level: '工程控制 · 二次防护',
    descZh: '围堰（dike/bund）围在储罐或危险物料区周围，形成二次围堵：储罐泄漏时把液体收在围堰内，防止扩散到排水沟、土壤或水源。要留出足够容积并保持排水阀关闭/受控。',
    descEn: 'A dike or bund around a tank forms secondary containment: leaked liquid is held inside instead of reaching drains, soil or water. Size it for sufficient volume and keep the drain valve closed/controlled.',
    labels: [
      { x: 120, y: 66, zh: '储罐 / 容器', en: 'Tank / vessel', note: '可能泄漏的危险物料容器' },
      { x: 292, y: 140, zh: '围堰（防溢堤）', en: 'Dike / bund', note: '形成二次围堵，留住泄漏物' },
      { x: 160, y: 174, zh: '泄漏液体被围住', en: 'Spill contained', note: '不扩散到排水沟/土壤' },
      { x: 344, y: 100, zh: '排水阀（受控关闭）', en: 'Drain valve', note: '平时关闭，防止泄漏物流出' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="围堰二次围堵示意图">
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Containment dike (secondary containment)</text>
  <rect x="52" y="76" width="110" height="78" rx="12" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <text x="107" y="120" text-anchor="middle" font-size="11" fill="var(--dg-text)">TANK</text>
  <path d="M44 176 H316 V196 H44 Z" fill="var(--dg-muted)" fill-opacity=".45" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M64 174 Q120 158 184 174 Q232 162 296 176 Z" fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M300 178 H360 V154 H300 Z" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <circle cx="330" cy="166" r="8" fill="var(--dg-warn)"/>
  <path d="M330 166 H370" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M186 176 Q220 150 256 174" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="4 4"/>
</svg>`
  });
})();
