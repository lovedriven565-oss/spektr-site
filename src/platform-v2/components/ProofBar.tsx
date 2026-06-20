import '../styles/ProofBar.css'
import Image from 'next/image'
import { proofClients } from '../data/home'

export default function ProofBar() {
  return (
    <section className="v2-proof v2-section">
      <div className="v2-container">
        <p className="v2-eyebrow v2-proof__eyebrow">
          Нам доверяют чистоту своих объектов
        </p>
        <div className="v2-proof__row">
          {proofClients.map((c) => (
            <div key={c.name} className="v2-proof__logo" title={c.name}>
              <Image
                src={c.logo}
                alt={c.name}
                width={132}
                height={40}
                className="v2-proof__img"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
