import './UserProfile.css'

function UserProfile({ isOpen, onClose }) {
  if (!isOpen) return null

  const profile = {
    fullName: 'Иванов Олег Иванович',
    lastName: 'Иванов',
    firstName: 'Олег',
    middleName: 'Иванович',
    position: 'заместитель директора'
  }

  return (
    <>
      <div className="profile-overlay" onClick={onClose}></div>
      <div className="profile-modal">
        <div className="profile-header">
          <h3>Профиль пользователя</h3>
          <button className="profile-close-btn" onClick={onClose} aria-label="Закрыть">
            ×
          </button>
        </div>
        <div className="profile-content">
          <div className="profile-info">
            <div className="profile-field">
              <div className="profile-label">ФИО</div>
              <div className="profile-value">{profile.fullName}</div>
            </div>
            <div className="profile-field">
              <div className="profile-label">Должность</div>
              <div className="profile-value">{profile.position}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default UserProfile

