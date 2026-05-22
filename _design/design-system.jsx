// Brand identity guide — DARK terminal/IDE aesthetic, no cream.
// Single accent: sunset orange.

function DSPage({ width = 1280 }) {
  const c = BRAND;
  return (
    <div style={{
      width,
      background: c.bg,
      color: c.fg,
      fontFamily: 'var(--brand-mono)',
      fontWeight: 400,
    }}>
      {/* ── 1. Cover ───────────────────────────────────────────── */}
      <section style={{ padding: '72px 80px 64px', borderBottom: `1px solid ${c.border}` }}>
        <DSMeta n="01" label="brand identity guide · v2" />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 64 }}>
          <div>
            <div style={{ fontFamily: 'var(--brand-serif)', fontStyle: 'italic', fontSize: 28, color: c.fgMuted, marginBottom: 12, fontWeight: 400 }}>
              Hombre Pájaro
            </div>
            <h1 style={{
              fontFamily: 'var(--brand-mono)', fontWeight: 500,
              fontSize: 128, lineHeight: 0.92, letterSpacing: '-0.05em',
              margin: 0, color: c.fg,
            }}>
              birdman<span style={{ color: c.sunset }}>.</span>dev
            </h1>
            <div style={{ marginTop: 28, fontSize: 14, letterSpacing: '0.08em', textTransform: 'uppercase', color: c.fgMuted }}>
              Solo OK <span style={{ color: c.fgSubtle, margin: '0 8px' }}>·</span> Flocks OK
            </div>
          </div>
          <BirdSeal size={240} color={c.fg} />
        </div>
        <div style={{ marginTop: 64, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 32, fontSize: 13, color: c.fgMuted, lineHeight: 1.6 }}>
          <div>
            <DSLabel>the strange bird</DSLabel>
            A multi-hyphenate identity — software developer, musician, writer, adventurer. One judgment-free signal across every niche.
          </div>
          <div>
            <DSLabel>the big why</DSLabel>
            To champion creative freedom by bridging technical precision and artistic spontaneity. Code and craft, symbiotic.
          </div>
          <div>
            <DSLabel>the storyworld</DSLabel>
            A circular seal as melting pot. Behind-the-scenes integrity, evolutionary transformation, spontaneous adventure.
          </div>
        </div>
      </section>

      {/* ── 2. The Seal ───────────────────────────────────────── */}
      <section style={{ padding: '72px 80px', borderBottom: `1px solid ${c.border}` }}>
        <DSMeta n="02" label="primary seal" />
        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 64, marginTop: 32 }}>
          <div>
            <h2 style={dsH2}>The seal</h2>
            <p style={dsP}>
              A spiral-bodied bird inside a circle. The body is a tight curl — technical precision; the tail becomes the wave that forms the seal's floor — fluid creative energy. No traditional motifs, no skewing, no organic textures.
            </p>
            <p style={dsP}>Studied spontaneity. It tries hard to look effortless.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, border: `1px solid ${c.border}` }}>
            <SealCell label="primary · warm bone">
              <BirdSeal size={180} color={c.fg} />
            </SealCell>
            <SealCell label="tech blue" bg={c.surface}>
              <BirdSeal size={180} color={c.ink} />
            </SealCell>
            <SealCell label="sunset" bg={c.surfaceHi}>
              <BirdSeal size={180} color={c.sunset} />
            </SealCell>
            <SealCell label="twilight" bg={c.surface}>
              <BirdSeal size={180} color={c.twilight} />
            </SealCell>
            <SealCell label="muted" bg={c.bg}>
              <BirdSeal size={180} color={c.fgMuted} />
            </SealCell>
            <SealCell label="on accent · sunset" bg={c.sunset}>
              <BirdSeal size={180} color={c.bg} />
            </SealCell>
          </div>
        </div>

        {/* Construction & sizes */}
        <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
          <div style={{ border: `1px dashed ${c.fgSubtle}66`, padding: 32 }}>
            <DSLabel>clear space</DSLabel>
            <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', inset: -28, border: `1px dashed ${c.sunset}88` }} />
                <BirdSeal size={160} color={c.fg} />
              </div>
            </div>
            <div style={{ marginTop: 24, fontSize: 11, color: c.fgMuted, textAlign: 'center', lineHeight: 1.6 }}>
              Minimum clear space = ¼ of the seal's diameter, on all sides.<br />
              Never crop, skew, or recolor outside the approved palette.
            </div>
          </div>
          <div style={{ border: `1px dashed ${c.fgSubtle}66`, padding: 32 }}>
            <DSLabel>scale</DSLabel>
            <div style={{ marginTop: 24, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', gap: 16 }}>
              {[160, 96, 56, 32, 20].map((s) => (
                <div key={s} style={{ textAlign: 'center' }}>
                  <BirdSeal size={s} color={c.fg} />
                  <div style={{ marginTop: 12, fontSize: 10, color: c.fgSubtle }}>{s}px</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28, fontSize: 11, color: c.fgMuted, textAlign: 'center' }}>
              Minimum render size: <span style={{ color: c.fg }}>20px</span> (favicon).
              Below that, use the glyph without the ring.
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Wordmark + Lockups ────────────────────────────── */}
      <section style={{ padding: '72px 80px', borderBottom: `1px solid ${c.border}` }}>
        <DSMeta n="03" label="wordmark · lockups" />
        <h2 style={{ ...dsH2, marginTop: 32 }}>The wordmark</h2>
        <p style={{ ...dsP, maxWidth: 640 }}>
          Lowercase, monospaced. The <span style={{ color: c.sunset }}>d</span> and <span style={{ color: c.sunset }}>a</span> carry small dot-eyes — windows to the soul, in the spirit of the seal.
        </p>

        <div style={{ marginTop: 40, padding: '64px 48px', background: c.surface, border: `1px solid ${c.border}`, display: 'flex', justifyContent: 'center' }}>
          <Wordmark size={120} color={c.fg} />
        </div>

        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          <LockupCell label="horizontal · primary" bg={c.bg}>
            <Lockup size={88} color={c.fg} />
          </LockupCell>
          <LockupCell label="horizontal · panel" bg={c.surface}>
            <Lockup size={88} color={c.fg} />
          </LockupCell>
          <LockupCell label="stacked" bg={c.surfaceHi}>
            <Lockup size={88} stack color={c.fg} />
          </LockupCell>
          <LockupCell label="entity · long form" bg={c.bg}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <BirdSeal size={72} color={c.fg} />
              <div style={{ lineHeight: 1.1 }}>
                <Wordmark size={36} color={c.fg} />
                <div style={{ fontFamily: 'var(--brand-serif)', fontStyle: 'italic', fontSize: 16, color: c.fgMuted, marginTop: 6 }}>
                  Hombre Pájaro Productions
                </div>
              </div>
            </div>
          </LockupCell>
        </div>
      </section>

      {/* ── 4. Color ──────────────────────────────────────────── */}
      <section style={{ padding: '72px 80px', borderBottom: `1px solid ${c.border}` }}>
        <DSMeta n="04" label="palette · dark technical" />
        <h2 style={{ ...dsH2, marginTop: 32 }}>Color</h2>
        <p style={{ ...dsP, maxWidth: 640 }}>
          A dark technical palette. Deep ink grounds; navy-blue brand; sunset orange as the single accent. No cream. No purple. No pink.
        </p>

        {/* Surfaces row */}
        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: `1px solid ${c.border}` }}>
          <Swatch name="Page" hex={c.bg} usage="root canvas" />
          <Swatch name="Surface" hex={c.surface} usage="cards · panels" />
          <Swatch name="Surface Hi" hex={c.surfaceHi} usage="raised cards" />
          <Swatch name="Brand Ink" hex={c.ink} usage="brand navy · highlights" />
        </div>
        {/* Text row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderLeft: `1px solid ${c.border}`, borderRight: `1px solid ${c.border}`, borderBottom: `1px solid ${c.border}` }}>
          <Swatch name="Foreground" hex={c.fg} usage="primary text" lightOn />
          <Swatch name="Muted" hex={c.fgMuted} usage="secondary · prose" lightOn />
          <Swatch name="Subtle" hex={c.fgSubtle} usage="captions · meta" lightOn />
          <Swatch name="Sunset" hex={c.sunset} usage="single accent · links · CTAs" />
        </div>

        {/* Pairings */}
        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          <Pairing fg={c.fg} bg={c.bg} label="primary · page" border={c.border} />
          <Pairing fg={c.fg} bg={c.surface} label="surface · cards" border={c.border} />
          <Pairing fg={c.bg} bg={c.sunset} label="accent · CTA" border={c.border} />
        </div>
      </section>

      {/* ── 5. Type ──────────────────────────────────────────── */}
      <section style={{ padding: '72px 80px', borderBottom: `1px solid ${c.border}` }}>
        <DSMeta n="05" label="monospaced edge · typography" />
        <h2 style={{ ...dsH2, marginTop: 32 }}>Typography</h2>
        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>
          <div>
            <DSLabel>display + ui</DSLabel>
            <div style={{ fontFamily: 'var(--brand-mono)', fontWeight: 500, fontSize: 88, letterSpacing: '-0.04em', lineHeight: 0.95, color: c.fg, margin: '8px 0 16px' }}>
              JetBrains&nbsp;Mono
            </div>
            <div style={{ fontSize: 12, color: c.fgSubtle, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              5 weights · light → bold
            </div>
            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 8, fontFamily: 'var(--brand-mono)' }}>
              {[300, 400, 500, 600, 700].map((w) => (
                <div key={w} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: `1px dashed ${c.border}`, padding: '6px 0' }}>
                  <span style={{ fontWeight: w, fontSize: 22, color: c.fg }}>The strange bird flies solo, OK</span>
                  <span style={{ fontSize: 11, color: c.fgSubtle }}>{w}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <DSLabel>prose · long form</DSLabel>
            <div style={{ fontFamily: 'var(--brand-serif)', fontStyle: 'italic', fontSize: 88, letterSpacing: '-0.02em', lineHeight: 0.95, color: c.fg, margin: '8px 0 16px', fontWeight: 400 }}>
              Source&nbsp;Serif
            </div>
            <div style={{ fontSize: 12, color: c.fgSubtle, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              for essays, captions, italic byline
            </div>
            <div style={{ marginTop: 24, fontFamily: 'var(--brand-serif)', fontSize: 18, lineHeight: 1.55, color: c.fgMuted, textWrap: 'pretty' }}>
              The izakaya was always a melting pot — a neutral ground where the developer, the musician, the writer and the wanderer could put down their masks and meet. Birdman keeps that table set, only now the lights are a screen.
            </div>
          </div>
        </div>

        {/* Type scale */}
        <div style={{ marginTop: 56, borderTop: `1px solid ${c.border}`, paddingTop: 32 }}>
          <DSLabel>scale</DSLabel>
          <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '120px 1fr 200px', rowGap: 4, alignItems: 'baseline' }}>
            {[
              ['display', 88, 500, 'birdman.dev'],
              ['h1', 56, 500, 'Selected works'],
              ['h2', 32, 500, 'now playing'],
              ['h3', 20, 500, 'solo, ok'],
              ['body', 15, 400, 'A renaissance soul, judgment-free.'],
              ['caption', 11, 400, 'updated · 2026.05'],
            ].map(([name, size, w, sample]) => (
              <React.Fragment key={name}>
                <div style={{ fontSize: 11, color: c.fgSubtle, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{name}</div>
                <div style={{ fontSize: size, fontWeight: w, color: c.fg, letterSpacing: '-0.02em' }}>{sample}</div>
                <div style={{ fontSize: 11, color: c.fgSubtle, textAlign: 'right' }}>{size}px · {w}</div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Voice ──────────────────────────────────────────── */}
      <section style={{ padding: '72px 80px', borderBottom: `1px solid ${c.border}`, background: c.surface }}>
        <DSMeta n="06" label="voice · messaging" />
        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 64, marginTop: 32 }}>
          <div>
            <h2 style={dsH2}>Voice</h2>
            <p style={dsP}>
              Sleek. Sophisticated. Contemporary. No-frills. Witty without trying — blunt translations, a hint of spontaneity, never precious.
            </p>
            <div style={{ marginTop: 32, fontFamily: 'var(--brand-serif)', fontStyle: 'italic', fontSize: 28, color: c.fg, lineHeight: 1.3, fontWeight: 400 }}>
              "Solo OK,<br />Flocks OK."
            </div>
            <div style={{ marginTop: 12, fontSize: 11, color: c.fgSubtle, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              the tagline · dual purpose
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <VoiceCell mode="do" lines={[
              'Solo OK. Tonight: just me, vim, and the kettle.',
              'Shipped a thing. Read about it →',
              'Flocks OK — playing The Drift on the 14th, come.',
            ]} />
            <VoiceCell mode="dont" lines={[
              'Welcome to my journey of self-discovery!',
              'Innovating at the intersection of code and creativity ✨',
              'Hustle. Grind. Repeat. 🚀',
            ]} />
          </div>
        </div>
      </section>

      {/* ── 7. Components ─────────────────────────────────────── */}
      <section style={{ padding: '72px 80px', borderBottom: `1px solid ${c.border}` }}>
        <DSMeta n="07" label="components" />
        <h2 style={{ ...dsH2, marginTop: 32 }}>Components</h2>
        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
          <Cell label="buttons">
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <BtnPrimary>read the essay →</BtnPrimary>
              <BtnGhost>view source</BtnGhost>
              <BtnSunset>listen now</BtnSunset>
            </div>
          </Cell>
          <Cell label="tags · pills">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['code', 'music', 'writing', 'adventure', 'BTS'].map((t, i) => (
                <span key={t} style={{
                  fontSize: 12, padding: '4px 10px',
                  border: `1px solid ${i === 4 ? c.sunset : c.border}`,
                  borderRadius: 999,
                  color: i === 4 ? c.sunset : c.fgMuted,
                  background: 'transparent',
                }}>·{t}</span>
              ))}
            </div>
          </Cell>
          <Cell label="project card">
            <div style={{
              border: `1px solid ${c.border}`, padding: 16, background: c.surfaceHi,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: c.fgSubtle, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                <span>·001 · code</span>
                <span>2026</span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 500, marginTop: 12, letterSpacing: '-0.02em', color: c.fg }}>tori — a tiny terminal sequencer</div>
              <div style={{ fontSize: 13, color: c.fgMuted, marginTop: 8, lineHeight: 1.5, fontFamily: 'var(--brand-serif)' }}>
                A 16-step MIDI sequencer that lives in your shell. Solo OK.
              </div>
              <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                <span style={{ fontSize: 11, padding: '2px 8px', background: c.surface, color: c.fgMuted, border: `1px solid ${c.border}` }}>rust</span>
                <span style={{ fontSize: 11, padding: '2px 8px', background: c.surface, color: c.fgMuted, border: `1px solid ${c.border}` }}>cli</span>
              </div>
            </div>
          </Cell>
          <Cell label="release · mixtape">
            <div style={{
              padding: 16, background: c.ink, color: c.fg,
              border: `1px solid ${c.border}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 56, height: 56, background: c.sunset, display: 'grid', placeItems: 'center' }}>
                  <BirdGlyph size={36} color={c.bg} />
                </div>
                <div>
                  <div style={{ fontSize: 11, opacity: 0.7, letterSpacing: '0.08em', textTransform: 'uppercase' }}>EP · 04</div>
                  <div style={{ fontSize: 18, fontWeight: 500 }}>night mode, with birds</div>
                  <div style={{ fontSize: 12, opacity: 0.7, fontFamily: 'var(--brand-serif)', fontStyle: 'italic' }}>5 tracks · 18 min</div>
                </div>
              </div>
            </div>
          </Cell>
        </div>
      </section>

      {/* ── 8. Don'ts ─────────────────────────────────────────── */}
      <section style={{ padding: '72px 80px 88px' }}>
        <DSMeta n="08" label="guardrails · don'ts" />
        <h2 style={{ ...dsH2, marginTop: 32 }}>Guardrails</h2>
        <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          <Dont label="no skewing">
            <div style={{ transform: 'skewX(-12deg)', opacity: 0.9 }}><BirdSeal size={120} color={c.fg} /></div>
          </Dont>
          <Dont label="no organic textures">
            <div style={{ filter: 'url(#__brandRough)', opacity: 0.85 }}><BirdSeal size={120} color={c.fg} /></div>
            <svg width="0" height="0" style={{ position: 'absolute' }}>
              <filter id="__brandRough"><feTurbulence baseFrequency="0.9" numOctaves="2" /><feDisplacementMap in="SourceGraphic" scale="2" /></filter>
            </svg>
          </Dont>
          <Dont label="no traditional motifs">
            <div style={{ position: 'relative' }}>
              <BirdSeal size={120} color={c.fg} />
              <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 56 }}>🏮</div>
            </div>
          </Dont>
          <Dont label="don't mask the gaze">
            <div style={{ position: 'relative' }}>
              <Wordmark size={48} color={c.fg} />
              <div style={{ position: 'absolute', top: 4, left: 56, height: 4, width: 48, background: c.sunset }} />
            </div>
          </Dont>
        </div>
      </section>

      <footer style={{
        padding: '32px 80px', background: c.ink, color: c.fg,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 12, letterSpacing: '0.06em',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <BirdSeal size={32} color={c.fg} />
          <span>birdman.dev — brand identity v2 · 2026</span>
        </div>
        <span style={{ opacity: 0.6 }}>solo ok · flocks ok</span>
      </footer>
    </div>
  );
}

const dsH2 = { fontFamily: 'var(--brand-mono)', fontWeight: 500, fontSize: 32, letterSpacing: '-0.02em', margin: 0, color: BRAND.fg };
const dsP = { fontFamily: 'var(--brand-serif)', fontSize: 16, lineHeight: 1.55, color: BRAND.fgMuted, marginTop: 12, fontWeight: 400, textWrap: 'pretty' };

function DSMeta({ n, label }) {
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'baseline', fontSize: 11, letterSpacing: '0.12em', color: BRAND.fgSubtle, textTransform: 'uppercase' }}>
      <span style={{ color: BRAND.sunset }}>·{n}</span>
      <span>{label}</span>
      <span style={{ flex: 1, height: 1, background: BRAND.border, alignSelf: 'center' }} />
    </div>
  );
}
function DSLabel({ children }) {
  return <div style={{ fontSize: 11, letterSpacing: '0.12em', color: BRAND.fgSubtle, textTransform: 'uppercase', marginBottom: 8 }}>{children}</div>;
}
function SealCell({ children, label, bg }) {
  return (
    <div style={{
      background: bg || BRAND.bg, padding: 32,
      display: 'flex', flexDirection: 'column', gap: 16,
      alignItems: 'center', justifyContent: 'center',
      borderRight: `1px solid ${BRAND.border}`, borderBottom: `1px solid ${BRAND.border}`,
      minHeight: 240,
    }}>
      {children}
      <div style={{ fontSize: 10, letterSpacing: '0.1em', color: BRAND.fgSubtle, textTransform: 'uppercase' }}>{label}</div>
    </div>
  );
}
function LockupCell({ children, label, bg }) {
  return (
    <div style={{
      background: bg, padding: 48, border: `1px solid ${BRAND.border}`,
      display: 'flex', flexDirection: 'column', gap: 24,
      alignItems: 'center', justifyContent: 'center', minHeight: 200,
    }}>
      {children}
      <div style={{ fontSize: 10, letterSpacing: '0.1em', color: BRAND.fgSubtle, textTransform: 'uppercase' }}>{label}</div>
    </div>
  );
}
function Swatch({ name, hex, usage, lightOn }) {
  return (
    <div style={{
      background: hex, padding: 24, height: 200,
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      borderRight: `1px solid ${BRAND.border}`, borderBottom: `1px solid ${BRAND.border}`,
      color: lightOn ? BRAND.bg : BRAND.fg,
    }}>
      <div style={{ fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', opacity: 0.7 }}>{usage}</div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 500 }}>{name}</div>
        <div style={{ fontSize: 11, marginTop: 4, opacity: 0.7 }}>{hex.toUpperCase()}</div>
      </div>
    </div>
  );
}
function Pairing({ fg, bg, label, border }) {
  return (
    <div style={{
      background: bg, color: fg, padding: 24, minHeight: 120,
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      border: `1px solid ${border}`,
    }}>
      <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em' }}>solo ok</div>
      <div style={{ fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', opacity: 0.7 }}>{label}</div>
    </div>
  );
}
function VoiceCell({ mode, lines }) {
  const ok = mode === 'do';
  return (
    <div style={{ background: BRAND.bg, border: `1px solid ${BRAND.border}`, padding: 20 }}>
      <div style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: ok ? BRAND.fg : BRAND.sunset, marginBottom: 12 }}>
        {ok ? '✓ do' : '✗ don\u2019t'}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {lines.map((l, i) => (
          <div key={i} style={{ fontSize: 13, color: BRAND.fgMuted, lineHeight: 1.5, textDecoration: ok ? 'none' : 'line-through', textDecorationColor: `${BRAND.sunset}88` }}>{l}</div>
        ))}
      </div>
    </div>
  );
}
function Cell({ label, children }) {
  return (
    <div style={{ border: `1px solid ${BRAND.border}`, background: BRAND.surface, padding: 24, minHeight: 180, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <DSLabel>{label}</DSLabel>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>{children}</div>
    </div>
  );
}
function BtnPrimary({ children }) {
  return <button style={{
    fontSize: 13, fontWeight: 500, background: BRAND.fg, color: BRAND.bg,
    border: 0, padding: '10px 16px', cursor: 'pointer', letterSpacing: '0.02em',
  }}>{children}</button>;
}
function BtnGhost({ children }) {
  return <button style={{
    fontSize: 13, fontWeight: 500, background: 'transparent', color: BRAND.fg,
    border: `1px solid ${BRAND.fg}`, padding: '9px 16px', cursor: 'pointer', letterSpacing: '0.02em',
  }}>{children}</button>;
}
function BtnSunset({ children }) {
  return <button style={{
    fontSize: 13, fontWeight: 500, background: BRAND.sunset, color: BRAND.bg,
    border: 0, padding: '10px 16px', cursor: 'pointer', letterSpacing: '0.02em',
  }}>{children}</button>;
}
function Dont({ children, label }) {
  return (
    <div style={{ border: `1px solid ${BRAND.sunset}66`, background: BRAND.surface, padding: 24, position: 'relative', minHeight: 180, display: 'flex', flexDirection: 'column' }}>
      <div style={{ position: 'absolute', top: 12, right: 12, fontSize: 11, letterSpacing: '0.1em', color: BRAND.sunset, textTransform: 'uppercase' }}>✗ don't</div>
      <div style={{ flex: 1, display: 'grid', placeItems: 'center' }}>{children}</div>
      <div style={{ fontSize: 12, color: BRAND.fgMuted, marginTop: 12 }}>{label}</div>
    </div>
  );
}

Object.assign(window, { DSPage });
