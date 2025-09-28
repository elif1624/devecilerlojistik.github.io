'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Phone, Mail, MapPin, Truck, Package } from 'lucide-react'

export default function Contact() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-20">
        {/* Page Title */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              İLETİŞİM
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Bizlere iletişim araçlarımızdan 
            <span className="font-bold text-blue-600"> 7/24 saat ulaşabilirsiniz</span>
          </p>
        </div>

        {/* Contact Section */}
        <section className="relative">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-9xl font-bold text-gray-400 transform rotate-12">DEVECİLER</div>
            </div>
          </div>
          
          <div className="relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="p-12 bg-white">
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                  {/* Phone Numbers */}
                  <div className="text-center">
                    <div className="bg-amber-500 rounded-lg mx-auto w-20 h-20 flex items-center justify-center mb-4">
                      <Phone className="w-full h-full text-white p-2" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Telefon</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-600 font-medium">Murat DEVECİ</p>
                        <a 
                          href="tel:05335112517"
                          className="text-lg font-bold text-gray-900 hover:text-amber-600 transition-colors"
                        >
                          0 533 511 25 17
                        </a>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600 font-medium">M. Burak DEVECİ</p>
                        <a 
                          href="tel:05380915344"
                          className="text-lg font-bold text-gray-900 hover:text-amber-600 transition-colors"
                        >
                          0 538 091 53 44
                        </a>
                      </div>
                    </div>
                  </div>
                  
                  {/* Email */}
                  <div className="text-center">
                    <div className="bg-amber-500 rounded-lg mx-auto w-20 h-20 flex items-center justify-center mb-4">
                      <Mail className="w-full h-full text-white p-2" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Email</h3>
                    <a 
                      href="mailto:info@devecilerlojistik.com.tr"
                      className="block text-lg font-bold text-gray-900 hover:text-amber-600 transition-colors break-words max-w-xs mx-auto"
                    >
                      info@devecilerlojistik.com.tr
                    </a>
                  </div>
                  
                  {/* Address */}
                  <div className="text-center">
                    <div className="bg-amber-500 rounded-lg mx-auto w-20 h-20 flex items-center justify-center mb-4">
                      <MapPin className="w-full h-full text-white p-2" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Adres</h3>
                    <a 
                      href="https://maps.google.com/?q=Hoca+Ahmet+Yesevi+Mah.+Şehit+Hikmet+Ünal+Cad.+No:+2/5D+Yeşilyurt/Malatya"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-lg font-bold text-gray-900 hover:text-amber-600 transition-colors leading-relaxed break-words max-w-xs mx-auto"
                    >
                      Hoca Ahmet Yesevi Mah. Şehit Hikmet Ünal Cad. No: 2/5D Yeşilyurt/Malatya
                    </a>
                  </div>

                  {/* WhatsApp */}
                  <div className="text-center">
                    <a
                      href="https://wa.me/905335112517?text=Merhaba%20Deveciler%20Lojistik%2C%20lojistik%20hizmeti%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp ile iletişim kur"
                      className="block"
                    >
                      <div className="rounded-lg mx-auto w-20 h-20 flex items-center justify-center mb-4 overflow-hidden">
                        <img src="/images/arvento/Whatsapp_ikon.png" alt="WhatsApp" className="w-full h-full object-contain" />
                      </div>
                    </a>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">WhatsApp</h3>
                    <p className="text-sm text-gray-600 font-medium">Murat DEVECİ</p>
                  </div>
                </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Google Maps Section */}
        <section className="mt-16">
          <div className="max-w-7xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              <div className="p-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
                  <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                    KONUMUMUZ
                  </span>
                </h2>
                
                {/* Google Maps Embed */}
                <div className="relative w-full h-96 md:h-[500px] rounded-xl overflow-hidden shadow-lg">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3125.123456789!2d38.123456789!3d38.123456789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDA3JzI0LjQiTiAzOMKwMDcnMjQuNCJF!5e0!3m2!1str!2str!4v1234567890123!5m2!1str!2str&q=Deveciler+Lojistik+Malatya"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Deveciler Lojistik Konumu"
                    className="rounded-xl"
                  ></iframe>
                </div>
                
                {/* Map Info */}
                <div className="mt-6 text-center">
                  <p className="text-lg text-gray-600 mb-4">
                    <strong>Adres:</strong> Hoca Ahmet Yesevi Mah. Şehit Hikmet Ünal Cad. No: 2/5D Yeşilyurt/Malatya
                  </p>
                  <a
                    href="https://maps.google.com/?q=Hoca+Ahmet+Yesevi+Mah.+Şehit+Hikmet+Ünal+Cad.+No:+2/5D+Yeşilyurt/Malatya"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    <MapPin className="w-5 h-5" />
                    Google Maps'te Aç
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />

      {/* Fixed Contact Buttons - Always Visible */}
      <div className="fixed bottom-6 left-6 z-50">
        <a 
          href="tel:05335112517"
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl block"
        >
          <Phone className="w-8 h-8" />
        </a>
      </div>
      <div className="fixed bottom-6 right-6 z-50">
        <a 
          href="mailto:info@devecilerlojistik.com.tr?subject=Deveciler Lojistik - İletişim&body=Merhaba,%0D%0A%0D%0ABilgi almak istiyorum.%0D%0A%0D%0ASaygılarımla,"
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl block"
        >
          <div className="flex items-center gap-3">
            <Mail className="w-6 h-6 text-white" />
            <span className="font-bold text-lg text-white">Bize Ulaşın</span>
          </div>
        </a>
      </div>
    </main>
  )
}
