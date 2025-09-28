'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Phone, Mail, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

export default function Home() {
  const handlePhoneCall = (phoneNumber: string) => {
    window.location.href = `tel:${phoneNumber}`
  }

  // Slider state
  const [currentSlide, setCurrentSlide] = useState(0)
  
  // City rotation state
  const [currentCityIndex, setCurrentCityIndex] = useState(0)
  
  // Gallery images (1-16)
  const galleryImages = [
    { src: "/images/arvento/1.jpeg", alt: "Deveciler Lojistik 1" },
    { src: "/images/arvento/2.jpeg", alt: "Deveciler Lojistik 2" },
    { src: "/images/arvento/3.jpeg", alt: "Deveciler Lojistik 3" },
    { src: "/images/arvento/4.jpeg", alt: "Deveciler Lojistik 4" },
    { src: "/images/arvento/5.jpeg", alt: "Deveciler Lojistik 5" },
    { src: "/images/arvento/6.jpeg", alt: "Deveciler Lojistik 6" },
    { src: "/images/arvento/7.jpeg", alt: "Deveciler Lojistik 7" },
    { src: "/images/arvento/8.jpeg", alt: "Deveciler Lojistik 8" },
    { src: "/images/arvento/9.jpeg", alt: "Deveciler Lojistik 9" },
    { src: "/images/arvento/10.jpeg", alt: "Deveciler Lojistik 10" },
    { src: "/images/arvento/11.jpeg", alt: "Deveciler Lojistik 11" },
    { src: "/images/arvento/12.png", alt: "Deveciler Lojistik 12" },
    { src: "/images/arvento/13.png", alt: "Deveciler Lojistik 13" },
    { src: "/images/arvento/14.png", alt: "Deveciler Lojistik 14" },
    { src: "/images/arvento/15.png", alt: "Deveciler Lojistik 15" },
    { src: "/images/arvento/16.png", alt: "Deveciler Lojistik 16" }
  ]

  const IMAGES_PER_SLIDE = 4
  const totalSlides = galleryImages.length - IMAGES_PER_SLIDE + 1 // 13 slide için
  
  // Cities for rotation with coordinates (ordered right-to-left as requested)
  // Order: İzmir → İstanbul → Bursa → İzmit → Kütahya → Ankara → Eskişehir → Mersin → Kayseri → Malatya → Elazığ
  const cities = [
    { name: "İzmir", x: 30, y: 26 },
    { name: "İstanbul", x: 46, y: 22 },
    { name: "Bursa", x: 42, y: 32 },
    { name: "İzmit", x: 46, y: 24 },
    { name: "Kütahya", x: 38, y: 36 },
    { name: "Ankara", x: 44, y: 42 },
    { name: "Eskişehir", x: 40, y: 34 },
    { name: "Mersin", x: 50, y: 56 },
    { name: "Kayseri", x: 48, y: 46 },
    { name: "Malatya", x: 56, y: 48 },
    { name: "Elazığ", x: 60, y: 46 }
  ]

  // Auto-slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides)
    }, 4000) // 4 saniye aralıklarla

    return () => clearInterval(timer)
  }, [totalSlides])

  // City rotation effect
  useEffect(() => {
    const cityTimer = setInterval(() => {
      setCurrentCityIndex((prev) => (prev + 1) % cities.length)
    }, 2000) // 2 saniye aralıklarla

    return () => clearInterval(cityTimer)
  }, [cities.length])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }
  
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-end justify-center overflow-hidden pb-40">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="/images/arvento/Anasayfa.png" 
            alt="Deveciler Lojistik Anasayfa"
            className="w-full h-full object-contain sm:object-cover"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/30 via-slate-800/20 to-slate-700/30"></div>
        </div>
        
        {/* Hero Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
          <div className="mb-8">
            <div className="flex flex-col items-center justify-center mb-6">
              <div className="text-2xl md:text-3xl font-bold text-white mb-2 text-left w-full max-w-6xl">
                <div className="flex justify-start">
                  <span className="ml-0">MALATYA</span>
                </div>
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-center">
                <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">DEVECİLER</span>
                <span className="text-white"> LOJİSTİK</span>
              </h1>
            </div>
            <p className="text-xl md:text-2xl mb-4 text-slate-200">
              BİZİMLE 7/24 İLETİŞİME GEÇEBİLİRSİNİZ
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Lojistik Hizmetine Mi İhtiyacınız Var?
            </h2>
          </div>
          
          {/* CTA Button - Teklif Alın */}
          <div className="flex justify-center mb-12">
            <a 
              href="/iletisim"
              className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-12 py-5 rounded-full font-semibold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl inline-block"
            >
              TEKLİF ALIN
            </a>
          </div>
        </div>
              </section>

              {/* Section Title */}
              <section className="py-8 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                  <div className="max-w-6xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                      <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                        NAKLİYE YAPTIĞIMIZ YERLER
                      </span>
                    </h2>
                  </div>
                </div>
              </section>

              {/* City Rotation Section with Map */}
              <section className="py-8 bg-gray-50">
                <div className="container mx-auto px-4 text-center">
                  <div className="max-w-6xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                      
                      {/* Turkey Map with Cities */}
                      <div className="relative mx-auto w-full">
                        <div className="relative">
                          {/* Turkey Map Image */}
                          <img 
                            src="/images/arvento/Türkiye_haritası.png" 
                            alt="Türkiye Haritası" 
                            className="w-full h-[500px] md:h-[600px] object-contain mx-auto"
                          />
                          
                        </div>
                        
                        {/* Current City Display */}
                        <div className="mt-6">
                          <div className="text-3xl md:text-4xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent transition-all duration-500 ease-in-out">
                              {cities[currentCityIndex].name}
                            </span>
                          </div>
                          
                          {/* Progress Dots */}
                          <div className="flex justify-center space-x-2">
                            {cities.map((_, index) => (
                              <div
                                key={index}
                                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                  index === currentCityIndex 
                                    ? 'bg-amber-500 scale-125' 
                                    : 'bg-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        
                        {/* Company Description */}
                        <div className="mt-8 text-center">
                          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
                            <strong>Firmamız; İstanbul, Ankara, İzmir, Bursa, Kütahya, Eskişehir, İzmit, Mersin, Kayseri, Malatya ve Elazığ illerinde güvenilir nakliye hizmetleri sunmaktadır.</strong>
                          </p>
                        </div>
                        
                      </div>
                      
                      {/* SEO Text - Hidden but readable by search engines */}
                      <div className="sr-only">
                        <h3>Nakliye Hizmeti Verdiğimiz Şehirler</h3>
                        <p>Deveciler Lojistik olarak <strong>İzmir, İstanbul, Bursa, İzmit, Kütahya, Ankara, Eskişehir, Mersin, Kayseri, Malatya, Elazığ</strong> şehirlerine nakliye hizmeti veriyoruz. Türkiye genelinde güvenilir lojistik çözümleri sunuyoruz.</p>
                        <p>Malatya merkezli lojistik şirketi olarak, karayolu taşımacılığı, ağır nakliyat, proje taşımacılığı ve vinç hizmetleri konularında uzmanız.</p>
                        <ul>
                          <li>İzmir nakliye hizmeti</li>
                          <li>İstanbul nakliye hizmeti</li>
                          <li>Bursa nakliye hizmeti</li>
                          <li>İzmit nakliye hizmeti</li>
                          <li>Kütahya nakliye hizmeti</li>
                          <li>Ankara nakliye hizmeti</li>
                          <li>Eskişehir nakliye hizmeti</li>
                          <li>Mersin nakliye hizmeti</li>
                          <li>Kayseri nakliye hizmeti</li>
                          <li>Malatya nakliye hizmeti</li>
                          <li>Elazığ nakliye hizmeti</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Gallery Slider Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          {/* Section Title */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              <span className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 bg-clip-text text-transparent">
                HİZMETLERİMİZ
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Profesyonel lojistik hizmetlerimizi görsel olarak keşfedin
            </p>
          </div>

          {/* Slider Container */}
          <div className="relative max-w-6xl mx-auto">
            {/* Main Slider */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <div 
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * (100 / 4)}%)` }}
              >
                {galleryImages.map((image, index) => (
                  <div key={index} className="w-1/4 flex-shrink-0 p-2">
                    <div className="relative group">
                      <img
                        src={image.src}
                        alt={image.alt}
                        className="w-full h-64 md:h-80 object-cover rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = '/globe.svg';
                        }}
                      />
                      <div className="absolute inset-0 bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="Önceki resim"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                aria-label="Sonraki resim"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentSlide
                      ? 'bg-blue-600 scale-125'
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Slide ${index + 1}'e git`}
                />
              ))}
            </div>

            {/* Slide Counter */}
            <div className="text-center mt-4">
              <span className="text-sm text-gray-500">
                {currentSlide + 1} / {totalSlides}
              </span>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Fixed Contact Buttons - Always Visible */}
      <div className="fixed bottom-6 left-6 z-50">
        <button 
          onClick={() => handlePhoneCall('05335112517')}
          className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white p-4 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl"
        >
          <Phone className="w-8 h-8" />
        </button>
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