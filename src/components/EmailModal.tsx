'use client'

import { useState, useEffect } from 'react'

interface EmailModalProps {
  isOpen: boolean
  onClose: () => void
  emailBody: string
  emailAddress: string
  emailSubject: string
}

export default function EmailModal({ isOpen, onClose, emailBody, emailAddress, emailSubject }: EmailModalProps) {
  const [copied, setCopied] = useState(false)

  // Reset copied state when modal is reopened
  useEffect(() => {
    if (isOpen) {
      setCopied(false)
    }
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(emailBody)
    setCopied(true)
  }

  const openMailClient = () => {
    const mailUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`
    window.open(mailUrl, '_blank')
    onClose() // Close modal after trying to open mail client
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[200] p-4" onClick={onClose}>
      <div className="bg-navy-900 rounded-2xl p-6 max-w-lg w-full shadow-2xl border border-white/10" onClick={e => e.stopPropagation()}>
        <h3 className="text-lg font-bold text-white mb-1">Отправить заявку на email</h3>
        <p className="text-sm text-slate-400 mb-4">{emailAddress}</p>
        <div className="bg-white/5 rounded-xl p-4 mb-4 max-h-60 overflow-y-auto border border-white/10">
          <p className="text-sm text-slate-300 whitespace-pre-wrap font-mono leading-relaxed">{emailBody}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <button onClick={copyToClipboard} className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-500 text-white py-3 px-4 rounded-xl font-medium hover:bg-emerald-600 transition-colors">
            {copied ? 'Скопировано!' : 'Скопировать текст'}
          </button>
          <button onClick={openMailClient} className="flex-1 inline-flex items-center justify-center gap-2 bg-white/5 text-slate-300 border border-white/10 py-3 px-4 rounded-xl font-medium hover:bg-white/10 transition-colors">
            Открыть почту
          </button>
          <button onClick={onClose} className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-white/5 text-slate-400 py-3 px-4 rounded-xl font-medium hover:bg-white/10 transition-colors">
            Закрыть
          </button>
        </div>
      </div>
    </div>
  )
}
