/* =====================================================================
   SPRITE GENERATOR  ·  turns pixel-art PNGs into the text maps that makeSprite() draws
   From Integreat!'s browser console:

     SpriteGenerator.pick('sword')                       choose a PNG, get the code in the console
     new SpriteGenerator().fromURL('icon.png', 'icon')   or load one by URL (needs a web server, not file://)

   Each result is { name, rows, newColors, code }. `code` is ready to paste into SPR_DEF; any colours the game
   palette doesn't have are listed for pasting into PAL.

   Options:
     palette       characters to reuse, { char: '#rrggbb' }   (default: the game's PAL)
     tolerance     how far a colour may be from a palette colour and still use it, 0-441   (default 12)
     pixelSize     screen pixels per art pixel, for upscaled art   (default: detected)
     alphaCutoff   pixels more transparent than this are empty   (default 128)
     trim          crop the empty margin   (default true)
     outline       character to drop where it outlines the art, because makeSprite() draws its own, e.g. 'k'
   ===================================================================== */
class SpriteGenerator {
  constructor(options = {}) {
    this.options = {
      palette: typeof PAL === 'undefined' ? {} : PAL,
      tolerance: 12,
      pixelSize: 0,
      alphaCutoff: 128,
      trim: true,
      outline: '',
      ...options,
    };
  }

