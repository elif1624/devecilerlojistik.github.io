import Link from 'next/link'
import { Truck, Globe, MapPin, Wrench, ArrowRight } from 'lucide-react'

const ServicesSection = () => {
  const services = [
    {
      icon: Truck,
      title: "Proje Taşımacılığı",
      description: "Büyük ölçekli endüstriyel projeler için özel taşımacılık çözümleri. Fabrika ekipmanları, makineler ve özel yükler için profesyonel hizmet.",
      features: ["Endüstriyel ekipman taşımacılığı", "Proje bazlı çözümler", "Uzman ekip"],
      href: "/hizmetler/proje-tasimaciligi",
      color: "blue"
    },
    {
      icon: Globe,
      title: "Ağır Nakliyat",
      description: "Ağır ve büyük boyutlu yükler için özel ekipmanlarımızla güvenli ve profesyonel nakliyat hizmeti.",
      features: ["Ağır yük taşımacılığı", "Özel ekipmanlar", "Güvenli nakliyat"],
      href: "/hizmetler/agir-nakliyat",
      color: "green"
    },
    {
      icon: MapPin,
      title: "Karayolu Taşımacılığı",
      description: "Türkiye genelinde ve uluslararası karayolu taşımacılığı hizmetleri. Hızlı ve güvenli teslimat.",
      features: ["Ulusal taşımacılık", "Uluslararası taşımacılık", "Hızlı teslimat"],
      href: "/hizmetler/karayolu-tasimaciligi",
      color: "orange"
    },
    {
      icon: Wrench,
      title: "Vinç ve Kaydırma Hizmeti",
      description: "Profesyonel vinç ve kaydırma hizmetleri. Ağır yüklerin güvenli şekilde yüklenmesi ve boşaltılması.",
      features: ["Vinç hizmeti", "Kaydırma işlemleri", "Güvenli operasyon"],
      href: "/hizmetler/vinc-hizmeti",
      color: "red"
    }
  ]

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-50 border-blue-200 text-blue-600 hover:bg-blue-100",
      green: "bg-green-50 border-green-200 text-green-600 hover:bg-green-100",
      orange: "bg-orange-50 border-orange-200 text-orange-600 hover:bg-orange-100",
      red: "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
    }
    return colors[color as keyof typeof colors] || colors.blue
  }

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Hizmetlerimiz
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            40 yıllık deneyimimizle, lojistik ve taşımacılık alanında kapsamlı çözümler sunuyoruz. 
            Her proje için özel çözümler geliştiriyoruz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              {/* Service Icon */}
              <div className="p-8 pb-6">
                <div className={`w-16 h-16 rounded-lg border-2 ${getColorClasses(service.color)} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8" />
                </div>
                
                {/* Service Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                {/* Service Description */}
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                {/* Service Features */}
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* CTA Link */}
                <Link
                  href={service.href}
                  className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-200 group/link"
                >
                  Detayları Görün
                  <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Projeniz İçin Özel Çözüm Arıyor musunuz?
            </h3>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Uzman ekibimiz, projenizin ihtiyaçlarına özel çözümler geliştirmek için hazır. 
              Hemen iletişime geçin, size en uygun teklifi sunalım.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/iletisim"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
              >
                Teklif Alın
              </Link>
              <Link
                href="/referanslar"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors duration-200"
              >
                Referanslarımızı İnceleyin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServicesSection 