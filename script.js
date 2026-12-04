const DATA = window.STORY_DATA;
const COLORS = {
  ink: '#1f1e1c',
  muted: '#6f6a61',
  line: '#d8d1c4',
  bg: '#f7f3ec',
  blue: '#263a5b',
  green: '#6b8f71',
  gold: '#d9a441',
  red: '#e85d4f',
  redDeep: '#bb463b',
  soft: '#ede5d7',
  white: '#fffef9',
};

const fmtPct = value => `${Number(value).toFixed(1)}%`;
const fmtNum = value => Number(value).toLocaleString('en-US');
const svgNS = 'http://www.w3.org/2000/svg';

function svgEl(name, attrs = {}, children = []) {
  const node = document.createElementNS(svgNS, name);
  Object.entries(attrs).forEach(([key, value]) => {
    if (value !== undefined && value !== null) node.setAttribute(key, value);
  });
  children.forEach(child => node.appendChild(child));
  return node;
}

function textEl(x, y, text, attrs = {}) {
  const node = svgEl('text', { x, y, ...attrs });
  node.textContent = text;
  return node;
}

function clear(node) {
  if (node) node.replaceChildren();
}

function scaleLinear(domainMin, domainMax, rangeMin, rangeMax) {
  return value => rangeMin + ((value - domainMin) / (domainMax - domainMin)) * (rangeMax - rangeMin);
}

function showTooltip(event, html) {
  const tip = document.getElementById('tooltip');
  tip.innerHTML = html;
  tip.style.left = `${event.clientX}px`;
  tip.style.top = `${event.clientY}px`;
  tip.classList.add('visible');
}

function moveTooltip(event) {
  const tip = document.getElementById('tooltip');
  tip.style.left = `${event.clientX}px`;
  tip.style.top = `${event.clientY}px`;
}

function hideTooltip() {
  document.getElementById('tooltip').classList.remove('visible');
}

function addTooltip(node, html) {
  node.addEventListener('mouseenter', event => showTooltip(event, html));
  node.addEventListener('mousemove', moveTooltip);
  node.addEventListener('mouseleave', hideTooltip);
  node.addEventListener('focus', event => showTooltip(event, html));
  node.addEventListener('blur', hideTooltip);
  node.setAttribute('tabindex', '0');
}

function appendXAxis(svg, x, y, ticks, opts = {}) {
  const color = opts.dark ? 'rgba(255,255,255,0.18)' : COLORS.line;
  ticks.forEach(tick => {
    const tx = x(tick);
    svg.appendChild(svgEl('line', { x1: tx, x2: tx, y1: 34, y2: y, stroke: color, 'stroke-width': 1 }));
    svg.appendChild(textEl(tx, y + 24, `${tick}%`, { 'text-anchor': 'middle', class: 'tick-label' }));
  });
}

function renderHeadlineStats() {
  const holder = document.getElementById('headlineStats');
  clear(holder);
  DATA.headlineStats.slice(1, 5).forEach(item => {
    const row = document.createElement('div');
    row.className = 'metric-row';
    const value = document.createElement('strong');
    value.textContent = `${item.value}${item.suffix}`;
    const label = document.createElement('span');
    label.textContent = item.label;
    row.append(value, label);
    holder.appendChild(row);
  });
}

