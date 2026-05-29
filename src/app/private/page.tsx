import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, Shield, Clock, Star, Phone, Sparkles, Home, Info, Users, FileText, ShieldCheck } from 'lucide-react'
import { privateClient, contacts, privateTrustBadges } from '@/content/site'
import Breadcrumbs from '@/components/Breadcrumbs'
import AnimateOnScroll from '@/components/AnimateOnScroll'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'

export const metadata: Metadata = {
  title: 'Уборка квартир в Минске — генеральная, после ремонта, химчистка | Спектр',
  description: 'Профессиональная уборка квартир и домов в Минске от 6 BYN/м². Генеральная, послестроительная, химчистка мебели. Гарантия качества, договор, фото-отчёт. Звоните: +375 29 186-98-88.',
  alternates: { canonical: 'https://spectrclean.by/private' },
  openGraph: {
    title: 'Уборка квартир в Минске — закажите профессиональный клининг',
    description: 'Генеральная уборка, послестрой, химчистка мебели и ковров. Работаем по договору с гарантией.',
    type: 'website',
    locale: 'be_BY',
  },
}

const iconMap: Record<string, any> = {
  Users, FileText, ShieldCheck, Shield, Clock, Sparkles, Home
}

// Residential testimonials
const privateTestimonials = [
  {
    name: 'Екатерина',
    role: 'Сложная мойка окон (Квартира)',
    text: 'Заказывала разовую мойку окон и остекления на лоджии. Этаж высокий, самой страшно, да и снаружи не дотянуться. Ребята приехали со специальным снаряжением и телескопическими штангами. Вымыли даже самые глухие створки и, что важно, идеально вычистили все пазы и резинки от зимней грязи. Окна теперь как новые.',
    rating: 5,
  },
  {
    name: 'Наталья К.',
    role: 'Генеральная уборка после покупки «вторички»',
    text: 'Купили квартиру, состояние было запущенное: жир на кухне, налет в ванной. Сами бы неделю ковырялись. Заказали разовую генеральную уборку. Команда зашла утром, к вечеру квартиру было не узнать. Кухонный гарнитур и плиту отмыли до скрипа, сантехнику дезинфицировали и отполировали. Теперь заезжать не брезгливо.',
    rating: 5,
  },
  {
    name: 'Максим',
    role: 'Химчистка мягкой мебели',
    text: 'Вызывал мастера, чтобы привести в чувство диван в переговорной — за пару лет он стал серо-бурого цвета. Работа заняла около двух часов. Использовали профессиональный экстрактор, после которого ушли даже старые пятна от кофе. Диван высох быстро, запах химии выветрился за час. Результат превзошел ожидания, мебель менять не пришлось.',
    rating: 5,
  },
  {
    name: 'Мария',
    role: 'Мойка окон после зимы (Квартира)',
    text: 'Стандартная весенняя задача — отмыть окна от городского смога и копоти. В этот раз решили не тратить свои выходные и вызвали профи. Приехали в точно назначенное время, со всем необходимым. За 2 часа квартира преобразилась. Очень порадовало, что помыли даже внешние отливы, про которые я всегда забываю. Отличный результат.',
    rating: 5,
  },
  {
    name: 'Сергей',
    role: 'Уборка после аренды',
    text: 'Жильцы съехали, оставив после себя настоящий хаос, особенно в санузле и на балконе. Вызвал клининг для разовой "реанимации" квартиры перед новыми показами. Парни отмыли даже духовку внутри и известковый налет в душевой, который я думал уже ничем не взять. Квартиру сдал через два дня после уборки.',
    rating: 5,
  },
  {
    name: 'Игорь',
    role: 'Мойка лоджии на высоком этаже',
    text: 'У нас лоджия 6 метров, 15 этаж. У меня от одного взгляда вниз голова кружится, не то что окна мыть. Приехали два парня, работали очень слаженно и, главное, безопасно. Вычистили не только стекла, но и все пазы, куда забивается уличная грязь, и даже подоконники снаружи. Теперь окна буквально прозрачные. Стоимость за такой объем абсолютно оправдана.',
    rating: 5,
  },
]

