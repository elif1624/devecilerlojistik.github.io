'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { ArrowLeft, Phone, Mail } from 'lucide-react'
import Link from 'next/link'

export default function ReferanslarPage() {
  const references = [
    { name: "BABACAN", logo: "/logos/bcn.png" },
    { name: "MALATYA KUMAŞ", logo: "/logos/Malatya_Kumaş.png" },
    { name: "MAHMUT TEKSTİL", logo: "/logos/mahmut.png" },
    { name: "ILSAN TEKSTİL", logo: "/logos/ilsan-tekstil.png" },
    { name: "PENYE MODA", logo: "/logos/penye-moda.png" },
    { name: "YAKA TEKSTİL", logo: "/logos/yaka.png" },
    { name: "KORTEKS", logo: "/logos/korteks.png" },
    { name: "KARESİ", logo: "/logos/karesi.png" },
    { name: "SERAY TEKSTİL", logo: "/logos/seray-tekstil.png" },
    { name: "GÜNAY MAKİNA", logo: "/logos/günay.png" },
    { name: "PENTEKS", logo: "/logos/penteks.png" },
    { name: "SAHINTURK", logo: "/logos/SahinTurk.png" },
    { name: "SERENA", logo: "/logos/serena.png" },
    { name: "BİSER", logo: "/logos/biser.png" }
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
              REFERANSLARIMIZ
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
            Yıllardır güvenle hizmet verdiğimiz, sektörde önde gelen firmaların 
            <span className="font-bold text-blue-600"> güvenilir lojistik ortağıyız</span>
          </p>
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            <strong>Deveci Lojistik, Türkiye'nin farklı bölgelerinde faaliyet göstermekte olup özellikle İstanbul, Ankara, İzmir, Bursa, Kütahya, Eskişehir, İzmit, Mersin, Kayseri, Malatya ve Elazığ illerinde nakliye çözümleriyle müşterilerine ulaşmaktadır.</strong>
          </p>
        </div>

        {/* Logos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {references.map((ref, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-12 flex items-center justify-center h-48 border border-gray-200 group hover:border-blue-300"
            >
              <img 
                src={ref.logo} 
                alt={`${ref.name} Logo`}
                className="h-36 w-auto object-contain transition-all duration-300 group-hover:scale-125"
                onError={(e) => {
                  // Fallback to text if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<div class="text-lg font-bold text-gray-600 text-center">${ref.name}</div>`;
                  }
                }}
              />
            </div>
          ))}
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
          href="mailto:info@devecilerlojistik.com.tr?subject=Deveciler Lojistik - İletişim&body=Merhaba,%0D%0A%0D%0ABilgi almak istiyorum.%0D%0A%0D%0ASaygılarımla,"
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
