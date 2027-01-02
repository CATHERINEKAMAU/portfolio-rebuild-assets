import { Scallop } from '../components/Motifs'
import { Lines, Reveal } from '../components/Reveal'
import { tools } from '../content/site'

/** Three overlapping rings, one per kind of work, each sized by what it holds. */
export function Tools() {
  return (
    <section className="tools" data-nav="about" aria-labelledby="tools-h">
      <Scallop color="var(--ivory)" />
      <div className="wrap">
        <div id="tools-h"><Lines className="display" lines={['The tools', 'behind the work']} /></div>
        <div className="orbits">
          {tools.map((t, g) => (
            <Reveal key={t.group} className={`orbit o${g}`} delay={g * 0.12}>
              <h3>{t.group}</h3>
              <ul>
                {t.items.map((it, i) => (
                  <li key={it.name} style={{ '--d': `${(g * 3 + i) * -0.9}s` } as React.CSSProperties}>
                    <span className="tool-tile"><img src={`./logos/${it.logo}.svg`} alt="" width="44" height="44" loading="lazy" /></span>
                    {it.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
      <Scallop color="var(--blush)" flip />
    </section>
  )
}
