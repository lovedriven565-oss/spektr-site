import { quoteForm, contacts } from '@/content/site'
import { Mail, Phone, MapPin } from 'lucide-react'

export default function QuotePage() {
  // Формируем ссылку mailto с шаблоном письма
  const mailtoLink = `mailto:${contacts.email}?subject=${encodeURIComponent(quoteForm.emailSubject)}&body=${encodeURIComponent(quoteForm.emailBody)}`

  return (
    <div className="bg-white">
      {/* Заголовок */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{quoteForm.title}</h1>
            <p className="text-lg text-slate-700">
              Оставьте заявку на расчет стоимости клининговых услуг. 
              Наш менеджер свяжется с вами в течение 24 часов.
            </p>
          </div>
        </div>
      </section>

      {/* Основной контент */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Левая колонка - mailto форма */}
              <div className="bg-white rounded-lg shadow-sm p-8 border-l-4 border-indigo-600">
                <h2 className="text-2xl font-bold mb-6">Отправить запрос по email</h2>
                <p className="text-slate-700 mb-8">
                  Нажмите кнопку ниже, чтобы создать письмо с шаблоном запроса. 
                  Заполните информацию о вашем объекте для более точного расчета.
                </p>
                
                <div className="bg-slate-50 p-4 rounded-lg mb-6">
                  <div className="text-sm text-slate-600">
                    <p className="font-medium mb-2">В письмо будет включено:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Тип объекта</li>
                      <li>Адрес/район</li>
                      <li>Площадь (м²)</li>
                      <li>График работ</li>
                      <li>Услуги/специализации</li>
                      <li>Дополнительные требования</li>
                      <li>Ваши контактные данные</li>
                    </ul>
                  </div>
                </div>
                
                <a 
                  href={mailtoLink}
                  className="btn btn-primary w-full flex items-center justify-center"
                >
                  <Mail className="mr-2 h-5 w-5" /> 
                  Отправить запрос
                </a>
              </div>
              
              {/* Правая колонка - контакты */}
              <div>
                <h2 className="text-2xl font-bold mb-6">{quoteForm.contactsTitle}</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-indigo-100 rounded-full p-3 mr-4">
                      <Phone className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Телефон</h3>
                      <a href={`tel:${contacts.phone}`} className="text-slate-700 hover:text-indigo-600 transition">
                        {contacts.phone}
                      </a>
                      <p className="text-sm text-slate-500 mt-1">
                        Пн-Пт, 9:00 - 18:00
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-indigo-100 rounded-full p-3 mr-4">
                      <Mail className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Email</h3>
                      <a href={`mailto:${contacts.email}`} className="text-slate-700 hover:text-indigo-600 transition">
                        {contacts.email}
                      </a>
                      <p className="text-sm text-slate-500 mt-1">
                        Ответ в течение 24 часов
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-indigo-100 rounded-full p-3 mr-4">
                      <MapPin className="h-6 w-6 text-indigo-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Локация</h3>
                      <p className="text-slate-700">{contacts.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-10 text-center">Часто задаваемые вопросы</h2>
            
            <div className="space-y-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-2">Как формируется стоимость?</h3>
                <p className="text-slate-700">
                  Стоимость услуг зависит от площади, типа помещения, состояния объекта и требуемой периодичности.
                  Для точного расчета необходим аудит объекта, который мы проводим бесплатно.
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-2">Какое оборудование вы используете?</h3>
                <p className="text-slate-700">
                  Мы используем профессиональное оборудование ведущих брендов и химические средства, 
                  подобранные индивидуально под тип поверхностей на вашем объекте.
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-2">Возможна ли уборка в нерабочее время?</h3>
                <p className="text-slate-700">
                  Да, мы можем организовать клининг в нерабочие часы, включая выходные и праздничные дни.
                  Ночные работы рассчитываются с коэффициентом 1.5.
                </p>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-2">Какие гарантии вы предоставляете?</h3>
                <p className="text-slate-700">
                  Мы несём материальную ответственность согласно договору. Все риски минимизируются 
                  благодаря тестированию химических средств, профессиональному персоналу и системе контроля качества.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
