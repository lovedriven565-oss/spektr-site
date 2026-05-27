'use client'

import { useState, useMemo, useCallback } from 'react'
import { Location, locations } from '@/content/locations'
import {
  calculatePrice,
  getAllServiceOptions,
  getAllComplexityOptions,
  getAllUrgencyOptions,
  getAllRecurringOptions,
} from '@/lib/pricing'

interface UsePriceCalculatorProps {
  location?: Location
  defaultServiceId?: string
  defaultObjectTypeId?: string
}

const defaultLocation = locations.find(l => l.slug === 'minsk')!

export function usePriceCalculator({ 
  location: locProp, 
  defaultServiceId, 
  defaultObjectTypeId 
}: UsePriceCalculatorProps = {}) {
  const location = locProp || defaultLocation

  const [serviceId, setServiceId] = useState(defaultServiceId || 'general')
  const [objectTypeId, setObjectTypeId] = useState(defaultObjectTypeId || 'office')
  const [area, setArea] = useState(location.avgAreaSqm?.toString() || '')
  const [urgencyId, setUrgencyId] = useState('standard')
  const [periodicityId, setPeriodicityId] = useState('once')
  const [showAdvanced, setShowAdvanced] = useState(false)
  
  const [isCalculated, setIsCalculated] = useState(false)

  const areaNum = useMemo(() => parseFloat(area) || 0, [area])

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

  const handleServiceChange = useCallback((id: string) => {
    setServiceId(id)
    setIsCalculated(false)
  }, [])

  const handleObjectTypeChange = useCallback((id: string) => {
    setObjectTypeId(id)
    setIsCalculated(false)
  }, [])

  const handleAreaChange = useCallback((value: string) => {
    if (value === '' || /^\d*$/.test(value)) {
      setArea(value)
      setIsCalculated(false)
    }
  }, [])
  
  const handleUrgencyChange = useCallback((id: string) => {
    setUrgencyId(id)
    setIsCalculated(false)
  }, [])

  const handlePeriodicityChange = useCallback((id: string) => {
    setPeriodicityId(id)
    setIsCalculated(false)
  }, [])

  const handleCalculate = useCallback(() => {
    if (areaNum > 0) {
      setIsCalculated(true)
    }
  }, [areaNum])

  // Data for selectors
  const services = useMemo(() => getAllServiceOptions(), [])
  const complexities = useMemo(() => getAllComplexityOptions(), [])
  const urgencies = useMemo(() => getAllUrgencyOptions(), [])
  const periodics = useMemo(() => getAllRecurringOptions(), [])
  const selectedService = useMemo(() => services.find(s => s.id === serviceId)!, [services, serviceId])

  return {
    // State
    location,
    serviceId,
    objectTypeId,
    area,
    areaNum,
    urgencyId,
    periodicityId,
    showAdvanced,
    isCalculated,
    breakdown,
    selectedService,

    // State Setters
    setShowAdvanced,

    // Handlers
    handleServiceChange,
    handleObjectTypeChange,
    handleAreaChange,
    handleUrgencyChange,
    handlePeriodicityChange,
    handleCalculate,
    
    // Data for UI
    services,
    complexities,
    urgencies,
    periodics
  }
}