function renderWaffle(targetId, data) {
  const holder = document.getElementById(targetId);
  clear(holder);
  const width = 720;
  const height = 500;
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img' });
  const palette = [COLORS.green, COLORS.gold, COLORS.red];
  const labelBy = {
    'Less than 1 hour': 'Low use',
    '1–3 hours': 'Medium use',
    'More than 3 hours': 'Heavy use',
  };
  const rawDots = data.map(d => ({ ...d, dots: Math.floor(d.percent), remainder: d.percent - Math.floor(d.percent) }));
  let remaining = 100 - rawDots.reduce((sum, d) => sum + d.dots, 0);
  [...rawDots].sort((a, b) => b.remainder - a.remainder).slice(0, remaining).forEach(d => d.dots += 1);
  const dots = [];
  rawDots.forEach((d, index) => {
    for (let i = 0; i < d.dots; i += 1) dots.push({ ...d, color: palette[index] });
  });
  const size = 26;
  const gap = 9;
  const x0 = 48;
  const y0 = 48;
  dots.slice(0, 100).forEach((d, i) => {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const rect = svgEl('rect', {
      x: x0 + col * (size + gap),
      y: y0 + row * (size + gap),
      width: size,
      height: size,
      rx: 7,
      fill: d.color,
      opacity: d.category === 'More than 3 hours' ? 0.95 : 0.78,
    });
    addTooltip(rect, `<strong>${d.category}</strong><br>${fmtPct(d.percent)} of students<br>${fmtNum(d.count)} responses`);
    svg.appendChild(rect);
  });
  const legendX = 470;
  svg.appendChild(textEl(legendX, 70, 'Daily social media use', { class: 'chart-title-small' }));
  data.forEach((d, i) => {
    const y = 112 + i * 88;
    svg.appendChild(svgEl('rect', { x: legendX, y: y - 18, width: 18, height: 18, rx: 5, fill: palette[i] }));
    svg.appendChild(textEl(legendX + 30, y - 6, labelBy[d.category], { class: 'value-label' }));
    svg.appendChild(textEl(legendX + 30, y + 20, `${d.category} · ${fmtPct(d.percent)} · ${fmtNum(d.count)} students`, { class: 'tick-label' }));
  });
  svg.appendChild(textEl(48, 442, 'Each square represents roughly 1% of the dataset.', { class: 'tick-label' }));
  holder.appendChild(svg);
}

function renderLollipop(targetId, data, options = {}) {
  const holder = document.getElementById(targetId);
  clear(holder);
  const width = options.width || 900;
  const rowH = options.rowH || 72;
  const margin = { top: 44, right: 95, bottom: 62, left: options.left || 230 };
  const height = margin.top + margin.bottom + rowH * data.length;
  const x = scaleLinear(0, options.max || 100, margin.left, width - margin.right);
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}` });
  appendXAxis(svg, x, height - margin.bottom, [0, 25, 50, 75, 100], { dark: options.dark });
  data.forEach((d, i) => {
    const y = margin.top + i * rowH + rowH / 2;
    const isHot = d.category === options.highlight || (!options.highlight && i === data.length - 1);
    const color = isHot ? COLORS.red : options.palette?.[i] || COLORS.blue;
    svg.appendChild(textEl(margin.left - 16, y + 5, d.category, { 'text-anchor': 'end', class: 'tick-label' }));
    svg.appendChild(svgEl('line', { x1: x(0), x2: x(d.percent), y1: y, y2: y, stroke: isHot ? color : COLORS.line, 'stroke-width': isHot ? 8 : 5, 'stroke-linecap': 'round', opacity: isHot ? 0.95 : 0.9 }));
    const dot = svgEl('circle', { cx: x(d.percent), cy: y, r: isHot ? 13 : 10, fill: color, stroke: COLORS.white, 'stroke-width': 3 });
    addTooltip(dot, `<strong>${d.category}</strong><br>${fmtPct(d.percent)} report academic impact often/always<br>${fmtNum(d.count)} of ${fmtNum(d.n)} students`);
    svg.appendChild(dot);
    svg.appendChild(textEl(x(d.percent) + 18, y + 5, fmtPct(d.percent), { class: 'value-label' }));
  });
  svg.appendChild(textEl(margin.left, 25, options.subtitle || '% reporting academic impact often/always', { class: 'tick-label' }));
  holder.appendChild(svg);
}

function renderCluster(targetId, data) {
  const holder = document.getElementById(targetId);
  clear(holder);
  const width = 1040;
  const rowH = 58;
  const margin = { top: 54, right: 72, bottom: 58, left: 370 };
  const height = margin.top + margin.bottom + data.length * rowH;
  const x = scaleLinear(0, 100, margin.left, width - margin.right);
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}` });
  appendXAxis(svg, x, height - margin.bottom, [0, 25, 50, 75, 100]);
  svg.appendChild(textEl(margin.left, 24, 'Low use', { class: 'tick-label', fill: COLORS.green }));
  svg.appendChild(textEl(margin.left + 78, 24, 'Heavy use', { class: 'tick-label', fill: COLORS.red }));
  data.forEach((metric, i) => {
    const y = margin.top + i * rowH;
    const low = metric.values.find(v => v.usage === 'Less than 1 hour');
    const heavy = metric.values.find(v => v.usage === 'More than 3 hours');
    svg.appendChild(textEl(margin.left - 18, y + 20, metric.label, { 'text-anchor': 'end', class: 'tick-label' }));
    svg.appendChild(svgEl('line', { x1: margin.left, x2: width - margin.right, y1: y + 18, y2: y + 18, stroke: COLORS.line, 'stroke-width': 1 }));
    const lowLine = svgEl('line', { x1: x(0), x2: x(low.percent), y1: y + 13, y2: y + 13, stroke: COLORS.green, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.72 });
    const heavyLine = svgEl('line', { x1: x(0), x2: x(heavy.percent), y1: y + 25, y2: y + 25, stroke: COLORS.red, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.86 });
    addTooltip(lowLine, `<strong>${metric.label}</strong><br>Low use: ${fmtPct(low.percent)}<br>${fmtNum(low.n)} low-use students`);
    addTooltip(heavyLine, `<strong>${metric.label}</strong><br>Heavy use: ${fmtPct(heavy.percent)}<br>${fmtNum(heavy.n)} heavy-use students`);
    svg.append(lowLine, heavyLine);
    svg.appendChild(textEl(x(low.percent) + 10, y + 18, fmtPct(low.percent), { class: 'tick-label' }));
    svg.appendChild(textEl(x(heavy.percent) + 10, y + 31, fmtPct(heavy.percent), { class: 'value-label' }));
  });
  holder.appendChild(svg);
}

