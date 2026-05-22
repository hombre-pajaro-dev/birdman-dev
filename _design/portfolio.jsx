// birdman.dev — DARK terminal/IDE aesthetic, single sunset accent, no cream.

function PortfolioPage({ width = 1280 }) {
  const c = BRAND;
  const accent = c.sunset;

  return (
    <div style={{
      width, background: c.bg, color: c.fg,
      fontFamily: 'var(--brand-mono)', fontSize: 14,
    }}>
      <BrowserBar />

      {/* Nav */}
      <nav style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '20px 56px', borderBottom: `1px solid ${c.border}`,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <BirdSeal size={36} color={c.fg} />
          <Wordmark size={20} color={c.fg} />
          <span style={{ color: accent, fontSize: 20, fontWeight: 500 }}>.dev</span>
        </div>
        <div style={{ display: 'flex', gap: 28, fontSize: 13, color: c.fgMuted }}>
          {['work', 'music', 'writing', 'adventures', 'now', 'contact'].map((x, i) => (
            <a key={x} href={`#${x}`} style={{
              color: i === 0 ? c.fg : c.fgMuted, textDecoration: 'none',
              borderBottom: i === 0 ? `1px solid ${accent}` : '1px solid transparent',
              paddingBottom: 2,
            }}>·{x}</a>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12, color: c.fgSubtle }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: accent, boxShadow: `0 0 8px ${accent}` }} />
          <span>online · jakarta</span>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ padding: '88px 56px 72px', borderBottom: `1px solid ${c.border}` }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 64, alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', color: c.fgSubtle, marginBottom: 24 }}>
              ·001 · christoph darjanto · the strange bird
            </div>
            <h1 style={{
              fontWeight: 500, fontSize: 88, lineHeight: 0.96, letterSpacing: '-0.045em',
              margin: 0, color: c.fg, textWrap: 'balance',
            }}>
              software developer,<br />
              musician, writer,<br />
              <span style={{ fontFamily: 'var(--brand-serif)', fontStyle: 'italic', color: accent, fontWeight: 400, letterSpacing: '-0.02em' }}>
                & adventurer.
              </span>
            </h1>
            <p style={{
              fontFamily: 'var(--brand-serif)', fontSize: 19, lineHeight: 1.55,
              color: c.fgMuted, marginTop: 28, maxWidth: 560, fontWeight: 400, textWrap: 'pretty',
            }}>
              Building quiet, precise tools by day; writing songs and essays by night. This is the public ledger — code, releases, miles, and the goals I'm chasing this season. Solo OK. Flocks OK.
            </p>
            <div style={{ marginTop: 36, display: 'flex', gap: 12, alignItems: 'center' }}>
              <button style={{ fontFamily: 'var(--brand-mono)', fontSize: 13, fontWeight: 500, background: c.fg, color: c.bg, border: 0, padding: '12px 18px', cursor: 'pointer' }}>read selected works →</button>
              <button style={{ fontFamily: 'var(--brand-mono)', fontSize: 13, fontWeight: 500, background: 'transparent', color: c.fg, border: `1px solid ${c.fg}`, padding: '11px 18px', cursor: 'pointer' }}>·subscribe</button>
              <span style={{ fontSize: 12, color: c.fgSubtle, marginLeft: 12 }}>62 issues · ~monthly</span>
            </div>
          </div>

          <div style={{ display: 'grid', placeItems: 'center' }}>
            <div style={{
              width: 320, height: 320, background: c.surface,
              border: `1px solid ${c.border}`, display: 'grid', placeItems: 'center',
              position: 'relative',
            }}>
              <BirdSeal size={240} color={c.fg} />
              <div style={{
                position: 'absolute', bottom: 12, left: 16, right: 16,
                display: 'flex', justifyContent: 'space-between', fontSize: 10,
                color: c.fgSubtle, letterSpacing: '0.1em', textTransform: 'uppercase',
              }}>
                <span>·hombre pájaro</span>
                <span>est. 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Now */}
      <section style={{ padding: '40px 56px', borderBottom: `1px solid ${c.border}`, background: c.surface }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 32 }}>
          <NowCell label="·now coding" value="tori v0.4" sub="rust · cli sequencer" dot accent={accent} />
          <NowCell label="·now playing" value="night mode, with birds" sub="ep · 04 · mixing" />
          <NowCell label="·now reading" value="The Three-Body Problem" sub="liu cixin · pg. 214" />
          <NowCell label="·now wandering" value="Banda Islands" sub="indonesia · solo" />
        </div>
      </section>

      {/* Software */}
      <Section id="work" n="02" label="selected works · code">
        <h2 style={secH2}>Software</h2>
        <p style={secP}>Things I've built and shipped. The clinical edge. Most are open source.</p>
        <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
          <ProjectCard n="·001" title="tori" sub="a tiny terminal sequencer" blurb="A 16-step MIDI sequencer that lives in your shell. Built for laptop sets where opening a DAW is a commitment. Vim-bindings, OSC out, ~3MB binary." tags={['rust', 'cli', 'midi']} year="2026" stars="1.2k" featured />
          <ProjectCard n="·002" title="paperboy" sub="static site engine" blurb="The engine birdman.dev runs on. Markdown in, hand-tuned typography out. No JS unless you ask." tags={['typescript', 'ssg']} year="2025" stars="380" />
          <ProjectCard n="·003" title="izakaya" sub="self-hosted irc bridge" blurb="A small melting pot for chat. Bridges Discord, Matrix, IRC into one room with one log. Solo OK; flocks OK." tags={['go', 'self-host']} year="2025" stars="612" />
          <ProjectCard n="·004" title="wave-table" sub="web audio synth toy" blurb="Drag a wave, hear a wave. A pedagogical synth for the browser, used in three university courses. Probably my most popular thing." tags={['web audio', 'svelte']} year="2024" stars="2.4k" />
        </div>
        <ViewAll count="14 more" />
      </Section>

      {/* Music */}
      <section id="music" style={{ background: c.ink, borderBottom: `1px solid ${c.border}` }}>
        <div style={{ padding: '72px 56px' }}>
          <SecMeta n="03" label="releases · music" />
          <h2 style={{ ...secH2, marginTop: 24 }}>Music</h2>
          <p style={secP}>
            Bedroom-recorded, late-shift mix. Mostly ambient & post-rock; sometimes a kalimba sneaks in. Releases under <span style={{ fontStyle: 'italic', fontFamily: 'var(--brand-serif)' }}>hombre pájaro</span>.
          </p>

          <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
            <ReleaseCard n="04" title="night mode, with birds" meta="ep · 5 tracks · 18 min" year="2026" active accent={accent} />
            <ReleaseCard n="03" title="solo, ok" meta="single · 4:12" year="2025" accent={accent} />
            <ReleaseCard n="02" title="kettle, kettle, kettle" meta="ep · 3 tracks · 11 min" year="2025" accent={accent} />
          </div>

          <div style={{ marginTop: 28, padding: 20, background: c.bg, border: `1px solid ${c.border}`, display: 'flex', alignItems: 'center', gap: 20 }}>
            <div style={{ width: 56, height: 56, background: accent, display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
              <svg width="20" height="20" viewBox="0 0 20 20"><path d="M5 3 L17 10 L5 17 Z" fill={c.bg} /></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, letterSpacing: '0.1em', color: c.fgSubtle, textTransform: 'uppercase' }}>now playing · 02 of 05</div>
              <div style={{ fontSize: 17, fontWeight: 500, marginTop: 4 }}>kettle song · night mode, with birds</div>
              <div style={{ marginTop: 12, height: 2, background: c.border, position: 'relative' }}>
                <div style={{ width: '38%', height: '100%', background: c.fg }} />
                <div style={{ position: 'absolute', left: '38%', top: -3, width: 8, height: 8, borderRadius: '50%', background: accent }} />
              </div>
            </div>
            <div style={{ fontSize: 12, color: c.fgMuted }}>01:24 / 03:48</div>
          </div>
        </div>
      </section>

      {/* Writing */}
      <Section id="writing" n="04" label="essays · field notes">
        <h2 style={secH2}>Writing</h2>
        <p style={secP}>Field notes from the intersection. Long-form essays on code, music, and the road.</p>

        <div style={{ marginTop: 40, borderTop: `1px solid ${c.border}` }}>
          {[
            { d: '2026.04.18', t: 'On writing software the way you write a song', r: '14 min', tag: 'craft' },
            { d: '2026.03.02', t: 'A kettle, a compiler, and three months in Lisbon', r: '22 min', tag: 'travel' },
            { d: '2026.01.30', t: 'Solo OK: in defense of working alone', r: '9 min', tag: 'work' },
            { d: '2025.12.11', t: 'The izakaya is a unit of architecture', r: '18 min', tag: 'spaces' },
            { d: '2025.11.04', t: 'Why my synth has only one knob', r: '6 min', tag: 'design' },
          ].map((e, i) => (
            <a key={i} href="#" style={{
              display: 'grid', gridTemplateColumns: '120px 1fr 100px 60px',
              gap: 20, padding: '20px 0', borderBottom: `1px solid ${c.border}`,
              textDecoration: 'none', color: 'inherit', alignItems: 'baseline',
            }}>
              <span style={{ fontSize: 12, color: c.fgSubtle, letterSpacing: '0.06em' }}>{e.d}</span>
              <span style={{ fontFamily: 'var(--brand-serif)', fontSize: 22, color: c.fg, fontWeight: 400, letterSpacing: '-0.01em' }}>{e.t}</span>
              <span style={{ fontSize: 11, color: c.fgSubtle, letterSpacing: '0.08em', textTransform: 'uppercase' }}>·{e.tag}</span>
              <span style={{ fontSize: 12, color: c.fgMuted, textAlign: 'right' }}>{e.r}</span>
            </a>
          ))}
        </div>
        <ViewAll count="archive · 84 essays" />
      </Section>

      {/* Adventures */}
      <section id="adventures" style={{ background: c.surface, borderBottom: `1px solid ${c.border}` }}>
        <div style={{ padding: '72px 56px' }}>
          <SecMeta n="05" label="adventures · log" />
          <h2 style={{ ...secH2, marginTop: 24 }}>Adventures</h2>
          <p style={secP}>Where the body has been while the mind was somewhere else.</p>

          <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
            <div style={{ background: c.bg, border: `1px solid ${c.border}`, height: 360, position: 'relative', overflow: 'hidden' }}>
              <StripedPlaceholder fg={c.fgSubtle} bg={c.bg} label="map · 2025–2026 · 23 stops" />
              {[
                { x: 20, y: 60, label: 'Jakarta' },
                { x: 28, y: 55, label: 'Bali' },
                { x: 30, y: 62, label: 'Banda' },
                { x: 50, y: 32, label: 'Lisbon' },
                { x: 60, y: 28, label: 'Berlin' },
                { x: 72, y: 38, label: 'Tokyo' },
                { x: 78, y: 42, label: 'Kyoto' },
              ].map((p, i) => (
                <div key={i} style={{ position: 'absolute', left: `${p.x}%`, top: `${p.y}%`, transform: 'translate(-50%,-50%)' }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: accent, boxShadow: `0 0 0 4px ${accent}33` }} />
                  <div style={{ position: 'absolute', left: 16, top: -2, fontSize: 10, letterSpacing: '0.06em', color: c.fg, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{p.label}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { y: '2026.04', p: 'Banda Islands', n: 'free-diving, no signal' },
                { y: '2026.02', p: 'Lisbon', n: 'three months, one synth' },
                { y: '2025.11', p: 'Kyoto', n: 'temple stays + tea' },
                { y: '2025.08', p: 'Berlin', n: 'studio session w/ Nils' },
                { y: '2025.05', p: 'Bali · Munduk', n: 'rice fields, more kettles' },
              ].map((t, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '70px 1fr', gap: 16, padding: '12px 0', borderBottom: `1px solid ${c.border}` }}>
                  <span style={{ fontSize: 11, color: c.fgSubtle, letterSpacing: '0.06em', paddingTop: 2 }}>{t.y}</span>
                  <div>
                    <div style={{ fontSize: 15, color: c.fg, fontWeight: 500 }}>{t.p}</div>
                    <div style={{ fontFamily: 'var(--brand-serif)', fontStyle: 'italic', fontSize: 13, color: c.fgMuted, marginTop: 2 }}>{t.n}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Goals */}
      <Section id="now" n="06" label="goals · this season">
        <div style={{ display: 'grid', gridTemplateColumns: '380px 1fr', gap: 64 }}>
          <div>
            <h2 style={secH2}>The chase</h2>
            <p style={secP}>
              Public goals, updated monthly. Honest about the misses. Updated <span style={{ color: c.fg }}>2026.05.06</span>.
            </p>
            <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
              <BirdGlyph size={28} color={accent} />
              <span style={{ fontFamily: 'var(--brand-serif)', fontStyle: 'italic', fontSize: 15, color: c.fgMuted }}>
                "studied spontaneity"
              </span>
            </div>
          </div>
          <div>
            {[
              { t: 'Ship tori v1.0 (the sequencer)', p: 78, sub: '2 features left · audio engine, midi-out polish' },
              { t: 'Release night mode, with birds', p: 60, sub: 'mixing 3 of 5 tracks · master in june' },
              { t: 'Publish 24 essays this year', p: 41, sub: '10 of 24 · two in draft · field notes #11' },
              { t: 'Read 20 books, 5 in indonesian', p: 35, sub: '7 of 20 · 1 of 5 · currently: 3-body problem' },
              { t: 'Visit 3 new countries', p: 33, sub: '1 of 3 · portugal · next: japan in october' },
            ].map((g, i) => (
              <div key={i} style={{ padding: '20px 0', borderBottom: `1px solid ${c.border}`, display: 'grid', gridTemplateColumns: '1fr 80px', gap: 20, alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: 16, color: c.fg, fontWeight: 500, letterSpacing: '-0.01em' }}>{g.t}</div>
                  <div style={{ fontSize: 12, color: c.fgMuted, marginTop: 4 }}>{g.sub}</div>
                  <div style={{ marginTop: 12, height: 3, background: c.border, position: 'relative' }}>
                    <div style={{ width: `${g.p}%`, height: '100%', background: accent }} />
                  </div>
                </div>
                <div style={{ fontSize: 28, fontWeight: 500, color: c.fg, textAlign: 'right', letterSpacing: '-0.02em' }}>
                  {g.p}<span style={{ fontSize: 14, color: c.fgSubtle }}>%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Contact */}
      <section id="contact" style={{ background: c.ink, borderBottom: `1px solid ${c.border}` }}>
        <div style={{ padding: '72px 56px' }}>
          <SecMeta n="07" label="say hi" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginTop: 24, alignItems: 'end' }}>
            <h2 style={{ fontWeight: 500, fontSize: 56, letterSpacing: '-0.03em', margin: 0, color: c.fg, lineHeight: 1.05, textWrap: 'balance' }}>
              the table is set.<br />
              <span style={{ fontFamily: 'var(--brand-serif)', fontStyle: 'italic', color: accent, fontWeight: 400 }}>
                pull up a chair.
              </span>
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[
                { l: 'email', v: 'hi@birdman.dev' },
                { l: 'github', v: '@hombrepajaro' },
                { l: 'mastodon', v: '@birdman@strange.bird' },
                { l: 'bandcamp', v: 'hombrepajaro.bc' },
              ].map((x) => (
                <a key={x.l} href="#" style={{ border: `1px solid ${c.border}`, padding: 16, textDecoration: 'none', color: c.fg }}>
                  <div style={{ fontSize: 11, letterSpacing: '0.1em', color: c.fgSubtle, textTransform: 'uppercase' }}>·{x.l}</div>
                  <div style={{ fontSize: 16, marginTop: 6 }}>{x.v}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer style={{
        padding: '32px 56px', borderTop: `1px solid ${c.border}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontSize: 11, color: c.fgSubtle, letterSpacing: '0.06em',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <BirdSeal size={22} color={c.fg} />
          <span>birdman.dev © 2026 hombre pájaro · jakarta</span>
        </div>
        <span style={{ color: c.fgMuted }}>solo ok · flocks ok</span>
        <span>built with paperboy</span>
      </footer>
    </div>
  );
}

const secH2 = { fontFamily: 'var(--brand-mono)', fontWeight: 500, fontSize: 44, letterSpacing: '-0.03em', margin: 0, lineHeight: 1.05, color: BRAND.fg };
const secP = { fontFamily: 'var(--brand-serif)', fontSize: 17, lineHeight: 1.55, marginTop: 14, fontWeight: 400, maxWidth: 560, textWrap: 'pretty', color: BRAND.fgMuted };

function BrowserBar() {
  const c = BRAND;
  return (
    <div style={{
      background: c.surfaceHi, borderBottom: `1px solid ${c.border}`,
      padding: '8px 16px', display: 'flex', alignItems: 'center', gap: 12,
      fontSize: 11, color: c.fgMuted,
    }}>
      <div style={{ display: 'flex', gap: 6 }}>
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: c.sunset }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#888' }} />
        <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#444' }} />
      </div>
      <div style={{ flex: 1, padding: '4px 12px', background: c.bg, textAlign: 'center', letterSpacing: '0.04em' }}>
        🔒 birdman.dev
      </div>
      <div style={{ opacity: 0.4 }}>·</div>
    </div>
  );
}

function NowCell({ label, value, sub, accent, dot }) {
  const c = BRAND;
  return (
    <div>
      <div style={{ fontSize: 11, letterSpacing: '0.1em', color: c.fgSubtle, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6 }}>
        {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: accent }} />}
        {label}
      </div>
      <div style={{ fontSize: 17, color: c.fg, fontWeight: 500, marginTop: 8, letterSpacing: '-0.01em' }}>{value}</div>
      <div style={{ fontSize: 12, color: c.fgSubtle, marginTop: 2, fontFamily: 'var(--brand-serif)', fontStyle: 'italic' }}>{sub}</div>
    </div>
  );
}

function Section({ id, n, label, children }) {
  return (
    <section id={id} style={{ padding: '72px 56px', borderBottom: `1px solid ${BRAND.border}` }}>
      <SecMeta n={n} label={label} />
      <div style={{ marginTop: 24 }}>{children}</div>
    </section>
  );
}
function SecMeta({ n, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, fontSize: 11, letterSpacing: '0.12em', color: BRAND.fgSubtle, textTransform: 'uppercase' }}>
      <span style={{ color: BRAND.sunset }}>·{n}</span>
      <span>{label}</span>
      <span style={{ flex: 1, height: 1, background: BRAND.border }} />
    </div>
  );
}

function ProjectCard({ n, title, sub, blurb, tags, year, stars, featured }) {
  const c = BRAND;
  return (
    <a href="#" style={{
      display: 'block', textDecoration: 'none', color: 'inherit',
      border: `1px solid ${c.border}`, background: featured ? c.surfaceHi : c.surface,
      padding: 24, position: 'relative',
    }}>
      {featured && (
        <div style={{ position: 'absolute', top: -1, right: -1, background: c.sunset, color: c.bg, padding: '4px 10px', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 500 }}>·featured</div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: c.fgSubtle, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
        <span>{n}</span>
        <span>★ {stars} · {year}</span>
      </div>
      <div style={{ marginTop: 16 }}>
        <div style={{ fontSize: 26, fontWeight: 500, color: c.fg, letterSpacing: '-0.02em' }}>{title}</div>
        <div style={{ fontFamily: 'var(--brand-serif)', fontStyle: 'italic', fontSize: 15, color: c.fgMuted, marginTop: 4 }}>{sub}</div>
      </div>
      <p style={{ fontSize: 13, color: c.fgMuted, lineHeight: 1.55, marginTop: 14, marginBottom: 16, fontFamily: 'var(--brand-serif)' }}>{blurb}</p>
      <div style={{ display: 'flex', gap: 6 }}>
        {tags.map((t) => (
          <span key={t} style={{ fontSize: 10, padding: '3px 8px', border: `1px solid ${c.border}`, color: c.fgMuted, letterSpacing: '0.04em' }}>·{t}</span>
        ))}
      </div>
    </a>
  );
}

function ReleaseCard({ n, title, meta, year, accent, active }) {
  const c = BRAND;
  return (
    <div style={{ border: `1px solid ${c.border}`, padding: 20, background: active ? c.bg : 'transparent' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, letterSpacing: '0.1em', color: c.fgSubtle, textTransform: 'uppercase' }}>
        <span style={{ color: active ? accent : c.fgSubtle }}>·{n}</span>
        <span>{year}</span>
      </div>
      <div style={{ marginTop: 14, fontSize: 18, fontWeight: 500, color: c.fg, letterSpacing: '-0.01em' }}>{title}</div>
      <div style={{ fontFamily: 'var(--brand-serif)', fontStyle: 'italic', fontSize: 12, color: c.fgMuted, marginTop: 4 }}>{meta}</div>
      <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 2, height: 24 }}>
        {Array.from({ length: 32 }).map((_, i) => {
          const h = active ? 4 + Math.abs(Math.sin(i * 0.6)) * 20 : 4 + Math.abs(Math.sin(i * 0.5 + parseInt(n))) * 12;
          return <div key={i} style={{ width: 2, height: h, background: i < 12 && active ? accent : c.fgSubtle }} />;
        })}
      </div>
    </div>
  );
}

function ViewAll({ count }) {
  const c = BRAND;
  return (
    <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 12 }}>
      <a href="#" style={{ fontSize: 13, color: c.fg, textDecoration: 'none', borderBottom: `1px solid ${c.sunset}`, paddingBottom: 2 }}>view all →</a>
      <span style={{ fontSize: 12, color: c.fgSubtle }}>{count}</span>
    </div>
  );
}

function StripedPlaceholder({ fg, bg, label }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: `repeating-linear-gradient(45deg, ${fg}11 0 1px, transparent 1px 12px), ${bg}`,
      display: 'grid', placeItems: 'center',
    }}>
      <div style={{ fontSize: 11, color: fg, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '6px 12px', background: bg, border: `1px solid ${fg}33` }}>
        {label}
      </div>
    </div>
  );
}

Object.assign(window, { PortfolioPage });