// Price examples with modern styling
const priceExamples = [
  { type: 'Студия 30-40 м²', price: 180, unit: 'BYN', service: 'Генеральная', color: 'indigo' },
  { type: '2-комнатная 50-60 м²', price: 300, unit: 'BYN', service: 'Генеральная', color: 'emerald' },
  { type: '3-комнатная 70-80 м²', price: 420, unit: 'BYN', service: 'Генеральная', color: 'amber' },
  { type: 'После ремонта', price: 7, unit: 'BYN/м²', service: 'После ремонта', color: 'rose' },
]

// Before/after examples for residential
const residentialBeforeAfter = [
  {
    id: 'general-1',
    title: '',
    before: '/images/Uborka-generalnaya-before.webp',
    after: '/images/Uborka-generalnaya-after.webp',
    description: '',
  },
  {
    id: 'post-construction-1',
    title: '',
    before: '/images/uborka-posle-remonta-before.webp',
    after: '/images/uborka-posle-remonta-after.webp',
    description: '',
  },
  {
    id: 'post-construction-2',
    title: '',
    before: '/images/uborka-posle-remonta-before.webp',
    after: '/images/uborka-posle-remonta-foto-after.webp',
    description: '',
  },
]

export default function PrivatePage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: 'Для дома' }]} />

      {/* Hero with urgency */}
      <section className="relative py-16 md:py-28 text-white overflow-hidden bg-slate-900">
        <Image
          src="/images/covers/private-header.webp"
          alt="Уборка квартир в Минске"
          fill
          priority
          className="object-cover object-center opacity-40 mix-blend-overlay"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90" />
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Urgency badge */}
            <div className="inline-flex items-center gap-2 bg-red-500/20 border border-red-400/30 rounded-full px-4 py-2 mb-6 text-sm">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
              <span>Высокая загрузка — успейте забронировать</span>
            </div>
            
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-6 gradient-text">
              Уборка квартир в Минске<br />с гарантией результата
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Генеральная уборка, послестроительная, химчистка мебели и ковров. 
              Профессиональное оборудование, безопасная химия, договор с гарантией.
            </p>
            
            {/* Trust badges */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {privateTrustBadges.map((badge) => {
                const IconComponent = iconMap[badge.icon] || Shield
                return (
                  <div key={badge.text} className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-sm">
                    <IconComponent className="w-4 h-4 text-emerald-400" />
                    <span>{badge.text}</span>
                  </div>
                )
              })}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={privateClient.cta.path} className="btn btn-primary text-lg px-8 py-4 shadow-xl shadow-emerald-500/20">
                Узнать стоимость уборки <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <a 
                href={`tel:${contacts.phone.replace(/\s|-/g, '')}`}
                className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20 text-lg px-8 py-4 flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                {contacts.phone}
              </a>
            </div>
            
            <p className="text-sm text-slate-400 mt-4">Ответим за 15 минут • Бесплатный выезд на оценку</p>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Quick price examples - Improved Readability */}
      <section className="py-12 md:py-16">
        <div className="container-custom max-w-5xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">Стоимость уборки квартир</h2>
            <p className="text-slate-400">Фиксированные цены на стандартные объёмы работ</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {priceExamples.map((example) => (
              <AnimateOnScroll key={example.type}>
                <div className={`group glass-card border-2 border-white/10 hover:shadow-xl hover:shadow-${example.color}-500/10 hover:border-${example.color}-400/30 transition-all duration-300`}>
                  <div className={`inline-flex items-center gap-1.5 bg-${example.color}-500/20 text-${example.color}-300 text-sm font-semibold px-3 py-1.5 rounded-full mb-4`}>
                    <Sparkles className="w-4 h-4" />
                    {example.service}
                  </div>
                  <p className="font-bold text-white mb-4 text-base leading-snug">{example.type}</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-slate-400">от</span>
                    <span className={`text-3xl font-extrabold text-${example.color}-400`}>{example.price}</span>
                    <span className="text-base font-semibold text-slate-400">{example.unit}</span>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
          <div className="mt-8 text-center">
            <div className="inline-flex items-center gap-2 btn btn-primary-new px-5 py-3 rounded-xl shadow-lg shadow-emerald-500/20">
              <Info className="w-5 h-5 flex-shrink-0" />
              <span className="text-base font-semibold">Бесплатный выезд на оценку</span>
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Services grid - Improved Readability */}
      <section className="py-16 md:py-20">
        <div className="container-custom max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Услуги для вашего дома</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">Выезжаем по Минску и Минской области. Бригада 2–3 человека, профессиональная техника и химия.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {privateClient.services.map((svc, i) => (
              <AnimateOnScroll key={svc.name} delay={i * 0.1}>
                <div className="group glass-card border-2 border-white/10 hover:border-emerald-400/30 hover:shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 flex items-center justify-center group-hover:from-emerald-500/30 group-hover:to-emerald-500/20 transition-colors">
                      <Sparkles className="w-6 h-6 text-emerald-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white leading-tight">{svc.name}</h3>
                  </div>
                  <p className="text-base text-slate-300 mb-5 flex-grow leading-relaxed">{svc.description}</p>
                  <ul className="space-y-3 mb-6">
                    {svc.includes.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-3 text-base text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-emerald-400" />
                        </div>
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5 border-t-2 border-white/10">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm text-slate-400 font-medium">Стоимость</span>
                        <p className="text-emerald-400 font-extrabold text-2xl">{svc.price}</p>
                      </div>
                      <Link 
                        href={privateClient.cta.path} 
                        className="inline-flex items-center gap-2 btn btn-primary px-5 py-3 rounded-xl text-base font-semibold hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95"
                      >
                        Заказать <ArrowRight className="w-5 h-5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Before/After Section */}
      <section className="py-16 md:py-20">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white">Результаты нашей работы</h2>
            <p className="text-slate-400">Перетащите ползунок, чтобы увидеть разницу</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {residentialBeforeAfter.map((item) => (
              <AnimateOnScroll key={item.id}>
                <BeforeAfterSlider
                  before={item.before}
                  after={item.after}
                  title={item.title}
                  description={item.description}
                />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="container-custom max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center text-white">Часто задаваемые вопросы</h2>
          <div className="space-y-4">
            {[
              { q: 'Сколько времени занимает уборка квартиры?', a: 'Студия — 3-4 часа, 2-комнатная — 5-6 часов, 3-комнатная — 6-8 часов. Послестроительная уборка может занять больше времени в зависимости от степени загрязнения.' },
              { q: 'Нужно ли мне быть дома во время уборки?', a: 'Не обязательно. Многие клиенты оставляют ключи concierge или передают их нашему менеджеру. Мы работаем аккуратно, несём полную материальную ответственность по официальному договору.' },
              { q: 'Какие средства вы используете? Безопасно ли для детей?', a: 'Только профессиональную химию с паспортами безопасности. Используем гипоаллергенные средства без агрессивных запахов. После уборки поверхности абсолютно безопасны для детей и домашних животных.' },
              { q: 'Что входит в генеральную уборку?', a: 'Обеспыливание всех поверхностей, мойка окон и подоконников, очистка сантехники и кафеля, обезжиривание кухни, чистка плинтусов и дверей, влажная уборка полов, вынос мусора. Работаем по строгим правилам уборки.' },
              { q: 'Как оплатить услугу?', a: 'Наличными после приёмки работы, переводом на карту, или по безналичному расчёту для юрлиц. Даём чек и акт выполненных работ.' },
              { q: 'Выезжаете ли в пригород Минска?', a: 'Да, работаем в Минском районе (поселки, дачи, коттеджи). Стоимость рассчитывается индивидуально с учётом расстояния.' },
            ].map((item, i) => (
              <div key={i} className="glass-panel p-5 rounded-2xl shadow-sm">
                <p className="font-semibold text-white mb-2">{item.q}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Price Table for Home Services */}
      <section className="py-16 md:py-20">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center text-white">Прайс-лист на услуги для дома</h2>
          <p className="text-slate-400 text-center mb-8">Минимальная стоимость выезда — 200 BYN. Ночные работы — с коэффициентом 1.5</p>
          
          <div className="overflow-x-auto">
            <table className="w-full glass-panel rounded-2xl">
              <thead>
                <tr className="bg-navy-900/50 text-left">
                  <th className="py-4 px-6 font-semibold text-white rounded-tl-2xl">Услуга</th>
                  <th className="py-4 px-6 font-semibold text-white">Единица</th>
                  <th className="py-4 px-6 font-semibold text-white text-right rounded-tr-2xl">Цена</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Генеральная уборка</td>
                  <td className="py-4 px-6 text-slate-400">м²</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 6 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Послестроительная уборка</td>
                  <td className="py-4 px-6 text-slate-400">м²</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 7 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Химчистка мягкой мебели</td>
                  <td className="py-4 px-6 text-slate-400">шт</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 8 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Мойка окон (обычная створка)</td>
                  <td className="py-4 px-6 text-slate-400">створка</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 10 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Мойка окон (французская/панорамная)</td>
                  <td className="py-4 px-6 text-slate-400">створка</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 12 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Химчистка матраса (односпальный)</td>
                  <td className="py-4 px-6 text-slate-400">шт</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 35 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Химчистка матраса (двуспальный)</td>
                  <td className="py-4 px-6 text-slate-400">шт</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 50 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Химчистка дивана (2-местный)</td>
                  <td className="py-4 px-6 text-slate-400">шт</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 50 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Химчистка дивана (угловой)</td>
                  <td className="py-4 px-6 text-slate-400">шт</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 80 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Мойка балкона / лоджии</td>
                  <td className="py-4 px-6 text-slate-400">услуга</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 60 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Мойка внутри холодильника</td>
                  <td className="py-4 px-6 text-slate-400">услуга</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 25 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Мойка внутри духовки / плиты</td>
                  <td className="py-4 px-6 text-slate-400">услуга</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 30 BYN</td>
                </tr>
                <tr className="hover:bg-white/5">
                  <td className="py-4 px-6 text-slate-300">Уборка после праздника / мероприятия</td>
                  <td className="py-4 px-6 text-slate-400">выезд</td>
                  <td className="py-4 px-6 text-emerald-400 font-bold text-right">от 250 BYN</td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-400 mb-4">* Точная стоимость рассчитывается после осмотра объекта</p>
            <Link href="/quote" className="btn btn-primary inline-flex items-center">
              Получить точный расчёт <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Extras with quick add - After Price Table */}
      <section className="py-16 md:py-20">
        <div className="container-custom max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center text-white">Дополнительные услуги</h2>
          <p className="text-slate-400 text-center mb-8">Можно добавить к любой уборке или заказать отдельно</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {privateClient.extras.map((item) => (
              <div key={item.service} className="flex items-center justify-between p-4 rounded-xl glass-panel hover:border-emerald-400/30 transition-colors">
                <span className="text-sm text-slate-300">{item.service}</span>
                <span className="text-sm font-semibold text-emerald-400 ml-4 flex-shrink-0">{item.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Testimonials - Moved to end */}
      <section className="py-16 md:py-20">
        <div className="container-custom max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-12 text-center text-white">Отзывы наших клиентов</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {privateTestimonials.map((t, i) => (
              <AnimateOnScroll key={t.name} delay={i * 0.1}>
                <div className="card h-full">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < t.rating ? 'text-gold-400 fill-gold-400' : 'text-slate-600'}`} />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm mb-4 leading-relaxed">"{t.text}"</p>
                  <div className="mt-auto pt-3 border-t border-white/10">
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* Final CTA with urgency */}
      <section className="py-16 md:py-20 hero-gradient text-white">
        <div className="container-custom max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Закажите уборку сегодня</h2>
              <p className="text-white/80 mb-6 text-lg">Бесплатный выезд менеджера для оценки. Работаем по договору с гарантией качества.</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href={privateClient.cta.path} className="btn btn-primary-new shadow-lg shadow-black/10 text-lg px-6 py-3">
                  Вызвать клинера <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
                <a 
                  href={`tel:${contacts.phone.replace(/\s|-/g, '')}`}
                  className="btn bg-white/10 text-white border border-white/20 hover:bg-white/20 text-lg px-6 py-3 flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Позвонить
                </a>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <p className="font-semibold mb-4 text-white">Почему выбирают нас:</p>
              <ul className="space-y-3">
                {[
                  'Даем гарантию на уборку 24 часа',
                  'Профессиональное оборудование',
                  'Безопасная химия для детей и животных',
                  'Привезем всё своё — от вас ничего не нужно',
                  'Приезд в течение 24 часов',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-white/90">
                    <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
