// Category chart. Hand-drawn SVG (no chart library, no runtime fetch).
// Horizontal bars: average discount per category, sorted best first.
// The gridlines are 0/20/40/60 on a 0-70% scale; the bars use the same
// red as the verdict pills and the masthead. It is the same chart on the
// Compare page and in the cover screenshot.

export function categoryChart(rows, opts = {}) {
  const width = opts.width || 560;
  const rowHeight = 34;
  const labelWidth = 118;
  const valueWidth = 44;
  const top = 6;
  const height = top + rows.length * rowHeight + 22;
  const barMax = width - labelWidth - valueWidth;
  const scaleMax = 70;
  const grid = [0, 20, 40, 60];
  const x = (pct) => labelWidth + (pct / scaleMax) * barMax;

  let s = `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="Average discount by category" width="${width}" height="${height}">`;
  for (const g of grid) {
    s += `<line x1="${x(g).toFixed(1)}" y1="${top}" x2="${x(g).toFixed(1)}" y2="${top + rows.length * rowHeight}" stroke="#e3dccb" stroke-width="1"/>`;
    s += `<text x="${x(g).toFixed(1)}" y="${height - 6}" font-size="11" fill="#5a5a5a" text-anchor="middle">${g}%</text>`;
  }
  rows.forEach((row, i) => {
    const y = top + i * rowHeight;
    const barW = Math.max(2, (row.avg / scaleMax) * barMax);
    s += `<text x="${labelWidth - 8}" y="${y + 15}" font-size="13" fill="#191919" text-anchor="end">${esc(row.category)}</text>`;
    s += `<rect x="${labelWidth}" y="${y + 4}" width="${barW.toFixed(1)}" height="18" fill="#c8102e" rx="2"/>`;
    s += `<text x="${labelWidth + barW + 6}" y="${y + 19}" font-size="13" font-weight="700" fill="#191919">${row.avg}%</text>`;
  });
  s += '</svg>';
  return s;
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
