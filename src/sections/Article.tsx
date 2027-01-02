import { useEffect, useRef } from 'react'
import { article } from '../content/article'

/** Opens from any link to #article, so the piece has its own address to share. */
export function Article() {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const sync = () => {
      const d = ref.current!
      if (location.hash === '#article') { if (!d.open) { d.showModal(); d.scrollTop = 0; document.documentElement.style.overflow = 'hidden' } } else if (d.open) d.close()
    }
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  const closed = () => {
    document.documentElement.style.overflow = ''
    if (location.hash === '#article') history.replaceState(null, '', '#maestroville')
  }
  return (
    <dialog ref={ref} className="reader" aria-label={article.title} onClose={closed} onClick={(e) => { if (e.target === ref.current) ref.current!.close() }}>
      <div className="reader-bar">
        <a className="btn line" href={article.file} download>Download PDF</a>
        <button type="button" className="btn" onClick={() => ref.current!.close()}>Close</button>
      </div>
      <article>
        <h2>{article.title}</h2>
        <p className="by">{article.by}</p>
        {article.parts.map((p, i) => <section key={i}>{p.head && <h3>{p.head}</h3>}{p.paras.map((t) => <p key={t}>{t}</p>)}</section>)}
      </article>
    </dialog>
  )
}