  // opens a file dialog and logs the code for every PNG chosen
  static pick(name, options) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/png';
    input.multiple = true;
    return new Promise((resolve) => {
      input.onchange = async () => {
        const gen = new SpriteGenerator(options),
          out = [];
        // one at a time, so new colours from one file are reused by the next
        for (const file of input.files) out.push(await gen.fromFile(file, input.files.length > 1 ? undefined : name));
        out.forEach((r) => console.log(r.code));
        resolve(out);
      };
      input.click();
    });
  }

  async fromFile(file, name = file.name.replace(/\.\w+$/, '')) {
    const url = URL.createObjectURL(file);
    try {
      return await this.fromURL(url, name);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async fromURL(url, name = 'sprite') {
    const img = new Image();
    img.src = url;
    await img.decode();
    return this.fromImage(img, name);
  }

  fromImage(img, name = 'sprite') {
    const c = document.createElement('canvas');
    c.width = img.naturalWidth || img.width;
    c.height = img.naturalHeight || img.height;
    const x = c.getContext('2d');
    x.drawImage(img, 0, 0);
    return this.fromImageData(x.getImageData(0, 0, c.width, c.height), name);
  }

  // the conversion itself: needs only { width, height, data: RGBA bytes }
  fromImageData(image, name = 'sprite') {
    const { alphaCutoff, trim, pixelSize } = this.options,
      { width, height, data } = image;
    // every pixel as 0xrrggbb, or -1 for empty
    const px = Array.from({ length: height }, (_, y) =>
      Array.from({ length: width }, (_, x) => {
        const i = (y * width + x) * 4;
        return data[i + 3] < alphaCutoff ? -1 : (data[i] << 16) | (data[i + 1] << 8) | data[i + 2];
      }),
    );
    const box = this._bounds(px);
    if (!box) throw new Error(`${name}: the image is completely transparent`);
    const size = pixelSize || this._pixelSize(px, box);
    const area = trim ? box : { x0: box.x0 % size, y0: box.y0 % size, x1: width, y1: height };
    const w = Math.ceil((area.x1 - area.x0) / size),
      h = Math.ceil((area.y1 - area.y0) / size);
    if (w > 256 || h > 256) throw new Error(`${name}: ${w}x${h} is too big for a sprite. Pass pixelSize if the art is upscaled.`);
    // sample the middle of each art pixel
    const mid = Math.floor(size / 2),
      cells = Array.from({ length: h }, (_, j) =>
        Array.from({ length: w }, (_, i) => {
          const y = Math.min(height - 1, area.y0 + j * size + mid),
            x = Math.min(width - 1, area.x0 + i * size + mid);
          return px[y][x];
        }),
      );

    const newColors = {},
      cache = new Map();
    let rows = cells.map((row) =>
      row
        .map((rgb) => {
          if (rgb < 0) return '.';
          if (!cache.has(rgb)) cache.set(rgb, this._charFor(rgb, newColors));
          return cache.get(rgb);
        })
        .join(''),
    );
    if (this.options.outline) rows = this._stripOutline(rows, this.options.outline);
    return { name, rows, newColors, code: this._code(name, rows, newColors) };
  }

  _bounds(px) {
    let x0 = Infinity,
      y0 = Infinity,
      x1 = 0,
      y1 = 0;
    px.forEach((row, y) =>
      row.forEach((v, x) => {
        if (v < 0) return;
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x + 1);
        y1 = Math.max(y1, y + 1);
      }),
    );
    return x1 ? { x0, y0, x1, y1 } : null;
  }

  // the largest square size that every colour change lines up with
  _pixelSize(px, { x0, y0, x1, y1 }) {
    const gcd = (a, b) => (b ? gcd(b, a % b) : a);
    let size = gcd(x1 - x0, y1 - y0);
    for (let y = y0; y < y1 && size > 1; y++)
      for (let x = x0; x < x1; x++) {
        if (x > x0 && px[y][x] !== px[y][x - 1]) size = gcd(size, x - x0);
        if (y > y0 && px[y][x] !== px[y - 1][x]) size = gcd(size, y - y0);
      }
    return size;
  }

  // the nearest palette character within tolerance, otherwise a new one (remembered for later images)
  _charFor(rgb, newColors) {
    const parts = (n) => [(n >> 16) & 255, (n >> 8) & 255, n & 255],
      want = parts(rgb);
    let best = null,
      bestD = Infinity;
    for (const [ch, hex] of Object.entries(this.options.palette)) {
      const got = parts(parseInt(hex.slice(1), 16)),
        d = Math.hypot(got[0] - want[0], got[1] - want[1], got[2] - want[2]);
      if (d < bestD) {
        bestD = d;
        best = ch;
      }
    }
    if (bestD <= this.options.tolerance) return best;
    const free = [...'adfhijsuxzADFHIJKLMOQSUVWXZ0123456789'].find((ch) => !(ch in this.options.palette));
    // out of characters: settle for the closest colour
    if (!free) return best;
    const hex = '#' + rgb.toString(16).padStart(6, '0');
    this.options.palette = { ...this.options.palette, [free]: hex };
    newColors[free] = hex;
    return free;
  }

  // drops outline pixels on the outer edge: those with an empty or off-image neighbour
  _stripOutline(rows, ch) {
    const empty = (x, y) => !rows[y] || !rows[y][x] || rows[y][x] === '.';
    const out = rows.map((row, y) =>
      [...row].map((c, x) => (c === ch && (empty(x - 1, y) || empty(x + 1, y) || empty(x, y - 1) || empty(x, y + 1)) ? '.' : c)).join(''),
    );
    if (!this.options.trim) return out;
    const used = out.map((r) => r.search(/[^.]/)).filter((i) => i >= 0);
    if (!used.length) return rows;
    const left = Math.min(...used),
      right = Math.max(...out.map((r) => r.replace(/\.+$/, '').length));
    const first = out.findIndex((r) => /[^.]/.test(r));
    let last = out.length - 1;
    while (!/[^.]/.test(out[last])) last--;
    return out.slice(first, last + 1).map((r) => r.slice(left, right));
  }

  _code(name, rows, newColors) {
    const key = /^[A-Za-z_$][\w$]*$/.test(name) ? name : `'${name.replace(/['\\]/g, '\\$&')}'`;
    const colors = Object.entries(newColors).map(([ch, hex]) => `  ${/\d/.test(ch) ? `'${ch}'` : ch}: '${hex}',`);
    return (
      (colors.length ? `// add to PAL\n${colors.join('\n')}\n\n// add to SPR_DEF\n` : '') +
      `  ${key}: [\n${rows.map((r) => `    '${r}',`).join('\n')}\n  ],`
    );
  }
}

if (typeof module !== 'undefined') module.exports = SpriteGenerator;
