'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Phone, Mail, Truck, Package, MapPin } from 'lucide-react'
import Link from 'next/link'

export default function HizmetlerPage() {
  const services = [
    {
      title: "Karayolu Taşımacılığı",
      description: "Türkiye genelinde sunduğumuz karayolu taşımacılığı hizmetlerimiz, yüklerinizi zamanında, güvenli ve profesyonel bir şekilde hedef noktaya ulaştırıyoruz.",
      image: "/images/karayolu-tasimaciligi.jpg"
    },
    {
      title: "Antrepo Hizmetleri", 
      description: "Modern altyapıya sahip antrepolarımızda, yükleriniz uluslararası standartlara uygun koşullarda depolanmakta ve tüm süreçler titizlikle yönetilmektedir.",
      image: "/images/antrepo-hizmetleri.jpg"
    },
    {
      title: "Araç Takip Güvencesi",
      description: "Filoımızdaki tüm araçlar Arvento araç takip sistemi ile 7/24 izlenmektedir. Bu sayede sevkiyatlarınızın her aşaması şeffaflıkla takip edilmekte, güvenliğiniz garanti altına alınmaktadır.",
      image: "/images/arac-takip.jpg"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-20">
        {/* Page Title */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-black text-gray-900 mb-4">
            <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
              HİZMETLERİMİZ
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Profesyonel lojistik çözümlerimizle 
            <span className="font-bold text-blue-600"> işinizi büyütün</span>
          </p>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            <strong>Hizmet ağımız İstanbul'dan İzmir'e, Ankara'dan Malatya'ya kadar geniş bir coğrafyayı kapsamakta; Bursa, Kütahya, Eskişehir, İzmit, Mersin, Kayseri ve Elazığ illerinde nakliye hizmeti sağlamaktayız.</strong>
          </p>
        </div>

        {/* Services Layered Layout */}
        <div className="relative max-w-7xl mx-auto">
          {/* First Service - Top Left */}
          <div className="relative z-10 mb-12">
            <div className="bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2 max-w-6xl">
              <div className="flex flex-col lg:flex-row">
                {/* Service Image - Left */}
                <div className="lg:w-2/3 h-96 lg:h-[500px] overflow-hidden p-6 pl-8">
                  <img 
                    src="/images/arvento/Karayolları.png" 
                    alt={services[0].title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/globe.svg';
                    }}
                  />
                </div>
                
                {/* Service Content - Right */}
                <div className="lg:w-1/3 p-8 lg:p-12 flex flex-col justify-center">
                  <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 group-hover:text-blue-600 transition-colors">
                    {services[0].title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-xl">
                    {services[0].description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Second Service - Right Center */}
          <div className="relative z-20 mb-12 flex justify-end">
            <div className="bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2 max-w-6xl">
              <div className="flex flex-col lg:flex-row-reverse">
                {/* Service Image - Right */}
                <div className="lg:w-2/3 h-96 lg:h-[500px] overflow-hidden p-6 pr-8">
                  <img 
                    src="/images/arvento/Antrepo.png" 
                    alt={services[1].title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/globe.svg';
                    }}
                  />
                </div>
                
                {/* Service Content - Left */}
                <div className="lg:w-1/3 p-8 lg:p-12 flex flex-col justify-center">
                  <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 group-hover:text-blue-600 transition-colors">
                    {services[1].title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-xl">
                    {services[1].description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Third Service - Bottom Left */}
          <div className="relative z-30">
            <div className="bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2 max-w-6xl">
              <div className="flex flex-col lg:flex-row">
                {/* Service Image - Left */}
                <div className="lg:w-2/3 h-96 lg:h-[500px] overflow-hidden relative p-6 pl-8">
                  <img 
                    src="/images/arvento/Arvento.png" 
                    alt={services[2].title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 rounded-lg"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/globe.svg';
                    }}
                  />
                </div>
                
                {/* Service Content - Right */}
                <div className="lg:w-1/3 p-8 lg:p-12 flex flex-col justify-center">
                  <h3 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 group-hover:text-blue-600 transition-colors">
                    {services[2].title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-xl">
                    {services[2].description}
                  </p>
                </div>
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
          href="mailto:info@devecilerlojistik.com.tr?subject=Deveciler Lojistik - Hizmetler&body=Merhaba,%0D%0A%0D%0AHizmetleriniz hakkında bilgi almak istiyorum.%0D%0A%0D%0ASaygılarımla,"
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
