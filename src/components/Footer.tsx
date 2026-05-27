import Link from 'next/link'
import { Phone, Mail, MapPin, Clock, FileText } from 'lucide-react'
import { contacts, navigation, siteConfig } from '@/content/site'

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white pt-16 pb-8">
      <div className="container-custom">
        {/* Social proof */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 pb-12 border-b border-navy-800">
          <div className="text-center">
            <p className="text-3xl font-bold gradient-text">{siteConfig.stats.area}</p>
            <p className="text-sm text-slate-400 mt-1">обслуженных площадей</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold gradient-text">{siteConfig.stats.experience}</p>
            <p className="text-sm text-slate-400 mt-1">лет опыта</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold gradient-text">{siteConfig.stats.clients}</p>
            <p className="text-sm text-slate-400 mt-1">довольных клиентов</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold gradient-text">24/7</p>
            <p className="text-sm text-slate-400 mt-1">поддержка клиентов</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* О компании + Юр. данные */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-semibold mb-4 text-white">SPEKTR</h3>
            <p className="text-slate-300 mb-4 text-sm leading-relaxed">
              Экосистема профессионального клининга. Единая точка ответственности для бизнеса и частных клиентов.
            </p>
            <div className="flex items-center text-slate-300 mb-2 text-sm">
              <Phone size={16} className="mr-2" />
              <a href={`tel:${contacts.phone}`} className="hover:text-emerald-400 transition">
                {contacts.phone}
              </a>
            </div>
            <div className="flex items-center text-slate-300 mb-2 text-sm">
              <Mail size={16} className="mr-2" />
              <a href={`mailto:${contacts.email}`} className="hover:text-emerald-400 transition">
                {contacts.email}
              </a>
            </div>
            <div className="flex items-center text-slate-300 text-sm">
              <MapPin size={16} className="mr-2 flex-shrink-0" />
              <span>г. Минск, ул. Кальварийская, 24, офис 312</span>
            </div>
          </div>

          {/* Популярные услуги */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Услуги</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/uborka-ofisov-na-kontrakte" className="text-slate-300 hover:text-emerald-400 transition">
                  Уборка офисов по договору
                </Link>
              </li>
              <li>
                <Link href="/services/uborka-posle-stroitelstva" className="text-slate-300 hover:text-emerald-400 transition">
                  Уборка после ремонта
                </Link>
              </li>
              <li>
                <Link href="/services/generalnaya-uborka" className="text-slate-300 hover:text-emerald-400 transition">
                  Генеральная уборка
                </Link>
              </li>
              <li>
                <Link href="/services/myte-okon-i-vitrin" className="text-slate-300 hover:text-emerald-400 transition">
                  Мойка окон и витрин
                </Link>
              </li>
              <li>
                <Link href="/services/uborka-skladov" className="text-slate-300 hover:text-emerald-400 transition">
                  Клининг складов и БЦ
                </Link>
              </li>
            </ul>
          </div>

          {/* Быстрые ссылки */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Разделы</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-slate-300 hover:text-emerald-400 transition">
                  Все услуги
                </Link>
              </li>
              <li>
                <Link href="/prices" className="text-slate-300 hover:text-emerald-400 transition">
                  Цены и тарифы
                </Link>
              </li>
              <li>
                <Link href="/specialization" className="text-slate-300 hover:text-emerald-400 transition">
                  Отраслевые решения
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-slate-300 hover:text-emerald-400 transition">
                  Примеры работ
                </Link>
              </li>
              <li>
                <Link href="/documents" className="text-slate-300 hover:text-emerald-400 transition">
                  Документы для бизнеса
                </Link>
              </li>
            </ul>
          </div>

          {/* Юридические данные РБ */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white flex items-center gap-2">
              <FileText size={18} className="text-emerald-500" />
              Юридические данные
            </h3>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2">
                <span className="text-slate-500 flex-shrink-0">УНП:</span>
                <span>191 654 278</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-slate-500 flex-shrink-0">ОКПО:</span>
                <span>377 689 29</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-slate-500 flex-shrink-0">Р/сч:</span>
                <span>BY 13 ALFA 3013 0000 1900 0000 0000 в ЗАО «Альфа-Банк», г. Минск, ул. Сурганова, 43-47</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-slate-500 flex-shrink-0">БИК:</span>
                <span>ALFABY2X</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-emerald-500 flex-shrink-0" />
                <span>Режим работы: пн–пт 09:00–18:00</span>
              </div>
              <p className="text-xs text-slate-500 pt-2 border-t border-navy-800">
                Регистрация: Администрация Московского района г. Минска от 15.03.2017. Внесён в Торговый реестр Республики Беларусь.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} ИП «SPEKTR Клининг». Все права защищены. <span className="text-slate-600 text-xs ml-1">v.2</span>
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/privacy" className="text-slate-400 hover:text-emerald-400 transition">
                Политика конфиденциальности
              </Link>
              <Link href="/terms" className="text-slate-400 hover:text-emerald-400 transition">
                Договор оферты
              </Link>
              <Link href="/quote" className="text-emerald-400 hover:text-emerald-300 transition font-medium">
                Запросить аудит объекта
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
