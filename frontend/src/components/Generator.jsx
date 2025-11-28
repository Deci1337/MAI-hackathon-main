import { useState, useRef, useEffect } from 'react'
import EmailForm from './EmailForm'
import EmailList from './EmailList'
import AddEmailForm from './AddEmailForm'
import ParametersForm from './ParametersForm'
import Result from './Result'
import Loading from './Loading'
import OperatorSidebar from './OperatorSidebar'
import UserProfile from './UserProfile'
import NotificationPanel from './NotificationPanel'
import { analyzeEmail, analyzeEmailDetailed, generateEmail } from '../services/api'
import { emailTemplates } from '../utils/emailTemplates'
import './Generator.css'

const DEFAULT_PROFILE = {
  sender_last_name: 'Иванов',
  sender_first_name: 'Олег',
  sender_middle_name: 'Иванович',
  sender_position: 'заместитель директора'
}

function Generator({ onBack, apiStatus }) {
  const [currentRequestData, setCurrentRequestData] = useState(null)
  const [parameters, setParameters] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loadingText, setLoadingText] = useState('Анализируем письмо...')
  const [showResult, setShowResult] = useState(false)
  const [detailedAnalysis, setDetailedAnalysis] = useState(null)
  const [showProfile, setShowProfile] = useState(false)
  const [showAddEmail, setShowAddEmail] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState([])
  const [generatedResponses, setGeneratedResponses] = useState(new Map()) // Храним сгенерированные ответы
  const notificationIntervalRef = useRef(null)
  const generatingEmailsRef = useRef(new Set())
  const [emails, setEmails] = useState([
    {
      subject: 'Партнёрское предложение',
      body: `Уважаемый Иванов Иван Иванович, 

Просим рассмотреть возможность стратегического партнёрства Банка и ООО, в рамках реализации специального выпуска журнала «Финансовый Дом» №12/2026, посвящённого «Финансовой грамотности для малого и среднего бизнеса».

Журнал «Финансовый Дом» — авторитетное издание с аудиторией более 120 000 читателей — руководителей МСБ, владельцев бизнеса, финансовых директоров и предпринимателей, входящих в клиентскую базу крупных банков. Издание входит в топ-5 финансовых журналов России по уровню доверия и цитируемости (по данным Ассоциации деловой прессы, 2025).

Мы предлагаем:

Разместить эксклюзивную авторскую статью от банка на тему: «Как банк помогает МСБ выйти на международные рынки: инструменты финансирования и поддержки» — с участием экспертов вашего банка;

Организовать интервью с руководителем отдела корпоративного банковского обслуживания (в формате «Ключевой взгляд»);

Включить логотип и ссылку на сайт банка в титульной части выпуска и на сайте журнала;

Провести онлайн-вебинар с участием ваших специалистов — как часть продвижения номера (10 000+ ожидаемых участников);

Создать специальный QR-код, ведущий на страницу банка с условиями поддержки МСБ.

В рамках партнёрства мы также готовы предложить:

Возможность включения в материал информации о ваших продуктах (например, «Кредитный калькулятор МСБ» или «Программа льготного финансирования»), без рекламного характера — только в информационно-аналитическом ключе;

Размещение брендированного чек-листа «5 шагов к устойчивому финансовому росту» — как бесплатный бонус для читателей.

Планируем выпуск номера — март 2026 года.

Прошу рассмотреть возможность участия банка в проекте и направить ответ с указанием интереса.`,
      contact: null
    },
    {
      subject: 'Запрос на согласование',
      body: `Дочерняя организация "Рога и копыта" планирует проведение офлайн-мероприятия для корпоративных клиентов Банка 28 ноября 2025 года в Москве, площадка — конференц-зал бизнес-центра «Горизонт». Цель мероприятия — повышение лояльности и демонстрация интегрированных решений группы компаний. В программе: выступления экспертов, кейсы клиентов, нетворкинг. Направляем на согласование:

Финальная программа мероприятия (в приложении)

Список приглашённых (все — действующие клиенты Банка)

Тезисы докладов (с упоминанием бренда Банка)

Проект коммуникационного письма для рассылки клиентам

Прошу согласовать организацию и проведение мероприятия, а также использование корпоративного бренда Банка в материалах до 23 ноября 2025 года.`,
      contact: null
    },
    {
      subject: 'Запрос на согласование',
      body: `Настоящим обращаемся к Банку с просьбой оказать благотворительную поддержку в реализации социального проекта «Дети — наше будущее», инициированного Фондом поддержки детей-сирот и детей, оставшихся без попечения родителей «Светлый путь».

Проект направлен на обеспечение детей из детских домов в регионах присутствия Банка (Москва, Санкт-Петербург, Екатеринбург, Казань) современными учебными материалами, техникой (планшеты, ноутбуки), а также организацией психологических и творческих программ.

В 2024 году проект охватил 1 200 детей, в 2025 году планируется расширение до 2 000 детей.

Мы просим рассмотреть возможность:

Выделения финансовой помощи в размере до 2 500 000 рублей на закупку оборудования и материалов;

Организации волонтёрских дней сотрудников Банка в детских домах;

Размещения информации о проекте на сайте и в соцсетях Банка (по согласованию).

Прилагаем:

Устав Фонда и свидетельство о регистрации (№123456 от 10.02.2020);

Отчёт о результатах 2024 года;

Бюджет проекта на 2025 год.

Прошу рассмотреть возможность поддержки и направить ответ в течение 15 рабочих дней до 15.12.2025 включительно.`,
      contact: null
    }
  ])
  const loadingRef = useRef(null)
  const parametersFormRef = useRef(null)

  const handleAnalyzeAndGenerate = async (formData) => {
    setLoading(true)
    setLoadingText('AI анализирует входящее письмо...')
    setShowResult(false)
    
    setTimeout(() => {
      loadingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)

    try {
      // ШАГ 1: Расширенный анализ
      const analysis = await analyzeEmailDetailed(
        formData.source_subject,
        formData.source_body,
        formData.company_context
      )

      setDetailedAnalysis(analysis)
      setParameters(analysis.parameters)
      setCurrentRequestData(formData)

      // ШАГ 2: Генерация
      setLoadingText('Генерируем ответное письмо...')
      const emailResult = await generateEmail({
        ...formData,
        parameters: analysis.parameters,
      })

      setResult(emailResult)
      setShowResult(true)
    } catch (error) {
      alert('❌ Ошибка: ' + error.message)
      setResult({
        subject: 'Ошибка',
        body: error.message,
      })
      setShowResult(true)
    } finally {
      setLoading(false)
    }
  }

  const handleRegenerate = async (newParameters) => {
    if (!currentRequestData) return

    setLoading(true)
    setLoadingText('Генерируем ответное письмо...')
    
    setTimeout(() => {
      loadingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 100)

    try {
      const emailResult = await generateEmail({
        ...currentRequestData,
        parameters: newParameters,
      })

      setResult(emailResult)
      setParameters(newParameters)
    } catch (error) {
      alert('❌ Ошибка: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setCurrentRequestData(null)
    setParameters(null)
    setResult(null)
    setShowResult(false)
    setDetailedAnalysis(null)
  }

  // Функция для перехода к готовому ответу из уведомления
  const handleNavigateToGeneratedResponse = (emailId) => {
    const generatedData = generatedResponses.get(emailId)
    if (!generatedData) {
      alert('Ответ еще не сгенерирован')
      return
    }

    // Показываем подтверждение перед переходом
    const confirmNavigation = window.confirm('Вы действительно хотите перейти к другому письму?')
    if (!confirmNavigation) {
      return
    }

    // Закрываем панель уведомлений
    setShowNotifications(false)

    // Устанавливаем данные для отображения
    setCurrentRequestData({
      sender_first_name: DEFAULT_PROFILE.sender_first_name,
      sender_last_name: DEFAULT_PROFILE.sender_last_name,
      sender_position: DEFAULT_PROFILE.sender_position,
      source_subject: generatedData.email.subject,
      source_body: generatedData.email.body,
      company_context: 'ПАО Банк',
    })
    setDetailedAnalysis(generatedData.analysis)
    setParameters(generatedData.parameters)
    setResult(generatedData.result)
    setShowResult(true)
    
    // Прокручиваем к результату
    setTimeout(() => {
      loadingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 100)
  }

  const handleEmailSelect = (email) => {
    handleAnalyzeAndGenerate({
      sender_first_name: DEFAULT_PROFILE.sender_first_name,
      sender_last_name: DEFAULT_PROFILE.sender_last_name,
      sender_position: DEFAULT_PROFILE.sender_position,
      source_subject: email.subject,
      source_body: email.body,
      company_context: 'ПАО Банк',
    })
  }

  const handleGenerateFromEmail = (email) => {
    handleEmailSelect(email)
  }

  const handleAddEmail = (email) => {
    setEmails([email, ...emails])
  }

  // Запуск интервала для генерации новых писем
  useEffect(() => {
    if (!showResult) return // Генерируем только когда показан результат

    // Функция для обновления/добавления уведомления по ID письма
    const updateNotification = (emailId, type, title, message, details = null, generatedData = null) => {
      setNotifications((prev) => {
        const existingIndex = prev.findIndex(n => n.emailId === emailId)
        const notification = {
          emailId,
          type,
          title,
          message,
          details,
          timestamp: Date.now(),
        }
        
        if (existingIndex >= 0) {
          // Обновляем существующее уведомление
          const updated = [...prev]
          updated[existingIndex] = notification
          return updated
        } else {
          // Создаем новое уведомление
          return [notification, ...prev]
        }
      })
      
      // Сохраняем сгенерированные данные, если есть
      if (generatedData) {
        setGeneratedResponses((prev) => {
          const newMap = new Map(prev)
          newMap.set(emailId, generatedData)
          return newMap
        })
      }
      
      // Показываем визуальное уведомление в браузере
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
          body: message,
          icon: '/favicon.ico',
        })
      }
    }

    // Функция для генерации случайного письма
    const generateRandomEmail = () => {
      const templates = emailTemplates
      const randomTemplate = templates[Math.floor(Math.random() * templates.length)]
      
      return {
        subject: randomTemplate.subject,
        body: randomTemplate.body,
        contact: null,
      }
    }

    // Функция для автоматической генерации ответа на письмо
    const autoGenerateResponse = async (email, emailId) => {
      // Проверяем, не генерируем ли мы уже ответ на это письмо
      if (generatingEmailsRef.current.has(emailId)) {
        return
      }
      
      generatingEmailsRef.current.add(emailId)
      
      try {
        // Обновляем уведомление - стадия 2: начата генерация
        updateNotification(
          emailId,
          'generation_started',
          'Начата генерация ответа',
          `Генерируется ответ на письмо: "${email.subject}"`,
          {
            subject: email.subject,
            preview: email.body.substring(0, 100) + '...',
          }
        )

        // Анализ письма
        const analysis = await analyzeEmailDetailed(
          email.subject,
          email.body,
          'ПАО Банк'
        )

        // Генерация ответа
        const emailResult = await generateEmail({
          sender_first_name: DEFAULT_PROFILE.sender_first_name,
          sender_last_name: DEFAULT_PROFILE.sender_last_name,
          sender_position: DEFAULT_PROFILE.sender_position,
          source_subject: email.subject,
          source_body: email.body,
          company_context: 'ПАО Банк',
          parameters: analysis.parameters,
        })

        // Обновляем уведомление - стадия 3: ответ сгенерирован
        // Обновляем уведомление - стадия 3: ответ сгенерирован
        updateNotification(
          emailId,
          'generation_completed',
          'Ответ сгенерирован',
          `Ответ на письмо "${email.subject}" успешно создан`,
          {
            subject: email.subject,
            preview: emailResult.body.substring(0, 100) + '...',
          },
          {
            email,
            analysis,
            result: emailResult,
            parameters: analysis.parameters,
          }
        )
      } catch (error) {
        console.error('Ошибка при автоматической генерации ответа:', error)
        // При ошибке не сохраняем данные, чтобы кнопка "Перейти к ответу" не появлялась
        updateNotification(
          emailId,
          'generation_completed',
          'Ошибка генерации',
          `Не удалось сгенерировать ответ на письмо "${email.subject}"`,
          {
            subject: email.subject,
          },
          null // Не сохраняем данные при ошибке
        )
      } finally {
        generatingEmailsRef.current.delete(emailId)
      }
    }

    // Запрашиваем разрешение на уведомления
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission()
    }

    // Функция для создания нового письма и автоматической генерации ответа
    const createNewEmailWithAutoResponse = () => {
      const newEmail = generateRandomEmail()
      const emailId = `${newEmail.subject}-${Date.now()}`
      
      // Добавляем письмо в список с ID
      const emailWithId = { ...newEmail, id: emailId }
      setEmails((prev) => [emailWithId, ...prev])
      
      // Создаем уведомление - стадия 1: новое письмо
      updateNotification(
        emailId,
        'new_email',
        'Новое письмо',
        `Получено новое письмо: "${newEmail.subject}"`,
        {
          subject: newEmail.subject,
          preview: newEmail.body.substring(0, 100) + '...',
        }
      )

      // Автоматически начинаем генерацию ответа
      setTimeout(() => {
        autoGenerateResponse(newEmail, emailId)
      }, 2000) // Задержка 2 секунды перед началом генерации
    }

    // Устанавливаем интервал (10-20 секунд)
    const interval = Math.random() * 10000 + 10000 // 10-20 секунд
    notificationIntervalRef.current = setInterval(createNewEmailWithAutoResponse, interval)

    return () => {
      if (notificationIntervalRef.current) {
        clearInterval(notificationIntervalRef.current)
      }
    }
  }, [showResult])

  // Очистка при размонтировании
  useEffect(() => {
    return () => {
      if (notificationIntervalRef.current) {
        clearInterval(notificationIntervalRef.current)
      }
    }
  }, [])

  return (
    <div className="generator-page">
      <div className="generator-header">
        <div className="generator-header-wrapper">
          <div className="generator-header-container">
            <div className="generator-header-content">
              <button className="btn-back" onClick={onBack}>
                ← Назад
              </button>
              <h1>Генератор писем</h1>
              <div style={{ display: 'flex', gap: '12px', marginLeft: 'auto' }}>
                <button 
                  className="btn-add-email" 
                  onClick={() => setShowAddEmail(true)}
                  aria-label="Добавить письмо"
                  title="Добавить письмо"
                >
                  +
                </button>
                <button 
                  className="btn-notifications" 
                  onClick={() => setShowNotifications(true)}
                  aria-label="Уведомления"
                  title="Уведомления"
                >
                  🔔
                  {notifications.length > 0 && (
                    <span className="notification-badge">{notifications.length}</span>
                  )}
                </button>
                <button 
                  className="btn-profile" 
                  onClick={() => setShowProfile(true)}
                  aria-label="Профиль пользователя"
                  title="Профиль пользователя"
                >
                  👤
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="generator-main">
        <p className="api-status-small">{apiStatus}</p>
        {!showResult && (
          <>
            <EmailList 
              emails={emails}
              onSelectEmail={handleEmailSelect}
              onGenerateFromEmail={handleGenerateFromEmail}
            />
          </>
        )}

        {showResult && parameters && result && (
          <>
            <div className="operator-section">
              <OperatorSidebar 
                emailData={currentRequestData}
                parameters={parameters}
                detailedAnalysis={detailedAnalysis}
                isVisible={true}
              />
            </div>

            <div className="result-layout">
              <div className="result-wrapper">
                <Result 
                  result={result} 
                  onRedirect={handleClear}
                  onRegenerateWithCurrentParams={() => {
                    if (parametersFormRef.current) {
                      parametersFormRef.current.handleRegenerate()
                    }
                  }}
                  isLoading={loading}
                />
              </div>

              <div className="parameters-sidebar">
                <ParametersForm
                  ref={parametersFormRef}
                  initialParameters={parameters}
                  onRegenerate={handleRegenerate}
                  onClear={handleClear}
                  hasSenderName={!!(currentRequestData?.sender_first_name && currentRequestData?.sender_last_name)}
                  isLoading={loading}
                />
              </div>
            </div>
          </>
        )}

        <div ref={loadingRef}>
          <Loading active={loading} text={loadingText} />
        </div>
      </div>
      <UserProfile isOpen={showProfile} onClose={() => setShowProfile(false)} />
      <AddEmailForm 
        isOpen={showAddEmail} 
        onClose={() => setShowAddEmail(false)}
        onAdd={handleAddEmail}
      />
      <NotificationPanel 
        isOpen={showNotifications}
        onClose={() => setShowNotifications(false)}
        notifications={notifications}
        generatedResponses={generatedResponses}
        onNavigateToResponse={handleNavigateToGeneratedResponse}
      />
    </div>
  )
}

export default Generator;
