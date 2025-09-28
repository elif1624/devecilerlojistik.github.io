import Link from 'next/link'
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-white text-gray-800">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
                    <div className="flex items-center space-x-3 mb-6">
          <div className="flex items-center">
            <img src="/image.png" alt="DV DEVECİLER LOJİSTİK" className="h-10 w-auto" />
            <div className="ml-3">
              <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">DEVECİLER</h3>
              <p className="text-sm font-bold text-gray-800">LOJİSTİK</p>
            </div>
          </div>
        </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              DEVECİLER LOJİSTİK olarak profesyonel taşımacılık ve lojistik hizmetleri sunuyoruz.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:border-l lg:border-gray-200 lg:pl-8">
            <h4 className="text-lg font-semibold mb-6 text-gray-800">Hızlı Linkler</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Anasayfa
                </Link>
              </li>
              <li>
                <Link href="/hizmetler" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Hizmetlerimiz
                </Link>
              </li>
              <li>
                <Link href="/referanslar" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Referanslar
                </Link>
              </li>
              <li>
                <Link href="/iletisim" className="text-gray-600 hover:text-blue-600 transition-colors">
                  İletişim
                </Link>
              </li>
            </ul>
          </div>

          {/* Kurumsal */}
          <div className="lg:border-l lg:border-gray-200 lg:pl-8">
            <h4 className="text-lg font-semibold mb-6 text-gray-800">Kurumsal</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/kurumsal/vizyonumuz" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Vizyonumuz
                </Link>
              </li>
              <li>
                <Link href="/kurumsal/misyonumuz" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Misyonumuz
                </Link>
              </li>
              <li>
                <Link href="/kurumsal/degerlerimiz" className="text-gray-600 hover:text-blue-600 transition-colors">
                  Değerlerimiz
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:border-l lg:border-gray-200 lg:pl-8">
            <h4 className="text-lg font-semibold mb-6 text-gray-800">İletişim</h4>
            <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
                      <div>
                        <a 
                          href="https://maps.google.com/?q=Hoca+Ahmet+Yesevi+Mah.+Şehit+Hikmet+Ünal+Cad.+No:+2/5D+Yeşilyurt/Malatya"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                          Hoca Ahmet Yesevi Mah. Şehit Hikmet Ünal Cad.<br />
                          No: 2/5D Yeşilyurt/Malatya
                        </a>
                      </div>
                    </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <a href="tel:05335112517" className="text-gray-600 hover:text-blue-600 transition-colors">
                    0 533 511 25 17
                  </a>
                  <p className="text-sm text-gray-500">Murat Deveci</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <a href="tel:05380915344" className="text-gray-600 hover:text-blue-600 transition-colors">
                    0 538 091 53 44
                  </a>
                  <p className="text-sm text-gray-500">M. Burak Deveci</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <a href="mailto:info@devecilerlojistik.com.tr" className="text-gray-600 hover:text-blue-600 transition-colors">
                  info@devecilerlojistik.com.tr
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-200">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © {currentYear} Deveciler Lojistik. Tüm hakları saklıdır.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer 