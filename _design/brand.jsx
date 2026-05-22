// Birdman / Hombre Pájaro brand primitives — v3
// Logo is the uploaded logo.svg, used as-is via <img>. No path manipulation.
// Because the file is black on transparent, we ALWAYS frame the seal in a
// light "letterpress tile" (tech-blue paper) — that becomes a brand pattern.

const BRAND = {
  // Dusk palette — sunset light blues + bright oranges + twilight purple
  bg: '#0E1320',          // deepest ground (page)
  surface: '#161C2E',     // panels / cards
  surfaceHi: '#1F2640',   // raised panels
  ink: '#A1C0DB',         // Tech Blue (light, dusty sky) — the logo tile
  inkDeep: '#6F8AAB',     // deeper blue for hairlines
  inkPale: '#C9D9E9',     // very pale blue paper alt
  twilight: '#766187',    // Twilight Purple
  twilightDeep: '#473A52',
  fg: '#EDE6E0',          // primary text on dark — warm bone
  fgMuted: '#A89F9A',
  fgSubtle: '#6E6862',
  border: '#2A2F44',
  sunset: '#E97D4D',      // bright orange — single accent
  sunsetDim: '#8C4A2D',
  seal: '#0B0E16',        // logo ink (matches file's black)
};

// ─────────────────────────────────────────────────────────────
// BirdSeal — renders logo.svg as a CSS mask so we can recolor the line
// without touching the file. No background tile.
//   size:   render size in px
//   color:  line color (default: brand foreground)
// ─────────────────────────────────────────────────────────────
function BirdSeal({ size = 160, color = BRAND.fg, style }) {
  return (
    <div style={{
      width: size, height: size,
      backgroundColor: color,
      WebkitMaskImage: 'url(logo.svg)',
      maskImage: 'url(logo.svg)',
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      flexShrink: 0,
      ...style,
    }} aria-label="Birdman seal" />
  );
}

// Glyph alias — same component, used semantically at small sizes
function BirdGlyph({ size = 80, color = BRAND.fg, style }) {
  return <BirdSeal size={size} color={color} style={style} />;
}

// ─────────────────────────────────────────────────────────────
// Wordmark — lowercase mono. The d/a "eye-dots" are baked into the
// logo seal already, so we keep the wordmark clean here.
// ─────────────────────────────────────────────────────────────
function Wordmark({ size = 48, color = BRAND.fg, style }) {
  return (
    <span style={{
      fontFamily: 'var(--brand-mono)',
      fontWeight: 500,
      fontSize: size,
      letterSpacing: '-0.04em',
      color,
      lineHeight: 1,
      display: 'inline-block',
      ...style,
    }}>birdman</span>
  );
}

// ─────────────────────────────────────────────────────────────
// Lockup — seal tile + wordmark
// ─────────────────────────────────────────────────────────────
function Lockup({ size = 64, stack = false, color = BRAND.fg, style }) {
  return (
    <div style={{
      display: 'inline-flex',
      flexDirection: stack ? 'column' : 'row',
      alignItems: 'center',
      gap: stack ? size * 0.25 : size * 0.35,
      ...style,
    }}>
      <BirdSeal size={size} color={color} />
      <Wordmark size={size * 0.55} color={color} />
    </div>
  );
}

Object.assign(window, { BRAND, BirdSeal, BirdGlyph, Wordmark, Lockup });
