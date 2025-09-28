'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, Mail, MapPin, ChevronDown } from 'lucide-react'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isKurumsalOpen, setIsKurumsalOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])


  const navigation = [
    { name: 'Anasayfa', href: '/' },
    { 
      name: 'Kurumsal', 
      href: '/kurumsal',
      dropdown: [
        { name: 'Vizyonumuz', href: '/kurumsal/vizyonumuz' },
        { name: 'Misyonumuz', href: '/kurumsal/misyonumuz' },
        { name: 'Değerlerimiz', href: '/kurumsal/degerlerimiz' }
      ]
    },
    { name: 'Hizmetlerimiz', href: '/hizmetler' },
    { name: 'Referanslar', href: '/referanslar' },
    { name: 'İletişim', href: '/iletisim' },
  ]

  return (
    <>


      {/* Main Header - Professional Design */}
      <header className={`sticky top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-2xl border-b border-gray-100' 
          : 'bg-white/90 backdrop-blur-sm shadow-lg'
      }`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-28">
            {/* Logo - Professional Design */}
            <Link href="/" className="flex items-center space-x-6 group">
              <div className="flex items-center">
                <div className="relative">
                  <img src="/image.png" alt="DV DEVECİLER LOJİSTİK" className="h-24 md:h-28 w-auto transition-transform duration-300 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="ml-6">
                  <h1 className="text-4xl font-black bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent tracking-tight">
                    DEVECİLER
                  </h1>
                  <p className="text-xl font-bold text-gray-800 tracking-wide">LOJİSTİK</p>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation - Professional Design */}
            <nav className="hidden lg:flex items-center space-x-12">
              {navigation.map((item, index) => {
                const isActive = pathname === item.href || (item.dropdown && item.dropdown.some(drop => pathname === drop.href))
                
                if (item.dropdown) {
                  return (
                    <div key={item.name} className="relative group">
                      <div
                        className={`font-bold text-lg transition-all duration-300 relative flex items-center gap-1 cursor-pointer ${
                          isActive 
                            ? 'text-blue-600' 
                            : 'text-gray-700 hover:text-blue-600'
                        }`}
                      >
                        {item.name}
                        <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                        <span className={`absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}></span>
                        <div className="absolute -top-2 -right-2 w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>
                      
                      {/* Dropdown Menu - Hover Only */}
                      <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                        {item.dropdown.map((dropItem) => (
                          <Link
                            key={dropItem.name}
                            href={dropItem.href}
                            className={`block px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                              pathname === dropItem.href
                                ? 'text-blue-600 bg-blue-50'
                                : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                            }`}
                          >
                            {dropItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )
                }
                
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`font-bold text-lg transition-all duration-300 relative group ${
                      isActive 
                        ? 'text-blue-600' 
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {item.name}
                    <span className={`absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}></span>
                    <div className="absolute -top-2 -right-2 w-2 h-2 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </Link>
                )
              })}
            </nav>

            {/* Action Buttons - Professional Design */}
            <div className="hidden lg:flex items-center gap-4">
              {/* WhatsApp Button - Icon Only */}
              <a
                href="https://wa.me/905335112517?text=Merhaba%20Deveciler%20Lojistik%2C%20lojistik%20hizmeti%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="group transition-all duration-300 transform hover:scale-110 flex items-center"
                title="WhatsApp ile iletişim kur"
              >
                <img src="/images/arvento/Whatsapp_ikon.png" alt="WhatsApp" className="h-14 w-auto" />
              </a>

              {/* Location Button */}
              <a
                href="https://maps.google.com/?q=Hoca+Ahmet+Yesevi+Mah.+Şehit+Hikmet+Ünal+Cad.+No:+2/5D+Yeşilyurt/Malatya"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:scale-105 hover:-translate-y-1 flex items-center gap-3"
              >
                <MapPin className="w-6 h-6 relative z-10" />
                <span className="relative z-10">Konumumuzu Görün</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 bg-white/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-4 rounded-2xl hover:bg-gray-100 transition-all duration-300 group"
            >
              {isMenuOpen ? (
                <X className="w-8 h-8 text-gray-700 group-hover:text-blue-600 transition-colors duration-300" />
              ) : (
                <Menu className="w-8 h-8 text-gray-700 group-hover:text-blue-600 transition-colors duration-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu - Professional Design */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-2xl">
            <div className="container mx-auto px-6 py-8">
              <nav className="flex flex-col space-y-6">
                {navigation.map((item, index) => {
                  const isActive = pathname === item.href || (item.dropdown && item.dropdown.some(drop => pathname === drop.href))
                  
                  if (item.dropdown) {
                    return (
                      <div key={item.name} className="border-b border-gray-100">
                        <button
                          onClick={() => setIsKurumsalOpen(!isKurumsalOpen)}
                          className={`font-bold text-xl transition-all duration-300 py-4 w-full text-left flex items-center justify-between ${
                            isActive 
                              ? 'text-blue-600' 
                              : 'text-gray-700 hover:text-blue-600'
                          }`}
                        >
                          {item.name}
                          <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isKurumsalOpen ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {/* Mobile Dropdown - Click to Open */}
                        {isKurumsalOpen && (
                          <div className="pl-4 pb-4 space-y-3">
                            {item.dropdown.map((dropItem) => (
                              <Link
                                key={dropItem.name}
                                href={dropItem.href}
                                className={`block text-lg font-medium transition-colors duration-200 ${
                                  pathname === dropItem.href
                                    ? 'text-blue-600'
                                    : 'text-gray-600 hover:text-blue-600'
                                }`}
                                onClick={() => {
                                  setIsMenuOpen(false)
                                  setIsKurumsalOpen(false)
                                }}
                              >
                                {dropItem.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  }
                  
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`font-bold text-xl transition-all duration-300 py-4 border-b border-gray-100 ${
                        isActive 
                          ? 'text-blue-600' 
                          : 'text-gray-700 hover:text-blue-600'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )
                })}
                {/* WhatsApp Button - Mobile - Icon Only */}
                <a
                  href="https://wa.me/905335112517?text=Merhaba%20Deveciler%20Lojistik%2C%20lojistik%20hizmeti%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group transition-all duration-300 transform hover:scale-110 flex justify-center items-center mt-6"
                  onClick={() => setIsMenuOpen(false)}
                  title="WhatsApp ile iletişim kur"
                >
                  <img src="/images/arvento/Whatsapp_ikon.png" alt="WhatsApp" className="h-16 w-auto" />
                </a>

                {/* Location Button - Mobile */}
                <a
                  href="https://maps.google.com/?q=Hoca+Ahmet+Yesevi+Mah.+Şehit+Hikmet+Ünal+Cad.+No:+2/5D+Yeşilyurt/Malatya"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 text-center shadow-2xl mt-4 transform hover:scale-105 flex items-center justify-center gap-3"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <MapPin className="w-6 h-6" />
                  Konumumuzu Görün
                </a>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* No spacer needed - video will start immediately */}
    </>
  )
}

export default Header 