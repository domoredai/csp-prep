/*=============================================
   CSP Exam Prep — Wave 1 diagram additions (D1, weeks 1-4)
   Original schematic SVGs; loaded after diagrams.js.
   =============================================*/
Object.assign(window.CSP_DIAGRAMS, {

  'vacuum-lift-assist': {
    titleZh: '真空辅助吊具', titleEn: 'Vacuum Lift Assist', level: '工程控制 · 替代人工搬运',
    descZh: '用真空吸盘吸住板件/箱体，由吊臂或助力臂提起和移动，代替人工抬举和搬运，降低腰部与肩部负荷。属于用设备替代人工搬运的工程控制。',
    descEn: 'Vacuum cups grip a panel or box so a hoist or manipulator can lift and move it instead of manual lifting.',
    labels: [
      { n: 1, zh: "吊臂 / 吊架", en: "Overhead beam", note: "支撑并提起吸盘的吊具" },
      { n: 2, zh: "真空吸盘", en: "Vacuum cup", note: "吸住板件/箱体，替代人手抬举" },
      { n: 3, zh: "被搬运的板件 / 箱体", en: "Panel / box", note: "负载由吊具承担，不由工人腰椎承担" },
      { n: 4, zh: "操作者", en: "Worker", note: "只需引导方向，不需要自己抬举" },
      { n: 5, zh: "提升方向", en: "Lift direction", note: "吸盘吸住后向上提起" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="真空辅助吊具示意图">
  <path d="M30 34 H390" stroke="var(--dg-line)" stroke-width="6"/>
  <path d="M150 34 V70" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="128" y="70" width="44" height="24" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M150 94 V116" stroke="var(--dg-line)" stroke-width="4"/>
  <ellipse cx="150" cy="118" rx="58" ry="14" fill="var(--dg-accent)" fill-opacity=".25" stroke="var(--dg-accent)" stroke-width="3"/>
  <circle cx="112" cy="132" r="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="188" cy="132" r="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="96" y="140" width="108" height="42" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="150" y="166" text-anchor="middle" font-size="11" fill="var(--dg-text)">panel / box</text>
  <path d="M86 126 V100 M78 108 L86 100 L94 108" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <circle cx="330" cy="112" r="16" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M330 128 V178 M330 150 L300 164 M330 150 L360 164 M330 178 L312 208 M330 178 L348 208" stroke="var(--dg-line)" stroke-width="4" stroke-linecap="round"/>
  <path d="M350 150 L368 138" stroke="var(--dg-line)" stroke-width="4" stroke-linecap="round"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Vacuum lift assist</text>
  <g class="dg-callout">
    <circle cx="390" cy="20" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="390" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="210" cy="106" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="210" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="108" cy="154" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="108" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="392" cy="112" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="392" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="58" cy="104" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="58" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'trench-shoring': {
    titleZh: '沟槽支护', titleEn: 'Trench Shoring', level: '工程控制 · 防护',
    descZh: '在沟槽两壁安装支撑（木板/钢板 + 螺杆或液压撑），顶住两侧土壁，防止坍塌。属于沟槽的主动防护系统（支护）。',
    descEn: 'Shoring consists of wall plates held apart by screws or hydraulic jacks to support the trench walls and prevent cave-in.',
    labels: [
      { n: 1, zh: "沟槽土壁", en: "Trench wall / soil", note: "有坍塌风险的土体" },
      { n: 2, zh: "挡土侧板", en: "Wall plate", note: "贴紧土壁，承受土压力" },
      { n: 3, zh: "横向撑杆", en: "Strut", note: "顶住左右侧板，防止沟壁向内塌" },
      { n: 4, zh: "螺旋 / 液压千斤顶", en: "Screw or hydraulic jack", note: "把撑杆顶紧的调节装置" },
      { n: 5, zh: "沟槽内作业人员", en: "Worker inside", note: "在支护完成后再进入沟槽" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="沟槽支护示意图">
  <rect x="20" y="40" width="380" height="160" fill="var(--dg-fill)" opacity=".45"/>
  <rect x="110" y="40" width="36" height="150" fill="var(--dg-bg)" stroke="var(--dg-muted)" stroke-width="2"/>
  <rect x="274" y="40" width="36" height="150" fill="var(--dg-bg)" stroke="var(--dg-muted)" stroke-width="2"/>
  <rect x="92" y="58" width="20" height="132" fill="var(--dg-accent)" fill-opacity=".35" stroke="var(--dg-accent)" stroke-width="2"/>
  <rect x="308" y="58" width="20" height="132" fill="var(--dg-accent)" fill-opacity=".35" stroke="var(--dg-accent)" stroke-width="2"/>
  <rect x="112" y="78" width="196" height="10" fill="var(--dg-line)"/>
  <rect x="112" y="142" width="196" height="10" fill="var(--dg-line)"/>
  <rect x="190" y="68" width="40" height="30" rx="3" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
  <rect x="190" y="132" width="40" height="30" rx="3" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
  <circle cx="54" cy="70" r="9" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M54 70 V58 M54 70 L64 76" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Trench shoring</text>
  <text x="110" y="214" font-size="10" fill="var(--dg-muted)">wall plates + jacks hold soil back · worker inside</text>
  <g class="dg-callout">
    <circle cx="54" cy="102" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="54" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="78" cy="108" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="78" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="260" cy="64" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="260" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="160" cy="112" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="160" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="32" cy="56" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="32" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'welding-fume-extractor': {
    titleZh: '焊接烟尘抽排器', titleEn: 'Welding Fume Extractor', level: '工程控制 · 局部排风',
    descZh: '在焊接电弧附近放置可移动的抽排罩/抽排臂，把产生的金属烟尘在源头捕集并经过滤后排出，防止焊工吸入。',
    descEn: 'A movable extraction hood or arm placed close to the welding arc captures fume at the source and pulls it through a filter.',
    labels: [
      { n: 1, zh: "焊接电弧 / 烟尘源", en: "Arc / fume source", note: "焊接时产生的金属烟尘" },
      { n: 2, zh: "抽排罩", en: "Extraction hood", note: "尽量靠近电弧，在源头捕集烟尘" },
      { n: 3, zh: "抽排臂 / 软管", en: "Extraction arm / hose", note: "把含尘空气送往过滤装置" },
      { n: 4, zh: "过滤箱 / 风机", en: "Filter box / fan", note: "过滤烟尘并把干净空气排出" },
      { n: 5, zh: "焊接工作台", en: "Welding table", note: "工件放在这里焊接" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="焊接烟尘抽排器示意图">
  <rect x="24" y="166" width="372" height="14" fill="var(--dg-fill)" stroke="var(--dg-line)"/>
  <path d="M150 166 H250 V120 H150 Z" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M244 154 L268 166" stroke="var(--dg-line)" stroke-width="4"/>
  <circle cx="268" cy="160" r="7" fill="var(--dg-warn)"/>
  <path d="M262 148 l12 6 M268 144 l6 14" stroke="var(--dg-warn)" stroke-width="2"/>
  <path d="M232 90 Q270 96 306 66" fill="none" stroke="var(--dg-accent)" stroke-width="14" stroke-linecap="round"/>
  <path d="M306 66 L336 52 L350 82 L312 96 Z" fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M320 100 H384 V160 H320 Z" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="352" y="136" text-anchor="middle" font-size="10" fill="var(--dg-text)">filter</text>
  <path d="M246 122 Q262 108 292 92 M242 130 Q256 118 288 102" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="4 4"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Welding fume extractor</text>
  <text x="20" y="44" font-size="11" fill="var(--dg-muted)">extraction hood close to the arc captures fume at the source</text>
  <g class="dg-callout">
    <circle cx="286" cy="136" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="286" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="332" cy="46" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="332" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="250" cy="74" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="250" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="360" cy="150" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="360" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="172" cy="146" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="172" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'laboratory-fume-hood': {
    titleZh: '实验室通风橱', titleEn: 'Laboratory Fume Hood', level: '工程控制 · 局部排风',
    descZh: '带玻璃视窗（sash）的封闭工作柜：前面留出开口吸入空气，把柜内产生的蒸气/气体从顶部排走，保护操作人员。柜前不能堆放杂物。',
    descEn: 'An enclosed cabinet with a sliding sash. Room air is drawn through the face opening and exhausted out the top, keeping vapours away from the worker.',
    labels: [
      { n: 1, zh: '通风橱外壳', en: 'Cabinet body', note: '把工作腔与实验室隔开' },
      { n: 2, zh: '可滑动玻璃视窗（蓝色带）', en: 'Sash', note: '上下拉动调节开口' },
      { n: 3, zh: '工作腔（蓝色边框内）', en: 'Work chamber', note: '蒸气与反应在其中进行' },
      { n: 4, zh: '烧瓶 + 加热板', en: 'Flask on hot plate', note: '产生蒸气的实验装置' },
      { n: 5, zh: '排风管（上方黑色方块）', en: 'Exhaust duct', note: '把废气带向排风机 / 室外' },
      { n: 6, zh: '排风方向', en: 'Exhaust airflow', note: '废气被抽向上方排出' },
      { n: 7, zh: '室内空气进入', en: 'Inward room air', note: '从视窗下方的开口被吸入（face velocity）' },
      { n: 8, zh: '蒸气', en: 'Vapour', note: '被向内气流带向排风口，不向外扩散' }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 460 250" role="img" aria-label="实验室通风橱示意图">
  <text x="16" y="22" font-size="14" font-weight="700" fill="var(--dg-text)">Laboratory fume hood</text>
  <!-- 1: cabinet body -->
  <rect x="120" y="50" width="230" height="164" rx="6" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <!-- 2: sash (blue band) -->
  <rect x="132" y="68" width="206" height="40" fill="var(--dg-accent)" fill-opacity=".28" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M150 88 H188" stroke="var(--dg-accent)" stroke-width="3" stroke-linecap="round"/>
  <!-- 3: work chamber -->
  <rect x="132" y="108" width="206" height="94" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
  <!-- 4: flask on hot plate -->
  <rect x="222" y="152" width="28" height="16" rx="3" fill="var(--dg-accent)" fill-opacity=".2" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M228 168 H244 L268 196 H204 Z" fill="var(--dg-accent)" fill-opacity=".22" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M220 190 H252" stroke="var(--dg-accent)" stroke-width="2"/>
  <rect x="198" y="196" width="78" height="8" rx="2" fill="var(--dg-line)"/>
  <circle cx="211" cy="200" r="2.5" fill="var(--dg-warn)"/>
  <!-- 8: vapour waves -->
  <path d="M236 146 q-6 -6 0 -12 q6 -6 0 -12 M248 146 q6 -6 0 -12 q-6 -6 0 -12" fill="none" stroke="var(--dg-warn)" stroke-width="2" stroke-dasharray="4 3"/>
  <!-- 5: exhaust duct -->
  <rect x="214" y="20" width="34" height="30" fill="var(--dg-muted)" stroke="var(--dg-line)" stroke-width="2"/>
  <!-- 6: exhaust arrow -->
  <path d="M231 20 V6 M222 14 L231 4 L240 14" fill="none" stroke="var(--dg-accent)" stroke-width="2.5"/>
  <!-- 7: room air entering through the face opening -->
  <g stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="5 4" fill="none">
    <path d="M34 124 H112 M34 144 H112 M34 166 H112"/>
  </g>
  <g fill="var(--dg-accent)">
    <path d="M112 118 L122 124 L112 130 Z"/><path d="M112 138 L122 144 L112 150 Z"/><path d="M112 160 L122 166 L112 172 Z"/>
  </g>
  <!-- callout badges -->
  <g class="dg-callout">
    <circle cx="136" cy="64" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="136" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="316" cy="88" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="316" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="316" cy="128" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="316" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="182" cy="186" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="182" y="190" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="264" cy="34" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="264" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
    <circle cx="254" cy="10" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="254" y="14" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">6</text>
    <circle cx="72" cy="114" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="72" y="118" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">7</text>
    <circle cx="270" cy="140" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="270" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">8</text>
  </g>
</svg>`
  },

  'canopy-hood': {
    titleZh: '伞形罩（顶罩）', titleEn: 'Canopy Hood', level: '工程控制 · 局部排风',
    descZh: '悬在污染源上方的伞形顶罩，靠热气流上升把污染物捕入罩内并排走。适合焊接、熔融、烹饪等热源上方；罩口离源头越远，所需风量越大。',
    descEn: 'A canopy hood above the source captures rising hot air and contaminants. The farther the hood is from the source, the more airflow is needed.',
    labels: [
      { n: 1, zh: "伞形罩", en: "Canopy hood", note: "悬在污染源上方，捕集上升的热气流" },
      { n: 2, zh: "排风管", en: "Exhaust duct", note: "把罩内污染的空气抽走" },
      { n: 3, zh: "热源 / 污染源", en: "Hot source", note: "焊接、熔融、烹饪等产生热气和污染物的设备" },
      { n: 4, zh: "上升的热气流 / 污染物", en: "Rising hot air / contaminants", note: "被伞形罩吸入并排走" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="伞形罩示意图">
  <path d="M118 58 L302 58 L256 92 L164 92 Z" fill="var(--dg-accent)" fill-opacity=".25" stroke="var(--dg-accent)" stroke-width="3"/>
  <rect x="196" y="20" width="28" height="40" fill="var(--dg-muted)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M196 176 H302 V196 H196 Z" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M224 172 Q232 140 240 160 Q248 130 256 160 Q264 140 274 172" fill="var(--dg-warn)" fill-opacity=".55" stroke="var(--dg-warn)" stroke-width="2"/>
  <path d="M214 150 C204 126 220 112 224 98 M250 144 C242 120 260 112 258 98 M278 150 C286 128 278 112 280 98" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M232 86 L238 98 M226 86 L230 98" stroke="var(--dg-accent)" stroke-width="2"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Canopy hood</text>
  <text x="20" y="212" font-size="10" fill="var(--dg-muted)">hot air rises into the hood — keep the hood close to the source</text>
  <text x="308" y="188" font-size="10" fill="var(--dg-muted)">hot source</text>
  <g class="dg-callout">
    <circle cx="140" cy="72" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="140" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="236" cy="38" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="236" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="320" cy="184" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="320" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="288" cy="120" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="288" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
  </g>
</svg>`
  },

  'dust-collector': {
    titleZh: '除尘器', titleEn: 'Dust Collector', level: '工程控制 · 通风除尘',
    descZh: '含尘气流经管道进入除尘器（旋风分离或布袋/滤筒），粉尘被分离落入灰斗，净化后的空气由风机排出。',
    descEn: 'Dust-laden air is pulled through ductwork into a collector (cyclone or fabric filter). Dust drops into the hopper and cleaned air is exhausted.',
    labels: [
      { n: 1, zh: "含尘空气入口", en: "Dirty-air inlet", note: "含粉尘的空气从管道进入除尘器" },
      { n: 2, zh: "除尘器本体", en: "Collector body", note: "滤袋/滤筒或旋风分离区，把粉尘从空气里分离" },
      { n: 3, zh: "灰斗（收集粉尘）", en: "Hopper", note: "分离下来的粉尘落到这里集中清理" },
      { n: 4, zh: "风机", en: "Fan", note: "产生负压，把空气抽过除尘器" },
      { n: 5, zh: "净化后的空气排出", en: "Clean-air outlet", note: "除尘后的空气从出口排出" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="除尘器示意图">
  <path d="M30 66 H120 V96" fill="none" stroke="var(--dg-line)" stroke-width="12"/>
  <path d="M90 70 H116" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="4 4"/>
  <path d="M150 36 H252 V112 L228 142 H174 L150 112 Z" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M150 58 H252 M150 80 H252" stroke="var(--dg-muted)" stroke-width="1.5" stroke-dasharray="4 4"/>
  <path d="M174 142 L190 184 H222 L228 142" fill="var(--dg-warn)" fill-opacity=".25" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="180" y="184" width="54" height="20" fill="var(--dg-warn)" fill-opacity=".45" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M252 50 H312 V88" fill="none" stroke="var(--dg-line)" stroke-width="10"/>
  <circle cx="340" cy="108" r="26" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M340 84 V132 M316 108 H364 M323 91 L357 125 M357 91 L323 125" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Dust collector</text>
  <text x="196" y="204" text-anchor="middle" font-size="10" fill="var(--dg-muted)">hopper</text>
  <g class="dg-callout">
    <circle cx="52" cy="46" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="52" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="164" cy="50" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="164" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="252" cy="190" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="252" y="194" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="376" cy="86" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="376" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="272" cy="32" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="272" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'pressurization-system': {
    titleZh: '正压 / 负压系统', titleEn: 'Pressurization / Depressurization System', level: '工程控制 · 通风',
    descZh: '正压：向房间送入过滤后的空气，室内压力高于相邻区域，污染物不易侵入（如洁净室、控制室）。负压：排出更多空气使室内压力更低，污染物不外泄（如化学品间、隔离病房）。',
    descEn: 'Positive pressure supplies filtered air so contaminants are kept out. Negative pressure exhausts more air so contaminants are kept inside.',
    labels: [
      { n: 1, zh: "正压房间", en: "Positive-pressure room", note: "室内压力高于相邻区域，污染物不易进入" },
      { n: 2, zh: "送风入口（经过滤）", en: "Supply air (filtered)", note: "向房间送入经过滤的干净空气" },
      { n: 3, zh: "负压房间", en: "Negative-pressure room", note: "室内压力低于相邻区域，污染物不易外泄" },
      { n: 4, zh: "排风机", en: "Exhaust fan", note: "排走更多空气，使房间形成负压" },
      { n: 5, zh: "正压：空气向外流", en: "Positive: air flows OUT", note: "把污染物挡在房间外面" },
      { n: 6, zh: "负压：空气向内流", en: "Negative: air flows IN", note: "把污染物留在房间里面" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="正压负压系统示意图">
  <rect x="26" y="56" width="168" height="120" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <text x="110" y="100" text-anchor="middle" font-size="26" font-weight="700" fill="var(--dg-ok)">+</text>
  <text x="110" y="140" text-anchor="middle" font-size="11" fill="var(--dg-text)">positive pressure</text>
  <rect x="226" y="56" width="168" height="120" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <text x="310" y="100" text-anchor="middle" font-size="26" font-weight="700" fill="var(--dg-warn)">−</text>
  <text x="310" y="140" text-anchor="middle" font-size="11" fill="var(--dg-text)">negative pressure</text>
  <path d="M110 56 V28 M110 56 l-7 -10 M110 56 l7 -10" stroke="var(--dg-accent)" stroke-width="3" fill="none"/>
  <path d="M102 30 h16 v22 h-16 z" fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M310 56 V28 M310 28 H342" stroke="var(--dg-line)" stroke-width="4"/>
  <circle cx="358" cy="42" r="16" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M358 34 L364 46 H352 Z" fill="var(--dg-accent)"/>
  <path d="M26 90 H10 M26 110 H4 M26 130 H10" stroke="var(--dg-ok)" stroke-width="2"/>
  <path d="M394 90 H410 M394 110 H416 M394 130 H410" stroke="var(--dg-warn)" stroke-width="2"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Pressurization / depressurization</text>
  <text x="20" y="198" font-size="10" fill="var(--dg-muted)">positive: supply filtered air → air flows OUT (keeps contaminants out)</text>
  <text x="20" y="214" font-size="10" fill="var(--dg-muted)">negative: extra exhaust → air flows IN (keeps hazards in)</text>
  <g class="dg-callout">
    <circle cx="50" cy="82" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="50" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="78" cy="38" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="78" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="250" cy="82" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="250" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="388" cy="16" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="388" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="16" cy="76" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="16" y="80" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
    <circle cx="402" cy="150" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="402" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">6</text>
  </g>
</svg>`
  },

  'sound-enclosure': {
    titleZh: '隔音罩（隔声罩）', titleEn: 'Sound Enclosure', level: '工程控制 · 噪声控制',
    descZh: '用隔声材料把噪声设备整体罩住，切断噪声向外的传播路径；罩内可加吸声材料，并需考虑散热和检修口。',
    descEn: 'A heavy acoustic enclosure surrounds the noisy machine, blocking sound from reaching workers outside.',
    labels: [
      { n: 1, zh: "隔声罩外壳（厚壁）", en: "Acoustic enclosure", note: "用重质隔声材料包住噪声设备" },
      { n: 2, zh: "噪声设备", en: "Noisy machine", note: "旋转部件、压缩机等噪声源" },
      { n: 3, zh: "罩内声波 / 噪声", en: "Noise inside", note: "被罩体挡住，主要在罩内传播" },
      { n: 4, zh: "罩外明显更安静", en: "Quieter outside", note: "传到工人耳朵的噪声大幅降低" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="隔音罩示意图">
  <rect x="130" y="46" width="180" height="144" rx="8" fill="var(--dg-accent)" fill-opacity=".12" stroke="var(--dg-accent)" stroke-width="10"/>
  <rect x="150" y="70" width="140" height="120" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="220" cy="118" r="24" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M220 94 V142 M196 118 H244 M203 101 L237 135 M237 101 L203 135" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M196 160 H244 V190 H196 Z" fill="var(--dg-muted)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M206 100 Q220 76 234 100 M198 92 Q220 60 242 92" fill="none" stroke="var(--dg-warn)" stroke-width="2"/>
  <path d="M40 110 H90 M40 130 H90 M40 150 H90" stroke="var(--dg-muted)" stroke-width="1.5" opacity=".45"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Sound enclosure</text>
  <text x="330" y="124" font-size="11" fill="var(--dg-muted)">quieter</text>
  <g class="dg-callout">
    <circle cx="150" cy="32" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="150" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="260" cy="100" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="260" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="188" cy="150" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="188" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="58" cy="160" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="58" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
  </g>
</svg>`
  },

  'exhaust-muffler': {
    titleZh: '排气管消音器', titleEn: 'Exhaust Muffler', level: '工程控制 · 噪声控制',
    descZh: '装在发动机/压缩机排气管上的消音器（消声器），内部有膨胀腔、隔板或吸声材料，使气流通过时噪声被削弱，降低排气口辐射的噪声。',
    descEn: 'A muffler in the exhaust pipe uses chambers, baffles and/or absorbing material to reduce the noise radiated from the exhaust.',
    labels: [
      { n: 1, zh: "发动机（噪声源）", en: "Engine (noise source)", note: "燃烧和排气产生噪声" },
      { n: 2, zh: "排气管", en: "Exhaust pipe", note: "把高温废气引到室外" },
      { n: 3, zh: "消音器（膨胀腔 + 隔板）", en: "Muffler", note: "装在排气管上，让声能被反射/吸收而衰减" },
      { n: 4, zh: "内部隔板 / 吸声结构", en: "Baffles / absorbing material", note: "使气流通过时噪声被削弱" },
      { n: 5, zh: "降低后的排气噪声", en: "Quieter exhaust", note: "出风口辐射的噪声明显减小" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="排气管消音器示意图">
  <rect x="28" y="116" width="104" height="70" rx="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="80" y="156" text-anchor="middle" font-size="11" fill="var(--dg-text)">engine</text>
  <path d="M132 134 H176" stroke="var(--dg-line)" stroke-width="12"/>
  <rect x="176" y="98" width="150" height="72" rx="26" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M206 100 V168 M242 100 V168 M278 100 V168" stroke="var(--dg-muted)" stroke-width="3"/>
  <path d="M196 118 V150 M226 122 V154 M262 106 V168 M296 118 V150" stroke="var(--dg-accent)" stroke-width="2" opacity=".7"/>
  <path d="M326 134 H390 M382 128 L390 134 L382 140" fill="none" stroke="var(--dg-line)" stroke-width="5"/>
  <path d="M350 96 Q360 86 370 96 M356 80 Q370 66 384 80" fill="none" stroke="var(--dg-muted)" stroke-width="2" opacity=".6"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Exhaust muffler</text>
  <text x="20" y="44" font-size="11" fill="var(--dg-muted)">baffles and chambers in the exhaust line dissipate acoustic energy</text>
  <g class="dg-callout">
    <circle cx="58" cy="102" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="58" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="150" cy="112" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="150" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="250" cy="82" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="250" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="296" cy="148" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="296" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="366" cy="112" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="366" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'vibration-isolation-mounts': {
    titleZh: '隔振支架 / 减振垫', titleEn: 'Vibration Isolation Mounts', level: '工程控制 · 噪声控制',
    descZh: '在设备与地板/基础之间安装弹簧、橡胶或弹性垫，阻隔振动通过结构传播，可同时降低结构噪声。设备仍需固定和检查，防止位移。',
    descEn: 'Springs or elastomer pads between the machine and the floor isolate vibration before it travels into the building structure.',
    labels: [
      { n: 1, zh: "设备 / 机器", en: "Machine", note: "运转时会产生振动的设备" },
      { n: 2, zh: "隔振支架（弹簧 / 弹性垫）", en: "Isolation mount", note: "装在设备与楼板之间，隔断振动传递" },
      { n: 3, zh: "楼板 / 基础", en: "Floor / foundation", note: "振动原本会通过结构传到这里" },
      { n: 4, zh: "机器振动（红色波）", en: "Vibration input", note: "设备运转产生的振动能量" },
      { n: 5, zh: "传入结构的振动减少", en: "Reduced transmission", note: "隔振后传到楼板和房间的振动变小" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="隔振支架示意图">
  <rect x="120" y="58" width="180" height="76" rx="6" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <circle cx="176" cy="96" r="18" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M176 78 V114 M158 96 H194" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="244" y="102" text-anchor="middle" font-size="11" fill="var(--dg-text)">machine</text>
  <g stroke="var(--dg-accent)" stroke-width="3" fill="none">
    <path d="M146 134 q12 8 24 0 q12 -8 24 0 q12 8 24 0 q12 -8 24 0 q12 8 24 0 q12 -8 24 0"/>
    <path d="M146 146 q12 8 24 0 q12 -8 24 0 q12 8 24 0 q12 -8 24 0 q12 8 24 0 q12 -8 24 0"/>
  </g>
  <rect x="120" y="156" width="180" height="14" rx="3" fill="var(--dg-line)"/>
  <path d="M70 110 H104 M70 126 H100 M70 142 H94" stroke="var(--dg-warn)" stroke-width="2"/>
  <path d="M320 130 H360 M320 146 H352 M320 162 H344" stroke="var(--dg-muted)" stroke-width="1.5" opacity=".5"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Vibration isolation mounts</text>
  <text x="20" y="44" font-size="11" fill="var(--dg-muted)">springs / elastomer pads stop vibration from entering the floor</text>
  <g class="dg-callout">
    <circle cx="152" cy="80" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="152" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="250" cy="144" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="250" y="148" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="325" cy="160" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="325" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="54" cy="102" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="54" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="342" cy="120" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="342" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'sound-absorbing-panels': {
    titleZh: '吸音板（吸声板）', titleEn: 'Sound-Absorbing Panels', level: '工程控制 · 噪声控制',
    descZh: '墙面/天花板安装多孔或楔形吸声板，把声能转化为少量热能并吸收反射声，降低房间混响和整体噪声级（与隔声不同）。',
    descEn: 'Porous or wedge-shaped panels absorb sound energy and reduce reflected noise inside a room (absorption, not blocking).',
    labels: [
      { n: 1, zh: "吸声板（楔形 / 多孔）", en: "Sound-absorbing panels", note: "装在墙面或顶棚，吸收声能" },
      { n: 2, zh: "入射声波", en: "Incoming sound", note: "从噪声源射向吸声板的声波" },
      { n: 3, zh: "声能被吸收，反射减弱", en: "Absorbed, less reflection", note: "声能转为少量热能，房间混响降低" },
      { n: 4, zh: "噪声源（风机 / 设备）", en: "Noise source", note: "房间内产生噪声的设备" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="吸音板示意图">
  <rect x="30" y="36" width="46" height="158" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <g fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-accent)" stroke-width="2">
    <path d="M76 44 L118 58 L76 72 Z"/><path d="M76 80 L118 94 L76 108 Z"/><path d="M76 116 L118 130 L76 144 Z"/><path d="M76 152 L118 166 L76 180 Z"/>
  </g>
  <circle cx="330" cy="110" r="22" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M330 88 V132 M308 110 H352 M315 95 L345 125 M345 95 L315 125" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M296 86 Q310 74 324 86 M292 72 Q310 54 330 72" fill="none" stroke="var(--dg-warn)" stroke-width="2"/>
  <path d="M280 100 H140 M280 116 H140 M280 132 H140" stroke="var(--dg-warn)" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M146 92 L112 74 M146 108 L112 98 M146 124 L112 122 M146 140 L112 146" stroke="var(--dg-accent)" stroke-width="2" opacity=".6"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Sound-absorbing panels</text>
  <text x="20" y="210" font-size="11" fill="var(--dg-muted)">sound hits porous/wedge panels → energy absorbed, less reverberation</text>
  <g class="dg-callout">
    <circle cx="58" cy="50" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="58" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="180" cy="90" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="180" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="146" cy="160" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="146" y="164" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="302" cy="86" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="302" y="90" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
  </g>
</svg>`
  },

  'quieter-equipment': {
    titleZh: '更安静的设备（低噪声选型）', titleEn: 'Quieter Equipment', level: '工程控制 · 源头降噪',
    descZh: '在采购/设计阶段就选用低噪声设备，从声源上降低噪声（如低噪声泵、风机、压缩机）。这是源头控制，优先于传播路径控制和听力保护。',
    descEn: 'Selecting low-noise equipment at the source (low-noise pumps, fans, compressors) is source control and comes before path controls and hearing protection.',
    labels: [
      { n: 1, zh: "高噪声设备", en: "Noisy equipment", note: "声波强、传播远，是原来的主要噪声源" },
      { n: 2, zh: "低噪声设备（源头选型）", en: "Quieter equipment", note: "在采购/设计阶段就选低噪声设备" },
      { n: 3, zh: "声波（噪声）", en: "Sound waves", note: "旧设备向四周辐射大量声波" },
      { n: 4, zh: "声波明显减少", en: "Far fewer waves", note: "新设备从声源上降低噪声" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="低噪声设备对比示意图">
  <rect x="26" y="70" width="150" height="100" rx="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="56" y="98" width="90" height="44" rx="6" fill="var(--dg-muted)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="86" cy="170" r="12" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/><circle cx="126" cy="170" r="12" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M176 88 Q196 76 216 88 M176 108 Q206 90 238 108 M176 128 Q212 108 252 128" fill="none" stroke="var(--dg-warn)" stroke-width="3"/>
  <text x="72" y="60" font-size="12" font-weight="700" fill="var(--dg-warn)">NOISY</text>
  <rect x="250" y="70" width="150" height="100" rx="8" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="280" y="98" width="90" height="44" rx="6" fill="var(--dg-accent)" fill-opacity=".35" stroke="var(--dg-accent)" stroke-width="2"/>
  <circle cx="310" cy="170" r="12" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/><circle cx="350" cy="170" r="12" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M402 105 Q412 98 420 105 M402 125 Q412 118 420 125" fill="none" stroke="var(--dg-ok)" stroke-width="2" opacity=".7"/>
  <text x="288" y="60" font-size="12" font-weight="700" fill="var(--dg-ok)">LOW NOISE</text>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Quieter equipment</text>
  <text x="20" y="44" font-size="11" fill="var(--dg-muted)">choose low-noise machines at the source — best before adding path controls</text>
  <g class="dg-callout">
    <circle cx="50" cy="84" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="50" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="280" cy="84" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="280" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="220" cy="92" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="220" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="398" cy="150" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="398" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
  </g>
</svg>`
  },

  'guardrail': {
    titleZh: '护栏系统', titleEn: 'Guardrail System', level: '工程控制 · 被动式',
    descZh: '高处边缘的被动防护：顶栏、中栏、踢脚板和立柱组成，防止人员坠落。OSHA 常见规格（1926.502）：顶栏高 42±3 英寸，能承受 200 磅力，踢脚板≥3.5 英寸。',
    descEn: 'Passive edge protection with top rail, midrail, toeboard and posts. Typical OSHA (1926.502): top rail 42±3 in, 200 lb strength, toeboard ≥3.5 in.',
    labels: [
      { n: 1, zh: "顶栏（top rail，42 in）", en: "Top rail", note: "顶部横杆，高度约 42 英寸" },
      { n: 2, zh: "中栏（midrail）", en: "Midrail", note: "位于中间高度的横杆" },
      { n: 3, zh: "踢脚板（≥3.5 in）", en: "Toeboard", note: "挡住脚/工具，防止从边缘滑落" },
      { n: 4, zh: "立柱", en: "Posts", note: "支撑栏杆，间距不超过 8 英尺" },
      { n: 5, zh: "临边 / 楼板", en: "Edge / floor", note: "人员需要远离的无防护边缘" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="护栏系统示意图">
  <path d="M30 186 H390" stroke="var(--dg-line)" stroke-width="8"/>
  <rect x="40" y="52" width="340" height="8" rx="3" fill="var(--dg-accent)"/>
  <rect x="44" y="118" width="332" height="6" rx="3" fill="var(--dg-accent)" opacity=".7"/>
  <rect x="52" y="164" width="316" height="12" fill="var(--dg-accent)" opacity=".45"/>
  <rect x="58" y="52" width="8" height="134" fill="var(--dg-accent)"/>
  <rect x="206" y="52" width="8" height="134" fill="var(--dg-accent)"/>
  <rect x="354" y="52" width="8" height="134" fill="var(--dg-accent)"/>
  <path d="M58 196 H354" stroke="var(--dg-line)" stroke-width="3" stroke-dasharray="6 6"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Guardrail system</text>
  <text x="20" y="44" font-size="11" fill="var(--dg-muted)">top rail 42 in · midrail · toeboard 3.5 in · posts ≤ 8 ft</text>
  <g class="dg-callout">
    <circle cx="100" cy="34" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="100" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="100" cy="100" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="100" y="104" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="100" cy="146" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="100" y="150" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="40" cy="90" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="40" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="200" cy="208" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="200" y="212" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'remote-control-panel': {
    titleZh: '远程控制面板', titleEn: 'Remote Control Panel', level: '工程控制 · 距离隔离',
    descZh: '把操作按钮/控制台移到远离危险区的位置，操作员通过控制台或遥控装置操作设备，用距离把人和危害分开。',
    descEn: 'The operator runs the machine from a control panel located away from the hazard — separation by distance.',
    labels: [
      { n: 1, zh: "远程控制台", en: "Remote control panel", note: "把操作位置移到危险区之外" },
      { n: 2, zh: "启动 / 停止按钮", en: "Start / stop buttons", note: "在这里远程操作设备" },
      { n: 3, zh: "控制信号（虚线）", en: "Control signal", note: "控制台与设备之间的信号连接" },
      { n: 4, zh: "危险设备 / 危险区", en: "Hazard zone", note: "用距离把操作员与危险源分开" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="远程控制面板示意图">
  <rect x="284" y="66" width="112" height="110" rx="6" fill="var(--dg-warn)" fill-opacity=".18" stroke="var(--dg-warn)" stroke-width="3"/>
  <circle cx="340" cy="104" r="24" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M340 80 V128 M316 104 H364 M323 87 L357 121 M357 87 L323 121" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="340" y="160" text-anchor="middle" font-size="11" fill="var(--dg-warn)">hazard zone</text>
  <rect x="30" y="124" width="120" height="62" rx="6" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="46" y="138" width="44" height="28" rx="3" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="118" cy="144" r="7" fill="var(--dg-ok)"/><circle cx="118" cy="164" r="7" fill="var(--dg-warn)"/>
  <text x="70" y="156" text-anchor="middle" font-size="10" fill="var(--dg-text)">panel</text>
  <path d="M150 150 H284" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="5 5"/>
  <path d="M270 144 L284 150 L270 156" fill="none" stroke="var(--dg-accent)" stroke-width="2"/>
  <text x="216" y="140" text-anchor="middle" font-size="10" fill="var(--dg-muted)">remote signal</text>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Remote control panel</text>
  <text x="20" y="44" font-size="11" fill="var(--dg-muted)">operator stays outside the zone; controls from a distance</text>
  <g class="dg-callout">
    <circle cx="90" cy="108" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="90" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="160" cy="156" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="160" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="220" cy="128" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="220" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="352" cy="88" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="352" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
  </g>
</svg>`
  },

  'blast-wall': {
    titleZh: '防爆墙', titleEn: 'Blast Wall', level: '工程控制 · 屏障隔离',
    descZh: '用厚重、抗爆的结构墙把危险源（爆炸、压力波、碎片）与人员/设备隔开，把爆炸能量导向安全方向。常与泄爆面、隔离距离配合使用。',
    descEn: 'A heavy blast-resistant wall placed between a potential explosion source and people or equipment, deflecting blast energy away.',
    labels: [
      { n: 1, zh: "防爆墙", en: "Blast wall", note: "厚重、抗爆的结构墙" },
      { n: 2, zh: "爆炸源", en: "Explosion source", note: "可能发生爆炸的设备/区域" },
      { n: 3, zh: "被保护的人员 / 设备", en: "Protected people / equipment", note: "在墙后面，避开爆炸波和碎片" },
      { n: 4, zh: "冲击波 / 碎片被阻挡", en: "Blast / fragments deflected", note: "墙把爆炸能量导向安全方向" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="防爆墙示意图">
  <rect x="188" y="30" width="30" height="184" fill="var(--dg-muted)" fill-opacity=".6" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M166 44 H140 M166 72 H130 M166 100 H146 M166 128 H134" stroke="var(--dg-warn)" stroke-width="3" opacity=".8"/>
  <path d="M78 86 l24 -26 20 36 22 -22 -10 34 26 12 -38 8 -18 -22 z" fill="var(--dg-warn)" fill-opacity=".5" stroke="var(--dg-warn)" stroke-width="2"/>
  <text x="110" y="170" text-anchor="middle" font-size="11" fill="var(--dg-warn)">explosion source</text>
  <rect x="266" y="98" width="102" height="70" rx="6" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <circle cx="300" cy="158" r="10" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/><circle cx="336" cy="158" r="10" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="318" y="138" text-anchor="middle" font-size="10" fill="var(--dg-text)">protected</text>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Blast wall</text>
  <text x="20" y="208" font-size="10" fill="var(--dg-muted)">heavy barrier deflects the blast and fragments — plus distance and venting</text>
  <g class="dg-callout">
    <circle cx="232" cy="70" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="232" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="104" cy="140" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="104" y="144" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="318" cy="128" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="318" y="132" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="158" cy="82" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="158" y="86" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
  </g>
</svg>`
  },

  'safety-glass': {
    titleZh: '安全玻璃（夹层玻璃）', titleEn: 'Safety Glass (Laminated Glass)', level: '工程控制 · 屏障',
    descZh: '夹层玻璃由两层玻璃夹一层 PVB 等中间膜组成：受冲击时玻璃碎片粘在膜上，不易飞溅，常用于窗户、观察窗、防爆/防护隔断。',
    descEn: 'Laminated safety glass has a plastic interlayer that holds fragments in place when struck, reducing flying glass hazards.',
    labels: [
      { n: 1, zh: "玻璃片（两层）", en: "Glass plies", note: "夹层玻璃的两层玻璃" },
      { n: 2, zh: "中间膜（绿色带）", en: "Plastic interlayer", note: "PVB 等中间膜把碎片粘住" },
      { n: 3, zh: "受冲击时碎片被粘住", en: "Fragments held in place", note: "玻璃破裂后不会四处飞溅" },
      { n: 4, zh: "冲击方向", en: "Impact direction", note: "飞来物或人体撞向玻璃" },
      { n: 5, zh: "窗框", en: "Frame", note: "固定玻璃的框架" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="安全玻璃示意图">
  <rect x="96" y="42" width="230" height="136" rx="3" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="4"/>
  <rect x="112" y="58" width="198" height="104" fill="var(--dg-accent)" fill-opacity=".16" stroke="var(--dg-accent)" stroke-width="2"/>
  <rect x="112" y="106" width="198" height="10" fill="var(--dg-ok)" fill-opacity=".55"/>
  <path d="M170 108 L190 86 L214 96 L232 78 L252 110 L232 130 L208 118 L186 132 Z" fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-line)" stroke-width="1.5"/>
  <path d="M40 108 H112 M104 102 L112 108 L104 114" fill="none" stroke="var(--dg-warn)" stroke-width="3"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Safety glass (laminated)</text>
  <text x="20" y="212" font-size="10" fill="var(--dg-muted)">two glass plies + plastic interlayer — fragments stay in place</text>
  <g class="dg-callout">
    <circle cx="150" cy="80" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="150" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="150" cy="122" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="150" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="250" cy="80" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="250" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="62" cy="88" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="62" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="314" cy="44" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="314" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'interlocked-access-gate': {
    titleZh: '联锁检修门（通道门）', titleEn: 'Interlocked Access Gate', level: '工程控制 · 主动式',
    descZh: '在围栏/防护区的出入口装联锁门：门被打开时联锁开关切断设备控制回路或阻止启动；门关闭复位后才能运行。防止人员进入危险区。',
    descEn: 'An access gate in a guarded perimeter has an interlock: opening the gate stops or prevents machine motion until it is closed again.',
    labels: [
      { n: 1, zh: "联锁检修门（打开状态）", en: "Interlocked access gate", note: "门打开后人员可进入危险区" },
      { n: 2, zh: "门铰链", en: "Hinge", note: "门绕这里转动" },
      { n: 3, zh: "联锁开关", en: "Interlock switch", note: "门开 → 开关断开控制回路" },
      { n: 4, zh: "控制回路（虚线）", en: "Control circuit", note: "联锁开关串联在机器控制回路中" },
      { n: 5, zh: "危险设备", en: "Hazard equipment", note: "门未关闭时不能运行" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="联锁检修门示意图">
  <path d="M36 76 H120 M36 150 H120 M36 76 V186 M280 76 V186 M280 76 H384 M280 150 H384" stroke="var(--dg-muted)" stroke-width="4" fill="none"/>
  <path d="M120 92 L252 70 L252 166 L120 170 Z" fill="var(--dg-accent)" fill-opacity=".22" stroke="var(--dg-accent)" stroke-width="3"/>
  <circle cx="120" cy="130" r="6" fill="var(--dg-accent)"/>
  <rect x="272" y="104" width="20" height="34" rx="4" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
  <circle cx="282" cy="114" r="3" fill="var(--dg-accent)"/>
  <path d="M282 120 V132" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M292 120 H336 V88" fill="none" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="4 4"/>
  <rect x="322" y="60" width="10" height="30" fill="var(--dg-accent)"/>
  <path d="M300 60 H310 V90 H300 Z" fill="var(--dg-accent)"/>
  <circle cx="382" cy="112" r="20" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M372 112 H392 M382 102 V122" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Interlocked access gate</text>
  <text x="20" y="44" font-size="11" fill="var(--dg-muted)">gate opens → interlock switch opens the control circuit → machine stops</text>
  <text x="382" y="160" text-anchor="middle" font-size="10" fill="var(--dg-muted)">hazard</text>
  <g class="dg-callout">
    <circle cx="190" cy="90" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="190" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="110" cy="148" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="110" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="254" cy="94" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="254" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="316" cy="108" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="316" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="394" cy="80" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="394" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'robot-light-curtain': {
    titleZh: '机器人周围的光幕', titleEn: 'Light Curtain around Robot', level: '工程控制 · 主动式',
    descZh: '在机器人工作站入口设置光幕：人员踏入/伸手进入警戒区遮断光束，机器人立即停止或进入安全状态。安装位置需按停止时间与接近速度计算安全距离（ISO 13855）。',
    descEn: 'A light curtain at the robot cell entrance stops the robot when a person reaches into the safeguarded space; the separation distance must match stopping time (ISO 13855).',
    labels: [
      { n: 1, zh: "光幕发射器", en: "Emitter", note: "发射多束红外光的一列" },
      { n: 2, zh: "光幕接收器", en: "Receiver", note: "接收光束的另一列" },
      { n: 3, zh: "红外光束", en: "Infrared beams", note: "人员进入时遮断任意一束光" },
      { n: 4, zh: "手 / 人员遮断光束", en: "Hand breaks beam", note: "光束被遮断 → 机器人停止" },
      { n: 5, zh: "机器人（危险运动）", en: "Robot", note: "在警戒区内高速运动的机械臂" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="机器人周围光幕示意图">
  <rect x="250" y="120" width="140" height="64" rx="6" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M300 120 L330 74 L370 100 L340 118" fill="none" stroke="var(--dg-line)" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
  <circle cx="330" cy="74" r="12" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M370 100 L388 122" stroke="var(--dg-line)" stroke-width="7" stroke-linecap="round"/>
  <circle cx="390" cy="126" r="8" fill="none" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="90" y="36" width="22" height="154" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="250" y="36" width="22" height="154" rx="4" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <g stroke="var(--dg-warn)" stroke-width="2">
    <line x1="112" y1="54" x2="250" y2="54"/><line x1="112" y1="82" x2="250" y2="82"/><line x1="112" y1="110" x2="250" y2="110"/><line x1="112" y1="166" x2="250" y2="166"/>
  </g>
  <line x1="112" y1="138" x2="250" y2="138" stroke="var(--dg-warn)" stroke-width="2" stroke-dasharray="4 6"/>
  <path d="M24 138 H100" stroke="var(--dg-line)" stroke-width="10" stroke-linecap="round"/>
  <circle cx="112" cy="138" r="15" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="122" y="128" width="28" height="20" rx="5" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="130" y="112" font-size="10" fill="var(--dg-warn)">beam broken</text>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Light curtain around robot</text>
  <text x="20" y="208" font-size="10" fill="var(--dg-muted)">broken beam → robot stops · separation distance per ISO 13855</text>
  <g class="dg-callout">
    <circle cx="66" cy="44" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="66" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="286" cy="40" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="286" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="160" cy="64" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="160" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="144" cy="154" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="144" y="158" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="360" cy="150" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="360" y="154" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'pressure-relief-valve': {
    titleZh: '安全泄压阀（SRV）', titleEn: 'Safety Relief Valve (SRV)', level: '工程控制 · 超压保护',
    descZh: '弹簧加载的自动泄压装置：容器压力超过设定值时阀瓣开启泄压，压力回落后自动关闭（可重新关闭），保护压力容器/管道免于超压破裂。',
    descEn: 'A spring-loaded valve that opens automatically at a set pressure and recloses when pressure falls — protecting vessels and piping from overpressure.',
    labels: [
      { n: 1, zh: "压力容器", en: "Pressure vessel", note: "可能因超压破裂的容器" },
      { n: 2, zh: "安全泄压阀（弹簧加载）", en: "Spring-loaded SRV", note: "压力超过设定值时自动开启" },
      { n: 3, zh: "容器内压力升高", en: "Pressure rising", note: "压力把阀瓣顶开" },
      { n: 4, zh: "排放至安全地点", en: "Vent to safe location", note: "泄放的可燃/有毒介质要引到安全处" },
      { n: 5, zh: "压力回落后自动回座", en: "Recloses after relieving", note: "这是 SRV 与爆破片的关键区别" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="安全泄压阀示意图">
  <rect x="40" y="86" width="156" height="112" rx="16" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <text x="118" y="152" text-anchor="middle" font-size="12" fill="var(--dg-text)">pressure vessel</text>
  <rect x="104" y="50" width="30" height="40" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M118 90 V64 M104 66 L118 52 L132 66" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="96" y="30" width="46" height="14" rx="3" fill="var(--dg-accent)" fill-opacity=".35" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M134 74 H214 V58" fill="none" stroke="var(--dg-line)" stroke-width="8"/>
  <path d="M204 62 L214 46 L224 62" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M214 40 V30 M206 40 L214 30 L222 40" fill="none" stroke="var(--dg-accent)" stroke-width="2"/>
  <text x="230" y="66" font-size="10" fill="var(--dg-muted)">vent to safe location</text>
  <path d="M118 108 V132 M108 122 L118 108 L128 122" fill="none" stroke="var(--dg-warn)" stroke-width="3"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Safety relief valve (SRV)</text>
  <text x="20" y="212" font-size="10" fill="var(--dg-muted)">spring-loaded, automatic; opens at set pressure and recloses after relieving</text>
  <g class="dg-callout">
    <circle cx="68" cy="120" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="68" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="82" cy="54" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="82" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="156" cy="132" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="156" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="276" cy="44" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="276" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="155" cy="176" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="155" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'rupture-disc': {
    titleZh: '爆破片（防爆膜）', titleEn: 'Rupture Disc', level: '工程控制 · 超压保护',
    descZh: '装在泄压口上的薄膜状装置，压力达到设定爆破压力时膜片破裂泄压。响应快，但是一次性的，破裂后必须更换（不能重新关闭）。',
    descEn: 'A thin membrane that bursts at its marked burst pressure. Fast, but non-reclosing — it must be replaced after activation.',
    labels: [
      { n: 1, zh: "压力容器", en: "Pressure vessel", note: "被保护的压力设备" },
      { n: 2, zh: "爆破片（设定压力破裂）", en: "Rupture disc", note: "薄膜在设定爆破压力下破裂" },
      { n: 3, zh: "泄压方向（爆破后）", en: "Vent direction after burst", note: "介质从破口向上泄放" },
      { n: 4, zh: "容器内压力", en: "Pressure inside", note: "压力达到爆破片额定值时破裂" },
      { n: 5, zh: "不重闭，需更换", en: "Non-reclosing", note: "破裂后不能自动关闭，必须换新" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="爆破片示意图">
  <rect x="36" y="92" width="150" height="96" rx="14" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <text x="111" y="148" text-anchor="middle" font-size="12" fill="var(--dg-text)">vessel</text>
  <path d="M110 92 V70" stroke="var(--dg-line)" stroke-width="14"/>
  <path d="M86 58 H134 V72 H86 Z" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M92 66 Q110 50 128 66 Q110 80 92 66 Z" fill="var(--dg-warn)" fill-opacity=".4" stroke="var(--dg-warn)" stroke-width="2"/>
  <path d="M110 46 V26 M102 38 L110 26 L118 38" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M134 64 H232 V52" fill="none" stroke="var(--dg-line)" stroke-width="8"/>
  <path d="M140 50 L150 32 M148 52 L160 36" stroke="var(--dg-warn)" stroke-width="2"/>
  <text x="240" y="60" font-size="10" fill="var(--dg-muted)">burst → vent</text>
  <path d="M100 118 V140 M92 130 L100 118 L108 130" fill="none" stroke="var(--dg-warn)" stroke-width="2"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Rupture disc</text>
  <text x="20" y="212" font-size="10" fill="var(--dg-muted)">non-reclosing disc bursts at set pressure — replace after use</text>
  <g class="dg-callout">
    <circle cx="70" cy="126" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="70" y="130" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="76" cy="48" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="76" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="198" cy="38" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="198" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="154" cy="132" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="154" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="188" cy="62" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="188" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'emergency-shutdown': {
    titleZh: '紧急停车（ESD）系统', titleEn: 'Emergency Shutdown System', level: '工程控制 · 安全仪表系统',
    descZh: '紧急停车（ESD）系统由传感器、逻辑控制器和最终执行元件（如紧急切断阀）组成：检测到危险工况或按下 ESD 按钮时，自动切断进料/能量，使工艺进入安全状态。',
    descEn: 'An ESD system uses sensors, logic and final elements such as emergency shutdown valves to isolate feeds and bring the process to a safe state.',
    labels: [
      { n: 1, zh: "紧急切断阀（最终元件）", en: "Emergency shutdown valve", note: "关闭后切断进料/能量" },
      { n: 2, zh: "阀门执行机构", en: "Valve actuator", note: "收到逻辑信号后驱动阀门动作" },
      { n: 3, zh: "逻辑控制器（logic solver）", en: "Logic solver", note: "接收传感器/ESD信号并作出判断" },
      { n: 4, zh: "ESD 按钮 / 触发", en: "ESD pushbutton", note: "人工或自动触发紧急停车" },
      { n: 5, zh: "工艺管线", en: "Process pipe", note: "被切断的物料或能量流" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="紧急停车系统示意图">
  <path d="M24 150 H394" stroke="var(--dg-line)" stroke-width="16"/>
  <path d="M190 150 L230 128 L270 150 L230 172 Z" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="218" y="128" width="24" height="44" fill="var(--dg-accent)" fill-opacity=".45" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M230 128 V98" stroke="var(--dg-line)" stroke-width="4"/>
  <circle cx="230" cy="88" r="16" fill="var(--dg-ok)" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="230" y="93" text-anchor="middle" font-size="11" fill="var(--dg-bg)">S</text>
  <path d="M120 60 H300 V120" fill="none" stroke="var(--dg-muted)" stroke-width="2" stroke-dasharray="4 4"/>
  <rect x="136" y="40" width="150" height="44" rx="6" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="211" y="67" text-anchor="middle" font-size="11" fill="var(--dg-text)">logic solver / ESD</text>
  <circle cx="330" cy="70" r="28" fill="var(--dg-warn)" fill-opacity=".22" stroke="var(--dg-warn)" stroke-width="3"/>
  <text x="330" y="76" text-anchor="middle" font-size="12" font-weight="700" fill="var(--dg-warn)">ESD</text>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Emergency shutdown (ESD)</text>
  <text x="20" y="208" font-size="10" fill="var(--dg-muted)">sensor / ESD button → logic closes the ESD valve → safe state</text>
  <g class="dg-callout">
    <circle cx="295" cy="132" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="295" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="205" cy="102" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="205" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="154" cy="58" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="154" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="376" cy="56" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="376" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="70" cy="174" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="70" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'retrieval-tripod': {
    titleZh: '救援三脚架 + 绞盘（非进入式救援）', titleEn: 'Retrieval Tripod & Winch', level: '工程控制 · 救援设备',
    descZh: '在密闭空间开口上方架设三脚架和绞盘，通过生命线/安全绳连接到进入者全身式安全带。发生异常时，外部监护人员在不开门进入的情况下把被困者提升取出（非进入式救援优先）。',
    descEn: 'A tripod and winch over the opening connect by lifeline to the entrant\'s full-body harness, letting the attendant retrieve the entrant without entering (non-entry rescue preferred).',
    labels: [
      { n: 1, zh: "三脚架", en: "Tripod", note: "架在密闭空间开口上方" },
      { n: 2, zh: "绞盘 / 提升装置", en: "Winch", note: "监护人在外侧操作，把进入者提出来" },
      { n: 3, zh: "生命线 / 安全绳", en: "Lifeline", note: "连接到进入者的全身式安全带" },
      { n: 4, zh: "进入者（全身式安全带）", en: "Entrant", note: "需要进入密闭空间作业的人员" },
      { n: 5, zh: "密闭空间开口", en: "Confined-space opening", note: "人员由此进入，救援也由此取出" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="救援三脚架示意图">
  <path d="M40 196 H380" stroke="var(--dg-line)" stroke-width="6"/>
  <path d="M170 196 L210 44 L250 196 M170 196 H250" fill="none" stroke="var(--dg-line)" stroke-width="4"/>
  <path d="M182 130 H238" stroke="var(--dg-line)" stroke-width="3"/>
  <circle cx="210" cy="44" r="10" fill="var(--dg-bg)" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="190" y="66" width="40" height="30" rx="4" fill="var(--dg-accent)" fill-opacity=".3" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M210 96 V150" stroke="var(--dg-accent)" stroke-width="2.5"/>
  <path d="M210 196 V150" stroke="var(--dg-accent)" stroke-width="2.5"/>
  <rect x="160" y="150" width="100" height="46" fill="var(--dg-warn)" fill-opacity=".16" stroke="var(--dg-warn)" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="210" y="180" text-anchor="middle" font-size="10" fill="var(--dg-warn)">confined space</text>
  <circle cx="210" cy="130" r="9" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Retrieval tripod & winch</text>
  <text x="20" y="212" font-size="10" fill="var(--dg-muted)">attendant outside raises the entrant via lifeline — non-entry rescue</text>
  <g class="dg-callout">
    <circle cx="150" cy="56" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="150" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="248" cy="78" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="248" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="232" cy="112" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="232" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="176" cy="122" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="176" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
    <circle cx="110" cy="168" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="110" y="172" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">5</text>
  </g>
</svg>`
  },

  'blind-flange': {
    titleZh: '盲板（盲法兰）', titleEn: 'Blind Flange', level: '工程控制 · 管线隔离',
    descZh: '夹在两个法兰之间、用螺栓紧固的实心圆板，把管线彻底封堵（正压隔离）；只关阀门不算可靠隔离，因为阀内漏仍可能让危险物料进入检修段。',
    descEn: 'A solid plate bolted between two flanges positively isolates a line. Closing a valve is not positive isolation because leakage can pass the seat.',
    labels: [
      { n: 1, zh: "工艺侧管线", en: "Process side", note: "仍有危险物料的管线" },
      { n: 2, zh: "盲板（实心钢板）", en: "Blind flange", note: "夹在法兰之间，用螺栓紧固，彻底封堵" },
      { n: 3, zh: "法兰 / 紧固螺栓", en: "Flanges and bolts", note: "把盲板夹紧密封" },
      { n: 4, zh: "检修侧管线", en: "Maintenance side", note: "加盲板后人员在这里安全作业" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="盲板隔离示意图">
  <rect x="26" y="86" width="150" height="56" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <rect x="176" y="66" width="14" height="96" rx="3" fill="var(--dg-line)"/>
  <rect x="198" y="66" width="14" height="96" rx="3" fill="var(--dg-line)"/>
  <rect x="188" y="54" width="12" height="120" rx="2" fill="var(--dg-accent)" fill-opacity=".8" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M176 70 H214 M176 82 H214 M176 146 H214 M176 158 H214" stroke="var(--dg-bg)" stroke-width="2" opacity=".6"/>
  <rect x="212" y="86" width="150" height="56" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="3"/>
  <text x="101" y="120" text-anchor="middle" font-size="11" fill="var(--dg-text)">process side</text>
  <text x="287" y="120" text-anchor="middle" font-size="11" fill="var(--dg-text)">maintenance side</text>
  <text x="194" y="48" text-anchor="middle" font-size="11" fill="var(--dg-accent)">blind flange</text>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Blind flange (positive isolation)</text>
  <text x="20" y="208" font-size="10" fill="var(--dg-muted)">solid plate bolted between flanges — positive isolation</text>
  <g class="dg-callout">
    <circle cx="72" cy="64" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="72" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="174" cy="152" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="174" y="156" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="228" cy="74" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="228" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="330" cy="64" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="330" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
  </g>
</svg>`
  },

  'safety-net': {
    titleZh: '安全网系统', titleEn: 'Safety Net System', level: '工程控制 · 坠落防护',
    descZh: '在作业面下方架设的水平安全网，用网具和支撑绳承受坠落冲击，接住坠落人员或物体。属于被动防护，安装高度、跨度与下垂量需符合要求（如 1926.502）。',
    descEn: 'A horizontal net installed below the work surface catches a falling worker. It is passive fall protection; height, span and sag must meet the standard (e.g. 1926.502).',
    labels: [
      { n: 1, zh: "上方作业面 / 临边", en: "Work surface / edge", note: "工人在这个高度作业" },
      { n: 2, zh: "作业人员", en: "Worker", note: "存在坠落风险的人员" },
      { n: 3, zh: "水平安全网", en: "Horizontal safety net", note: "接住坠落人员，属于被动防护" },
      { n: 4, zh: "安全网系绳 / 支撑", en: "Net suspension ropes", note: "把安全网固定在结构上" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="安全网示意图">
  <path d="M40 64 H380" stroke="var(--dg-line)" stroke-width="8"/>
  <path d="M120 64 V78 M300 64 V78" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M96 92 Q210 132 324 92 M96 92 Q210 122 324 92" fill="none" stroke="var(--dg-accent)" stroke-width="3"/>
  <path d="M96 92 Q136 106 136 96 M136 96 Q168 112 176 104 M176 104 Q206 118 216 110 M216 110 Q250 116 262 106 M262 106 Q300 110 324 92" fill="none" stroke="var(--dg-accent)" stroke-width="2"/>
  <path d="M96 92 H72 M324 92 H348 M96 92 V64 M324 92 V64" stroke="var(--dg-muted)" stroke-width="2"/>
  <circle cx="210" cy="50" r="10" fill="var(--dg-fill)" stroke="var(--dg-line)" stroke-width="2"/>
  <path d="M210 60 V82 M210 82 L196 70 M210 82 L224 70 M210 82 L192 102 M210 82 L228 102" stroke="var(--dg-line)" stroke-width="4" stroke-linecap="round"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Safety net system</text>
  <text x="210" y="208" text-anchor="middle" font-size="10" fill="var(--dg-muted)">safety net 安全网</text>
  <g class="dg-callout">
    <circle cx="56" cy="38" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="56" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="178" cy="40" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="178" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="292" cy="142" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="292" y="146" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="58" cy="110" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="58" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
  </g>
</svg>`
  },

  'trench-box': {
    titleZh: '沟槽箱（防护箱）', titleEn: 'Trench Box (Shielding)', level: '工程控制 · 防护',
    descZh: '预先制造的钢制箱体（两块侧板和撑杆），放进沟槽后工人在箱内作业，用箱体承受土压力、挡住塌方（shielding）。与 shoring 的区别：沟槽箱是整体屏蔽结构，可随进度移动。',
    descEn: 'A pre-built steel box with side walls and spreaders placed in the trench; workers stay inside while it shields them from cave-in.',
    labels: [
      { n: 1, zh: "沟槽箱侧板", en: "Trench-box side wall", note: "预制的钢制侧板，承受土压力" },
      { n: 2, zh: "横向撑杆（spreaders）", en: "Spreaders", note: "撑住两侧板，保持箱体形状" },
      { n: 3, zh: "箱内作业人员", en: "Worker inside", note: "在箱体保护下作业" },
      { n: 4, zh: "防护范围（挡住塌方）", en: "Shield zone", note: "箱体挡住塌方土体，可随进度移动" }
    ],
    svg: `<svg class="dg-svg" viewBox="0 0 420 220" role="img" aria-label="沟槽箱示意图">
  <rect x="20" y="40" width="380" height="160" fill="var(--dg-fill)" opacity=".45"/>
  <rect x="96" y="52" width="14" height="134" fill="var(--dg-accent)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="310" y="52" width="14" height="134" fill="var(--dg-accent)" stroke="var(--dg-line)" stroke-width="2"/>
  <rect x="110" y="72" width="200" height="12" fill="var(--dg-line)"/>
  <rect x="110" y="150" width="200" height="12" fill="var(--dg-line)"/>
  <rect x="110" y="52" width="200" height="134" fill="none" stroke="var(--dg-accent)" stroke-width="2" stroke-dasharray="5 4"/>
  <circle cx="210" cy="124" r="13" fill="none" stroke="var(--dg-line)" stroke-width="3"/>
  <path d="M210 137 V168 M210 148 L192 160 M210 148 L228 160 M210 168 L198 194 M210 168 L222 194" stroke="var(--dg-line)" stroke-width="4" stroke-linecap="round"/>
  <path d="M62 58 l18 0 M62 58 l0 18" stroke="var(--dg-muted)" stroke-width="2"/>
  <text x="20" y="24" font-size="14" font-weight="700" fill="var(--dg-text)">Trench box (shielding)</text>
  <text x="20" y="208" font-size="11" fill="var(--dg-muted)">steel box with spreaders shields the worker; movable with the work</text>
  <g class="dg-callout">
    <circle cx="78" cy="70" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="78" y="74" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">1</text>
    <circle cx="270" cy="72" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="270" y="76" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">2</text>
    <circle cx="236" cy="148" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="236" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">3</text>
    <circle cx="160" cy="94" r="10" fill="var(--dg-bg)" stroke="var(--dg-accent)" stroke-width="2"/>
    <text x="160" y="98" text-anchor="middle" font-size="11" font-weight="700" fill="var(--dg-accent)">4</text>
  </g>
</svg>`
  }
});
