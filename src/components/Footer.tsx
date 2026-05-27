import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'
import { contacts, navigation, siteConfig } from '@/content/site'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8">
      <div className="container-custom">
        {/* Social proof */}
        <div className="grid grid-cols-3 gap-6 mb-12 pb-12 border-b border-slate-800">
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
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {/* О компании */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">SPEKTR</h3>
            <p className="text-slate-300 mb-4 text-sm leading-relaxed">
              SPEKTR — экосистема профессионального клининга и единая точка ответственности для клиента.
              Мы проектируем технологическую карту, обеспечиваем химию и оборудование и управляем
              проверенными мобильными командами по договору с гарантией результата.
            </p>
            <div className="flex items-center text-slate-300 mb-2 text-sm">
              <Phone size={16} className="mr-2" />
              <a href={`tel:${contacts.phone}`} className="hover:text-white transition">
                {contacts.phone}
              </a>
            </div>
            <div className="flex items-center text-slate-300 mb-2 text-sm">
              <Mail size={16} className="mr-2" />
              <a href={`mailto:${contacts.email}`} className="hover:text-white transition">
                {contacts.email}
              </a>
            </div>
            <div className="flex items-center text-slate-300 text-sm">
              <MapPin size={16} className="mr-2 flex-shrink-0" />
              <span>{contacts.location}</span>
            </div>
          </div>

          {/* Популярные услуги */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Услуги</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services/uborka-ofisov-na-kontrakte" className="text-slate-300 hover:text-white transition">
                  Уборка офисов по договору
                </Link>
              </li>
              <li>
                <Link href="/services/uborka-posle-stroitelstva" className="text-slate-300 hover:text-white transition">
                  Уборка после ремонта
                </Link>
              </li>
              <li>
                <Link href="/services/generalnaya-uborka" className="text-slate-300 hover:text-white transition">
                  Генеральная уборка
                </Link>
              </li>
              <li>
                <Link href="/services/myte-okon-i-vitrin" className="text-slate-300 hover:text-white transition">
                  Мойка окон и витрин
                </Link>
              </li>
              <li>
                <Link href="/services/uborka-skladov" className="text-slate-300 hover:text-white transition">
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
                <Link href="/services" className="text-slate-300 hover:text-white transition">
                  Все услуги
                </Link>
              </li>
              <li>
                <Link href="/prices" className="text-slate-300 hover:text-white transition">
                  Цены и тарифы
                </Link>
              </li>
              <li>
                <Link href="/specialization" className="text-slate-300 hover:text-white transition">
                  Отраслевые решения
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="text-slate-300 hover:text-white transition">
                  Примеры работ
                </Link>
              </li>
              <li>
                <Link href="/documents" className="text-slate-300 hover:text-white transition">
                  Документы для бизнеса
                </Link>
              </li>
            </ul>
          </div>

          {/* Информация */}
          <div>
            <h3 className="text-xl font-semibold mb-4 text-white">Информация</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/how" className="text-slate-300 hover:text-white transition">
                  Как мы работаем
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-300 hover:text-white transition">
                  Блог компании
                </Link>
              </li>
              <li>
                <Link href="/private" className="text-slate-300 hover:text-white transition">
                  Для физических лиц
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-slate-300 hover:text-white transition">
                  Запросить КП
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} SPEKTR. Все права защищены. <span className="text-slate-600 text-xs ml-1">v.2</span>
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              <Link href="/privacy" className="text-slate-400 hover:text-white transition">
                Конфиденциальность
              </Link>
              <Link href="/terms" className="text-slate-400 hover:text-white transition">
                Оферта
              </Link>
              <Link href="/quote" className="text-slate-300 hover:text-white transition">
                Запросить аудит объекта
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
