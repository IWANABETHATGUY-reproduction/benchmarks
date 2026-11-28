// Renders benchmark results as an SVG of horizontal bar charts.
// No dependencies; the output is a static, self-contained SVG that follows the
// viewer's light/dark preference.

const WIDTH = 720;
const PADDING = 24;
const ROW_HEIGHT = 26;
const BAR_HEIGHT = 16;
const BAR_RADIUS = 4;
const PANEL_HEADING_HEIGHT = 26;
const PANEL_GAP = 28;
const LABEL_GAP = 10;
// Approximate advance width of a 12px system sans glyph, used to reserve room
// for text since an SVG cannot measure itself at generation time.
const CHAR_WIDTH = 7;

const STYLE = `
  .surface { fill: #ffffff; }
  .title { fill: #191919; font-size: 16px; font-weight: 600; }
  .heading { fill: #191919; font-size: 13px; font-weight: 600; }
  .label { fill: #191919; font-size: 12px; }
  .secondary { fill: #666666; font-size: 12px; }
  .value { fill: #191919; font-size: 12px; font-variant-numeric: tabular-nums; }
  .bar { fill: #257de0; }
  .axis { stroke: #c2c2c2; stroke-width: 1; }
  @media (prefers-color-scheme: dark) {
    .surface { fill: #191919; }
    .title, .heading, .label, .value { fill: #efefef; }
    .secondary { fill: #9c9c9c; }
    .bar { fill: #338ced; }
    .axis { stroke: #474747; }
  }
`;

/**
 * @param {Array<{tool: string, version?: string, mean: number, stddev?: number, memory?: number, brotliSize?: number}>} results
 *   `mean`/`stddev` in seconds, `memory` and `brotliSize` in bytes. Rows are drawn in the order given.
 * @param {{title?: string, subtitle?: string}} [options]
 * @returns {string} SVG markup
 */
export function generateChart(results, options = {}) {
  const { title = 'Benchmark results', subtitle = 'Lower is better' } = options;

  const panels = [
    {
      heading: 'Build time',
      value: r => r.mean,
      format: formatTime,
      detail: r => (r.stddev ? `${formatTime(r.mean)} ± ${formatTime(r.stddev)}` : formatTime(r.mean)),
    },
    { heading: 'Peak memory usage', value: r => r.memory, format: formatBytes },
    { heading: 'Bundle size (brotli)', value: r => r.brotliSize, format: formatBytes },
  ];

  const rowLabels = results.map(r => ({
    tool: r.tool,
    // version: r.version && r.version !== 'unknown' ? r.version : '',
    version: ''
  }));
  const labelWidth = Math.max(
    0,
    ...rowLabels.map(l => (l.tool.length + (l.version ? l.version.length + 1 : 0)) * CHAR_WIDTH)
  );
  const barX = PADDING + labelWidth + LABEL_GAP;

  const out = [];
  let y = PADDING + 14;
  out.push(`<text class="title" x="${PADDING}" y="${y}">${escapeXml(title)}</text>`);
  y += 20;
  out.push(`<text class="secondary" x="${PADDING}" y="${y}">${escapeXml(subtitle)}</text>`);
  y += PANEL_GAP;

  for (const panel of panels) {
    const rows = results.map(r => {
      const value = panel.value(r);
      const valid = Number.isFinite(value) && value > 0;
      return {
        value: valid ? value : 0,
        text: valid ? panel.format(value) : 'n/a',
        detail: valid ? (panel.detail?.(r) ?? panel.format(value)) : 'not available',
      };
    });
    const max = Math.max(0, ...rows.map(r => r.value));
    const valueWidth = Math.max(0, ...rows.map(r => r.text.length)) * CHAR_WIDTH + 8;
    const barMaxWidth = WIDTH - PADDING - barX - valueWidth;

    out.push(`<text class="heading" x="${PADDING}" y="${y + 12}">${escapeXml(panel.heading)}</text>`);
    y += PANEL_HEADING_HEIGHT;

    const top = y;
    rows.forEach((row, i) => {
      const { tool, version } = rowLabels[i];
      const textY = y + ROW_HEIGHT / 2 + 4;
      const barWidth = max > 0 && row.value > 0 ? Math.max(2, (row.value / max) * barMaxWidth) : 0;

      out.push(`<g>`);
      out.push(`<title>${escapeXml(`${tool}${version ? ' ' + version : ''}: ${row.detail}`)}</title>`);
      out.push(
        `<text class="label" x="${barX - LABEL_GAP}" y="${textY}" text-anchor="end">${escapeXml(tool)}` +
          (version ? `<tspan class="secondary"> ${escapeXml(version)}</tspan>` : '') +
          `</text>`
      );
      if (barWidth > 0) {
        out.push(`<path class="bar" d="${barPath(barX, y + (ROW_HEIGHT - BAR_HEIGHT) / 2, barWidth, BAR_HEIGHT)}"/>`);
      }
      out.push(
        `<text class="${row.value > 0 ? 'value' : 'secondary'}" x="${round(barX + barWidth + 8)}" y="${textY}">${escapeXml(row.text)}</text>`
      );
      out.push(`</g>`);
      y += ROW_HEIGHT;
    });

    out.push(`<line class="axis" x1="${barX}" y1="${top}" x2="${barX}" y2="${y}"/>`);
    y += PANEL_GAP;
  }

  const height = y - PANEL_GAP + PADDING;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${height}" viewBox="0 0 ${WIDTH} ${height}" role="img" aria-label="${escapeXml(title)}" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">`,
    `<style>${STYLE}</style>`,
    `<rect class="surface" width="${WIDTH}" height="${height}"/>`,
    ...out,
    `</svg>`,
    '',
  ].join('\n');
}

// A bar that is square at the baseline (left) and rounded at the data end (right).
function barPath(x, y, width, height) {
  const r = Math.min(BAR_RADIUS, width, height / 2);
  const w = round(width - r);
  return (
    `M${x},${y}h${w}a${r},${r} 0 0 1 ${r},${r}v${height - 2 * r}` +
    `a${r},${r} 0 0 1 ${-r},${r}h${-w}z`
  );
}

function round(n) {
  return Math.round(n * 100) / 100;
}

function formatTime(seconds) {
  const ms = seconds * 1000;
  if (ms < 1000) return `${ms.toFixed(0)} ms`;
  return `${seconds.toFixed(2)} s`;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(2)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