function renderAssociation(targetId, data) {
  const holder = document.getElementById(targetId);
  clear(holder);
  const top = data.slice(0, 10);
  const width = 1040;
  const rowH = 50;
  const margin = { top: 50, right: 88, bottom: 58, left: 270 };
  const height = margin.top + margin.bottom + top.length * rowH;
  const x = scaleLinear(0, 0.65, margin.left, width - margin.right);
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}` });
  [0, 0.2, 0.4, 0.6].forEach(tick => {
    const tx = x(tick);
    svg.appendChild(svgEl('line', { x1: tx, x2: tx, y1: 34, y2: height - margin.bottom + 10, stroke: 'rgba(255,255,255,0.16)', 'stroke-width': 1 }));
    svg.appendChild(textEl(tx, height - margin.bottom + 34, tick.toFixed(1), { 'text-anchor': 'middle', class: 'tick-label' }));
  });
  top.forEach((d, i) => {
    const y = margin.top + i * rowH;
    const hot = i < 5;
    svg.appendChild(textEl(margin.left - 16, y + 19, d.label, { 'text-anchor': 'end', class: 'tick-label' }));
    const bar = svgEl('rect', { x: margin.left, y, width: Math.max(2, x(d.association) - margin.left), height: 26, rx: 13, fill: hot ? COLORS.red : 'rgba(255,255,255,0.34)' });
    addTooltip(bar, `<strong>${d.label}</strong><br>Association with AcademicImpact: ${d.association}<br>n = ${fmtNum(d.n)}`);
    svg.appendChild(bar);
    svg.appendChild(textEl(x(d.association) + 12, y + 19, d.association.toFixed(3), { class: 'value-label' }));
  });
  svg.appendChild(textEl(margin.left, 24, 'Ordinal association coefficient', { class: 'tick-label' }));
  holder.appendChild(svg);
}

function renderPlatform(targetId, data) {
  const holder = document.getElementById(targetId);
  clear(holder);
  const width = 900;
  const rowH = 42;
  const margin = { top: 36, right: 100, bottom: 50, left: 145 };
  const height = margin.top + margin.bottom + data.length * rowH;
  const maxValue = Math.max(...data.map(d => d.percent));
  const x = scaleLinear(0, Math.ceil(maxValue / 10) * 10, margin.left, width - margin.right);
  const svg = svgEl('svg', { viewBox: `0 0 ${width} ${height}` });
  [0, 10, 20, 30, 40, 50].forEach(tick => {
    const tx = x(tick);
    svg.appendChild(svgEl('line', { x1: tx, x2: tx, y1: 20, y2: height - margin.bottom, stroke: COLORS.line, 'stroke-width': 1 }));
    svg.appendChild(textEl(tx, height - margin.bottom + 28, `${tick}%`, { 'text-anchor': 'middle', class: 'tick-label' }));
  });
  data.forEach((d, i) => {
    const y = margin.top + i * rowH;
    svg.appendChild(textEl(margin.left - 14, y + 18, d.category, { 'text-anchor': 'end', class: 'tick-label' }));
    const bar = svgEl('rect', { x: margin.left, y, width: x(d.percent) - margin.left, height: 24, rx: 12, fill: i === 0 ? COLORS.blue : COLORS.gold, opacity: i === 0 ? 0.9 : 0.78 });
    addTooltip(bar, `<strong>${d.category}</strong><br>${fmtPct(d.percent)} of students<br>${fmtNum(d.count)} responses`);
    svg.appendChild(bar);
    svg.appendChild(textEl(x(d.percent) + 10, y + 18, fmtPct(d.percent), { class: 'value-label' }));
  });
  holder.appendChild(svg);
}

function initProgress() {
  const bar = document.getElementById('progressBar');
  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${Math.min(100, Math.max(0, (scrollTop / max) * 100))}%`;
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function initReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(node => observer.observe(node));
}

