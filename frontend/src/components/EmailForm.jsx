import { useState } from 'react'
import './EmailForm.css'

const DEFAULT_PROFILE = {
  sender_last_name: 'Иванов',
  sender_first_name: 'Олег',
  sender_middle_name: 'Иванович',
  sender_position: 'заместитель директора'
}

function EmailForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    source_subject: '',
    source_body: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    const subject = formData.source_subject.trim()
    const body = formData.source_body.trim()

    if (!subject || !body) {
      alert('Заполните тему и текст входящего письма')
      return
    }

    onSubmit({
      sender_first_name: DEFAULT_PROFILE.sender_first_name,
      sender_last_name: DEFAULT_PROFILE.sender_last_name,
      sender_position: DEFAULT_PROFILE.sender_position,
      source_subject: subject,
      source_body: body,
      company_context: 'ПАО Банк',
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="email-form">
      <div className="column-header">Входящее письмо</div>
      <div className="form-group">
        <label htmlFor="source_subject">Тема письма *</label>
        <input
          type="text"
          id="source_subject"
          name="source_subject"
          value={formData.source_subject}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="source_body">Текст письма *</label>
        <textarea
          id="source_body"
          name="source_body"
          value={formData.source_body}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="btn-analyze">
        🤖 Анализировать и сгенерировать ответ
      </button>
    </form>
  )
}

export default EmailForm

