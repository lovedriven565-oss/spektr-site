
'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Calculator, ArrowRight, ChevronDown, Info } from 'lucide-react'
import { Location, locations } from '@/content/locations'
import {
  calculatePrice,
  getAllServiceOptions,
  getAllComplexityOptions,
  getAllUrgencyOptions,
  getAllRecurringOptions,
} from '@/lib/pricing'

interface CostCalculatorProps {
  location?: Location
  defaultServiceId?: string
  defaultObjectTypeId?: string
}

const defaultLocation = locations.find(l => l.slug === 'minsk')!

export default function CostCalculator({ location: locProp, defaultServiceId, defaultObjectTypeId }: CostCalculatorProps) {
  const location = locProp || defaultLocation
  const [serviceId, setServiceId] = useState(defaultServiceId || 'general')
  const [objectTypeId, setObjectTypeId] = useState(defaultObjectTypeId || 'office')
  const [area, setArea] = useState(location.avgAreaSqm?.toString() || '')
  const [urgencyId, setUrgencyId] = useState('standard')
  const [periodicityId, setPeriodicityId] = useState('once')
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [showResult, setShowResult] = useState(false)

  const areaNum = parseFloat(area) || 0

  const breakdown = useMemo(() => {
    if (areaNum <= 0) return null
    try {
      return calculatePrice({
        area: areaNum,
        serviceId,
        objectTypeId,
        locationId: location.slug,
        urgencyId,
        periodicityId,
      })
    } catch {
      return null
    }
  }, [areaNum, serviceId, objectTypeId, urgencyId, periodicityId, location.slug])

  const handleCalculate = () => {
    if (areaNum > 0) setShowResult(true)
  }

  const handleAreaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value === '' || /^\d*$/.test(value)) {
      setArea(value)
      setShowResult(false)
    }
  }

  const services = getAllServiceOptions()
  const complexities = getAllComplexityOptions()
  const urgencies = getAllUrgencyOptions()
  const periodics = getAllRecurringOptions()

  const selectedService = services.find(s => s.id === serviceId)!

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-6 md:p-8 shadow-lg shadow-indigo-500/5">
      <div className="flex items-center mb-6">
        <div className="icon-box mr-4">
          <Calculator className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Расчёт стоимости в {location.name_prepositional}</h2>
          <p className="text-sm text-slate-500">Математическая модель ценообразования SPEKTR</p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="calc-service" className="block text-sm font-medium text-slate-700 mb-1.5">Тип услуги</label>
            <select
              id="calc-service"
              value={serviceId}
              onChange={(e) => { setServiceId(e.target.value); setShowResult(false) }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
            >
              {services.map(s => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="calc-object" className="block text-sm font-medium text-slate-700 mb-1.5">Тип объекта</label>
            <select
              id="calc-object"
              value={objectTypeId}
              onChange={(e) => { setObjectTypeId(e.target.value); setShowResult(false) }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
            >
              {complexities.map(c => (
                <option key={c.id} value={c.id}>{c.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="calc-area" className="block text-sm font-medium text-slate-700 mb-1.5">
            Площадь (м²)
          </label>
          <input
            id="calc-area"
            type="text"
            inputMode="numeric"
            aria-label="Площадь в квадратных метрах"
            value={area}
            onChange={handleAreaChange}
            placeholder={`Например: ${location.avgAreaSqm || 500}`}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowAdvanced(v => !v)}
          className="flex items-center gap-2 text-sm text-indigo-600 font-medium hover:text-indigo-800 transition"
        >
          <ChevronDown className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} />
          Дополнительные параметры
        </button>

        {showAdvanced && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-4 rounded-xl bg-slate-50 border border-slate-100">
            <div>
              <label htmlFor="calc-urgency" className="block text-sm font-medium text-slate-700 mb-1.5">
                Срочность
              </label>
              <select
                id="calc-urgency"
                value={urgencyId}
                onChange={(e) => { setUrgencyId(e.target.value); setShowResult(false) }}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
              >
                {urgencies.map(u => (
                  <option key={u.id} value={u.id}>{u.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="calc-periodicity" className="block text-sm font-medium text-slate-700 mb-1.5">
                Периодичность
              </label>
              <select
                id="calc-periodicity"
                value={periodicityId}
                onChange={(e) => { setPeriodicityId(e.target.value); setShowResult(false) }}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
              >
                {periodics.map(p => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </div>
          </div>
        )}

        <button
          onClick={handleCalculate}
          disabled={areaNum <= 0}
          className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Рассчитать стоимость
        </button>
      </div>

      {showResult && breakdown && (
        <div className="mt-6 p-5 rounded-xl bg-gradient-to-r from-indigo-50 to-cyan-50 border border-indigo-100">
          <p className="text-sm text-slate-600 mb-1">Ориентировочная стоимость:</p>
          <p className="text-3xl font-bold gradient-text">
            от {breakdown.total.toLocaleString('ru-RU')} BYN{breakdown.isContract ? '/мес' : ''}
          </p>

          <div className="mt-4 space-y-2">
            {breakdown.explanation.map((line, i) => (
              <div key={i} className="flex items-start gap-2 text-sm text-slate-600">
                <Info className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                <span>{line}</span>
              </div>
            ))}
          </div>

          {breakdown.total === breakdown.minOrder && breakdown.subtotal < breakdown.minOrder && (
            <p className="text-xs text-slate-500 mt-3">
              Применён минимальный заказ — {breakdown.minOrder} BYN
            </p>
          )}

          <p className="text-xs text-slate-500 mt-3">
            Точная стоимость фиксируется после бесплатного выезда нашего менеджера.
          </p>

          <Link
            href={`/quote?service=${encodeURIComponent(selectedService.label)}&area=${areaNum}&type=${encodeURIComponent(breakdown.complexityLabel)}&price=${breakdown.total}&location=${location.name}`}
            className="btn btn-primary w-full mt-4 flex items-center justify-center"
          >
            Узнать точную стоимость <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  )
}
