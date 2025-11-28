import React, { useState, useEffect } from 'react'
import DepartmentSelector from './DepartmentSelector'
import './Result.css'

function Result({ result, onRedirect, onRegenerateWithCurrentParams, isLoading }) {
  const [subject, setSubject] = useState(result?.subject || '')
  const [body, setBody] = useState(result?.body || '')
  const [showDepartmentSelector, setShowDepartmentSelector] = useState(false)

  // Обновляем состояние при изменении result
  useEffect(() => {
    if (result) {
      setSubject(result.subject || '')
      setBody(result.body || '')
    }
  }, [result])

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
    alert('Скопировано в буфер обмена!')
  }

  const handleCopyAll = () => {
    const fullText = `Тема: ${subject}\n\n${body}`
    navigator.clipboard.writeText(fullText)
    alert('Письмо скопировано в буфер обмена!')
  }

  const handleSendEmail = () => {
    const subjectEncoded = encodeURIComponent(subject)
    const bodyEncoded = encodeURIComponent(body)
    window.location.href = `mailto:?subject=${subjectEncoded}&body=${bodyEncoded}`
  }

  const handleRedirect = (department) => {
    setShowDepartmentSelector(false)
    alert(`✓ Письмо успешно перенаправлено в ${department}`)
    if (onRedirect) {
      onRedirect()
    }
  }

  if (!result) {
    return null
  }

  return (
    <div className="result-container">
      <div className="result-header">
        <h3>Результат</h3>
        <div className="result-actions">
          <button className="btn-icon" onClick={handleCopyAll}>
            Копировать всё
          </button>
          <button className="btn-icon" onClick={handleSendEmail}>
            Отправить ответ
          </button>
          <button className="btn-icon" onClick={() => setShowDepartmentSelector(true)}>
            Перенаправить в другой отдел
          </button>
        </div>
      </div>

      <div className="form-group">
        <label>Тема письма</label>
        <div
          className="result-field"
          contentEditable
          suppressContentEditableWarning
          onBlur={(e) => setSubject(e.target.textContent)}
        >
          {subject}
        </div>
        <button className="btn-icon" onClick={() => handleCopy(subject)}>
          Копировать тему
        </button>
      </div>

      <div className="form-group">
        <label>Текст письма</label>
        <div
          className="result-field"
          contentEditable
          suppressContentEditableWarning
          style={{ minHeight: '300px' }}
          onBlur={(e) => setBody(e.target.textContent)}
        >
          {body}
        </div>
        <div className="result-buttons-wrapper">
          <button className="btn-icon" onClick={() => handleCopy(body)}>
            Копировать текст
          </button>
          {onRegenerateWithCurrentParams && (
            <button 
              className="btn-icon btn-regenerate-inline" 
              onClick={onRegenerateWithCurrentParams}
              disabled={isLoading}
            >
              {isLoading ? '⏳ Генерируем...' : '🔄 Сгенерировать с новыми параметрами'}
            </button>
          )}
        </div>
      </div>
      <DepartmentSelector
        isOpen={showDepartmentSelector}
        onClose={() => setShowDepartmentSelector(false)}
        onSelect={handleRedirect}
      />
    </div>
  )
}

export default Result