function initStoryStepFocus() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.story-step').forEach(step => step.classList.remove('is-current'));
        entry.target.classList.add('is-current');
      }
    });
  }, { threshold: 0.62 });
  document.querySelectorAll('.story-step').forEach(node => observer.observe(node));
}

function renderAll() {
  renderHeadlineStats();
  renderWaffle('usageWaffle', DATA.charts.usageDistribution);
  renderLollipop('hoursImpact', DATA.charts.academicByHours, {
    highlight: 'More than 3 hours',
    left: 185,
    subtitle: '% of each usage group reporting academic impact often/always',
    palette: [COLORS.green, COLORS.gold, COLORS.red],
  });
  renderLollipop('studyImpact', DATA.charts.academicByStudyUse, {
    highlight: 'Always',
    left: 140,
    subtitle: '% reporting academic impact often/always by study-time use',
    palette: [COLORS.green, COLORS.gold, COLORS.red, COLORS.redDeep],
  });
  renderCluster('clusterChart', DATA.charts.interruptionCluster);
  renderLollipop('procrastinationChart', DATA.charts.academicByProcrastination, {
    highlight: 'Always',
    width: 720,
    left: 125,
    rowH: 62,
    palette: [COLORS.green, COLORS.gold, COLORS.red, COLORS.redDeep],
  });
  renderLollipop('delayChart', DATA.charts.academicByStudyDelay, {
    highlight: 'Always',
    width: 720,
    left: 125,
    rowH: 62,
    palette: [COLORS.green, COLORS.gold, COLORS.red, COLORS.redDeep],
  });
  renderLollipop('focusChart', DATA.charts.academicByFocus, {
    highlight: 'Significantly',
    left: 170,
    subtitle: '% reporting academic impact often/always by focus reduction',
    palette: [COLORS.green, COLORS.green, COLORS.gold, COLORS.red],
  });
  renderAssociation('associationChart', DATA.charts.associations);
  renderPlatform('platformChart', DATA.charts.platformDistribution);
}

window.addEventListener('DOMContentLoaded', () => {
  renderAll();
  initProgress();
  initReveal();
  initStoryStepFocus();
});
