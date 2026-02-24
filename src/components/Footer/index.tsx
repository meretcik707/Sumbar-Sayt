// src/components/Footer/index.tsx

import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTelegram, FaYoutube } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-[#232329] text-gray-300 mt-16">
      
      {/* Esasy bölüm */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* 1. Logo + barada */}
          <div>
            <a href="/">
              <img src="/src/assets/images/image.png" alt="logo" className="w-48 mb-4" />
            </a>
            <p className="text-sm text-gray-400 leading-relaxed">
              Türkmenistanyň iň uly elektron söwda meýdançasy. Hil, ygtybarlylyk we tiz eltip beriş.
            </p>
            {/* Sosial medialar */}
            <div className="flex gap-3 mt-4">
              {[
                { Icon: FaTelegram, href: '#', color: '#2AABEE' },
                { Icon: FaInstagram, href: '#', color: '#E1306C' },
                { Icon: FaFacebook, href: '#', color: '#1877F2' },
                { Icon: FaYoutube, href: '#', color: '#FF0000' },
              ].map(({ Icon, href, color }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-full bg-[#2e2e35] flex items-center justify-center hover:scale-110 transition-transform"
                  style={{ color }}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* 2. Baglanyşyklar */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-b border-[#be2617] pb-2">
              Maglumat
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {[
                { label: t('about'), href: '/about' },
                { label: t('delivery'), href: '/delivery' },
                { label: t('guarantee'), href: '/guarantee' },
                { label: t('service'), href: '/service' },
                { label: t('reviews'), href: '/reviews' },
                { label: t('report'), href: '/report' },
              ].map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="hover:text-[#be2617] transition-colors flex items-center gap-2"
                  >
                    <span className="text-[#be2617]">›</span> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Kategoriýalar */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-b border-[#be2617] pb-2">
              Kategoriýalar
            </h4>
            <ul className="flex flex-col gap-2 text-sm">
              {['Monitorlar', 'Kompýuterler', 'Aksesuarlar', 'Torlaşdyryjy', 'Printerler', 'Telefonlar'].map(
                (cat) => (
                  <li key={cat}>
                    <a href="/" className="hover:text-[#be2617] transition-colors flex items-center gap-2">
                      <span className="text-[#be2617]">›</span> {cat}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* 4. Habarlaşmak */}
          <div>
            <h4 className="text-white font-bold text-base mb-4 border-b border-[#be2617] pb-2">
              Habarlaşmak
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-[#be2617] mt-1 shrink-0" size={16} />
                <span>Aşgabat şäheri, Büzmeýin etraby, 744 köçe, 12-nji jaý</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-[#be2617] shrink-0" size={16} />
                <a href="tel:+99312000000" className="hover:text-[#be2617] transition-colors">
                  +993 12 00-00-00
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-[#be2617] shrink-0" size={16} />
                <a href="mailto:info@shop.tm" className="hover:text-[#be2617] transition-colors">
                  info@shop.tm
                </a>
              </li>
            </ul>

            {/* Iş sagatlary */}
            <div className="mt-4 text-sm bg-[#2e2e35] rounded-lg p-3">
              <p className="text-white font-semibold mb-1">Iş sagatlary:</p>
              <p>Duşenbe – Şenbe: 09:00 – 19:00</p>
              <p>Ýekşenbe: Dynç güni</p>
            </div>
          </div>
        </div>
      </div>

      {/* Alt çyzgy */}
      <div className="border-t border-[#333] py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <span>© {new Date().getFullYear()} Shop.tm — Ähli hukuklar goralan.</span>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-gray-300 transition-colors">Gizlinlik syýasaty</a>
            <a href="/terms" className="hover:text-gray-300 transition-colors">Şertler</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
