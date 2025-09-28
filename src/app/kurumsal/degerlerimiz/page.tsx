'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { ArrowLeft, Phone, Mail } from 'lucide-react'
import Link from 'next/link'

export default function DegerlerimizPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20">
        {/* Title Section */}
        <div className="py-6 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-black text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                DEĞERLERİMİZ
              </span>
            </h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="flex flex-col lg:flex-row">
                       {/* Image Section - Left */}
                       <div className="lg:w-2/3 h-96 lg:h-[600px] overflow-hidden rounded-l-2xl">
                         <img 
                           src="/images/arvento/Değerlerimiz.png" 
                           alt="Deveciler Lojistik Değerleri"
                           className="w-full h-full object-cover"
                         />
                       </div>
                
                {/* Content Section - Right */}
                <div className="lg:w-1/3 p-8 md:p-12 flex flex-col justify-center">
                  <div className="space-y-6">
                    <div>
                      <p className="text-gray-700 leading-relaxed text-lg">
                        <strong>Deveciler Lojistik</strong> olarak, 1995 yılından bu yana taşımacılık sektöründe 
                        edindiğimiz deneyim ve bilgi birikimiyle, müşterilerimize en kaliteli hizmeti 
                        sunmak için aşağıdaki değerleri benimsiyor ve bu değerler doğrultusunda 
                        çalışmalarımızı sürdürüyoruz.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Content Below Image */}
        <div className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Güvenilirlik</h4>
                    <p className="text-gray-700 leading-relaxed">
                      Tüm iş süreçlerimizi şeffaflık ve dürüstlük temelinde yürütür, müşterilerimizin yüklerini en güvenli şekilde taşırız.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Müşteri Odaklılık</h4>
                    <p className="text-gray-700 leading-relaxed">
                      Her müşterimizin ihtiyacına özel çözümler geliştirir, memnuniyetlerini önceliğimiz olarak kabul ederiz.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Sürekli Gelişim</h4>
                    <p className="text-gray-700 leading-relaxed">
                      Hizmetlerimizi sürekli iyileştirir, çağın gerekliliklerine uygun yenilikçi uygulamaları süreçlerimize entegre ederiz.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Ekip Ruhu</h4>
                    <p className="text-gray-700 leading-relaxed">
                      Çalışanlarımızı en önemli değerimiz kabul eder, işbirliği ve dayanışma içinde başarıya ulaşırız.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-blue-600 rounded-full mt-2 mr-4 flex-shrink-0"></div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 mb-2">Sorumluluk</h4>
                    <p className="text-gray-700 leading-relaxed">
                      Topluma, çevreye ve ülkemize karşı sorumluluk bilinciyle hareket eder, sürdürülebilir bir gelecek için çalışırız.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="py-16 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* 1995'ten Beri */}
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">1995'ten Beri</h3>
              </div>

              {/* Ülkedeki Her Yere */}
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Ülkedeki Her Yere</h3>
              </div>

              {/* Güvenilir Lojistik Ortaklık */}
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Güvenilir Lojistik Ortaklık</h3>
              </div>
            </div>
          </div>
        </div>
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
          href="mailto:info@devecilerlojistik.com.tr?subject=Deveciler Lojistik - Değerlerimiz&body=Merhaba,%0D%0A%0D%0ADeğerleriniz hakkında bilgi almak istiyorum.%0D%0A%0D%0ASaygılarımla,"
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl block"
        >
          <div className="flex items-center gap-3">
            <Mail className="w-6 h-6 text-white" />
            <span className="font-bold text-lg text-white">Bize Ulaşın</span>
          </div>
        </a>
      </div>
    </div>
  )
}
