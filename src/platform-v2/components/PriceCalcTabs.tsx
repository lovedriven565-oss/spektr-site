'use client'

import '../styles/PriceCalculator.css'
import { useState } from 'react'
import PriceCalculator from './PriceCalculator'
import B2BPriceCalculator from './B2BPriceCalculator'

export default function PriceCalcTabs() {
  const [tab, setTab] = useState<'b2c' | 'b2b'>('b2c')

  return (
    <div className="v2-price-tabs">
      <div className="v2-price-tabs__nav">
        <button
          type="button"
          className="v2-price-tabs__btn"
          data-active={tab === 'b2c'}
          onClick={() => setTab('b2c')}
        >
          Для дома
        </button>
        <button
          type="button"
          className="v2-price-tabs__btn"
          data-active={tab === 'b2b'}
          onClick={() => setTab('b2b')}
        >
          Для бизнеса
        </button>
      </div>
      {tab === 'b2c' ? <PriceCalculator /> : <B2BPriceCalculator />}
    </div>
  )
}
