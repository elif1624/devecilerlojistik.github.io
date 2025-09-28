'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, Truck, Globe, Clock, Shield } from 'lucide-react'

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "40 Yıllık Deneyim",
      subtitle: "Profesyonel Taşımacılık ve Lojistik",
      description: "Türkiye'nin önde gelen lojistik firması olarak, proje taşımacılığı ve ağır nakliyat alanlarında uzmanlaşmış ekibimizle hizmetinizdeyiz.",
      image: "/images/hero-1.jpg",
      cta: "Hizmetlerimizi Keşfedin"
    },
    {
      title: "Dünya Çapında Hizmet",
      subtitle: "Uluslararası Lojistik Çözümleri",
      description: "İhtiyaçlarınıza en uygun çözümlerle dünya çapında hizmet vermekteyiz. Güvenilir ve hızlı teslimat garantisi.",
      image: "/images/hero-2.jpg",
      cta: "Referanslarımızı İnceleyin"
    },
    {
      title: "Modern Ekipman",
      subtitle: "En Son Teknoloji",
      description: "3 Aks Platform Treyler, 4 Aks Special Megamax, 6 Aks Semi Treyler ve Hydraulic Treyler ile profesyonel hizmet.",
      image: "/images/hero-3.jpg",
      cta: "Ekipmanlarımızı Görün"
    }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [slides.length])

  const features = [
    {
      icon: Truck,
      title: "Proje Taşımacılığı",
      description: "Büyük ölçekli projeler için özel çözümler"
    },
    {
      icon: Globe,
      title: "Uluslararası Hizmet",
      description: "Dünya çapında lojistik çözümleri"
    },
    {
      icon: Clock,
      title: "Hızlı Teslimat",
      description: "Zamanında ve güvenli teslimat garantisi"
    },
    {
      icon: Shield,
      title: "Güvenli Taşımacılık",
      description: "Sigortalı ve güvenli nakliyat hizmeti"
    }
  ]

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background Slider */}
      <div className="absolute inset-0 overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-gray-900/60"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-800 to-gray-900"></div>
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-white">
            <div className="mb-6">
              <span className="inline-block bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-4">
                40. Yıl
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                {slides[currentSlide].title}
              </h1>
              <h2 className="text-2xl md:text-3xl text-blue-300 mb-6">
                {slides[currentSlide].subtitle}
              </h2>
              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                {slides[currentSlide].description}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/hizmetler"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center group"
              >
                {slides[currentSlide].cta}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/iletisim"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-colors duration-200 text-center"
              >
                Teklif Alın
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">40+</div>
                <div className="text-sm text-gray-300">Yıllık Deneyim</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">1000+</div>
                <div className="text-sm text-gray-300">Tamamlanan Proje</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">50+</div>
                <div className="text-sm text-gray-300">Ülke</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400">24/7</div>
                <div className="text-sm text-gray-300">Hizmet</div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-colors duration-200"
                >
                  <feature.icon className="w-12 h-12 text-blue-400 mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-200 text-sm">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors duration-200 ${
              index === currentSlide ? 'bg-blue-400' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroSection 