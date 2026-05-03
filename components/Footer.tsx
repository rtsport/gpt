import { Zap, Instagram, Youtube, Facebook } from 'lucide-react'

const FOOTER_LINKS = [
  {
    heading: 'Услуги',
    links: [
      { label: 'LED-экраны', href: '#services' },
      { label: 'Сцены и подиумы', href: '#services' },
      { label: 'Звуковое оборудование', href: '#services' },
      { label: 'Световое оборудование', href: '#services' },
      { label: 'Шатры и тенты', href: '#services' },
      { label: 'LED-постеры', href: '#services' },
    ],
  },
  {
    heading: 'Мероприятия',
    links: [
      { label: 'Конференции и форумы', href: '#events' },
      { label: 'Концерты и фестивали', href: '#events' },
      { label: 'Корпоративные события', href: '#events' },
      { label: 'Свадьбы и торжества', href: '#events' },
      { label: 'Спортивные события', href: '#events' },
      { label: 'Выставки', href: '#events' },
    ],
  },
  {
    heading: 'Компания',
    links: [
      { label: 'О нас', href: '#about' },
      { label: 'Портфолио', href: '#portfolio' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Калькулятор стоимости', href: '#calculator' },
      { label: 'Контакты', href: '#contact' },
    ],
  },
]

const SOCIAL_LINKS = [
  {
    icon: Instagram,
    label: 'Instagram',
    href: 'https://instagram.com/arailed',
  },
  {
    icon: Facebook,
    label: 'Facebook',
    href: 'https://facebook.com/arailed',
  },
  {
    icon: Youtube,
    label: 'YouTube',
    href: 'https://youtube.com/@arailed',
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#040810] border-t border-white/5">
      <div className="container mx-auto px-4 max-w-6xl py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#hero"
              className="flex items-center gap-2 mb-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
              aria-label="ARAY LED — на главную"
            >
              <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center">
                <Zap className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-black text-lg tracking-tight text-white">
                ARAY<span className="text-teal-400"> LED</span>
              </span>
            </a>
            <p className="text-sm text-white/40 leading-relaxed mb-5">
              Аренда профессионального оборудования для мероприятий в Бишкеке и по всему
              Кыргызстану.
            </p>

            {/* Social */}
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 bg-white/8 hover:bg-teal-600/30 border border-white/8 hover:border-teal-500/30 rounded-lg flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  <Icon className="w-4 h-4 text-white/60" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {FOOTER_LINKS.map(({ heading, links }) => (
            <div key={heading}>
              <h3 className="text-xs font-semibold text-white/40 uppercase tracking-widest mb-4">
                {heading}
              </h3>
              <ul className="space-y-2.5" role="list">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-sm text-white/55 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {currentYear} ОсОО «Арай ЛЭД». Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-xs text-white/25">
              ARAILED TRADING FZCO — Дубай, ОАЭ
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
