import './DepartmentSelector.css'

const DEPARTMENTS = [
  "Отдел кредитования",
  "Отдел депозитов и вкладов",
  "Отдел карточных продуктов",
  "Отдел корпоративного обслуживания",
  "Отдел розничного обслуживания",
  "Отдел инвестиционных продуктов",
  "Отдел ипотечного кредитования",
  "Отдел валютных операций",
  "Отдел безопасности",
  "Отдел по работе с проблемной задолженностью",
  "Отдел партнерств и развития бизнеса",
  "Отдел IT и цифровых решений",
  "Отдел претензий и жалоб",
  "Отдел юридических вопросов",
  "Отдел риск-менеджмента",
  "Отдел комплаенса",
  "Отдел казначейства",
  "Отдел операционного обслуживания",
]

function DepartmentSelector({ isOpen, onClose, onSelect }) {
  if (!isOpen) return null

  const handleSelect = (department) => {
    onSelect(department)
  }

  return (
    <>
      <div className="department-overlay" onClick={onClose}></div>
      <div className="department-modal">
        <div className="department-header">
          <h3>Выберите отдел</h3>
          <button className="department-close-btn" onClick={onClose} aria-label="Закрыть">
            ×
          </button>
        </div>
        <div className="department-content">
          <div className="department-list">
            {DEPARTMENTS.map((department) => (
              <button
                key={department}
                className="department-item"
                onClick={() => handleSelect(department)}
              >
                {department}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default DepartmentSelector

