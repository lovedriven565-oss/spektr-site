import '../styles/Process.css'
import { PhoneCall, ClipboardCheck, Sparkles, BadgeCheck, Check } from 'lucide-react'
import { process } from '../data/home'
import { responsiveSrcSet } from '@/lib/responsive'

const stepIcons = [PhoneCall, ClipboardCheck, Sparkles, BadgeCheck]

export default function Process() {
  return (
    <section className="v2-process v2-section">
      <div className="v2-container">
        <header className="v2-process__head">
          <p className="v2-eyebrow">Как мы работаем</p>
          <h2 className="v2-h2">Прозрачный процесс от заявки до приёмки</h2>
        </header>

        <div className="v2-process__layout">
          <ol className="v2-process__steps">
            {process.steps.map((s, i) => {
              const Icon = stepIcons[i] ?? PhoneCall
              return (
                <li key={s.title} className="v2-process__step">
                  <span className="v2-process__stepicon">
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <span className="v2-process__stepnum">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="v2-process__steptitle">{s.title}</h3>
                  <p className="v2-process__steptext">{s.description}</p>
                </li>
              )
            })}
          </ol>

          <aside className="v2-process__standards">
            <figure className="v2-process__standmedia">
              <img
                src="/images/uborka-ofisa-process.webp"
                srcSet={responsiveSrcSet('/images/uborka-ofisa-process.webp')}
                sizes="(max-width: 860px) 100vw, 460px"
                alt="Клинер Спектр Клининг протирает рабочие столы в офисе, коллега моет стеклянные перегородки"
                width={1344}
                height={756}
                loading="lazy"
              />
            </figure>
            <div className="v2-process__standbody">
              <p className="v2-eyebrow v2-process__standlabel">
                {process.standards.title}
              </p>
              <ul className="v2-process__standlist">
                {process.standards.lines.map((line) => (
                  <li key={line}>
                    <Check size={15} strokeWidth={2.6} />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
