'use client'

import { useState } from 'react'
import { Calculator, ArrowRight } from 'lucide-react'
import { calculatorConfig, contacts } from '@/content/site'

export default function CostCalculator() {
  const [serviceType, setServiceType] = useState(calculatorConfig.serviceTypes[0].id)
  const [objectType, setObjectType] = useState(calculatorConfig.objectTypes[0].id)
  const [area, setArea] = useState('')
  const [showResult, setShowResult] = useState(false)

  const selectedService = calculatorConfig.serviceTypes.find(s => s.id === serviceType)!
  const selectedObject = calculatorConfig.objectTypes.find(o => o.id === objectType)!

  const areaNum = parseFloat(area) || 0
  const minOrder = 200
  const rawCost = Math.ceil(areaNum * selectedService.basePrice * selectedObject.coefficient)
  const totalCost = Math.max(rawCost, areaNum > 0 ? minOrder : 0)
  const isContract = serviceType === 'contract'

  const handleCalculate = () => {
    if (areaNum > 0) {
      setShowResult(true)
    }
  }

  const handleRequest = () => {
    const subject = encodeURIComponent('Запрос КП - SPEKTR Cleaning')
    const body = encodeURIComponent(
      `Добрый день!\n\nПрошу рассчитать стоимость клининговых услуг:\n\nТип услуги: ${selectedService.label}\nТип объекта: ${selectedObject.label}\nПлощадь: ${areaNum} м²\nОриентировочная стоимость: от ${totalCost} BYN${isContract ? '/мес' : ''}\n\nКонтактные данные:\nИмя: \nТелефон: \n\nС уважением,`
    )
    window.location.href = `mailto:${contacts.email}?subject=${subject}&body=${body}`
  }

  const handleAreaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    // Разрешаем только цифры
    if (value === '' || /^\d+$/.test(value)) {
      setArea(value)
      setShowResult(false)
    }
  }

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200/60 p-8 shadow-lg shadow-indigo-500/5">
      <div className="flex items-center mb-6">
        <div className="icon-box mr-4">
          <Calculator className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Примерный расчет цены</h2>
          <p className="text-sm text-slate-500">Узнайте стоимость за пару кликов</p>
        </div>
      </div>

      <div className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Тип услуги</label>
          <select
            value={serviceType}
            onChange={(e) => { setServiceType(e.target.value); setShowResult(false) }}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          >
            {calculatorConfig.serviceTypes.map(s => (
              <option key={s.id} value={s.id}>{s.label} — от {s.basePrice.toFixed(2)} BYN/{s.unit}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Тип объекта</label>
          <select
            value={objectType}
            onChange={(e) => { setObjectType(e.target.value); setShowResult(false) }}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          >
            {calculatorConfig.objectTypes.map(o => (
              <option key={o.id} value={o.id}>{o.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Площадь ({selectedService.id === 'furniture' ? 'кол-во единиц' : 'м²'})
          </label>
          <input
            type="text"
            inputMode="numeric"
            value={area}
            onChange={handleAreaChange}
            placeholder={selectedService.id === 'furniture' ? 'Например: 10' : 'Например: 500'}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition"
          />
        </div>

        <button
          onClick={handleCalculate}
          disabled={areaNum <= 0}
          className="btn btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Рассчитать стоимость
        </button>
      </div>

      {showResult && areaNum > 0 && (
        <div className="mt-6 p-5 rounded-xl bg-gradient-to-r from-indigo-50 to-cyan-50 border border-indigo-100">
          <p className="text-sm text-slate-600 mb-1">Ориентировочная стоимость:</p>
          <p className="text-3xl font-bold gradient-text">
            от {totalCost.toLocaleString('ru-RU')} BYN{isContract ? '/мес' : ''}
          </p>
          {rawCost < minOrder && rawCost > 0 && (
            <p className="text-xs text-slate-500 mt-1">Минимальная стоимость выезда — {minOrder} BYN</p>
          )}
          <p className="text-xs text-slate-500 mt-2">
            Точная стоимость фиксируется после бесплатного выезда нашего менеджера.
          </p>

          <button
            onClick={handleRequest}
            className="btn btn-primary w-full mt-4 flex items-center justify-center"
          >
            Узнать точную стоимость <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  )
}
