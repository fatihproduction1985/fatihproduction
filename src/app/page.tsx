'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { 
  Printer, FileText, Scan, BookOpen, Layers, Clock, 
  MapPin, Phone, MessageCircle, Star, CheckCircle, 
  ChevronUp, Menu, X, Zap, DollarSign, Award, Users, 
  BookCopy, PenTool, Pencil, FolderOpen, File, Highlighter,
  ChevronRight, Image as ImageIcon, XCircle, Settings, Edit
} from 'lucide-react'

// Types
interface Service {
  id: string
  title: string
  description: string
  price: string
  iconName: string
  colorFrom: string
  colorTo: string
  order: number
  isActive: boolean
}

interface Product {
  id: string
  name: string
  price: string
  category: string
  iconName: string
  bgColor: string
  iconColor: string
  order: number
  isActive: boolean
}

interface Testimonial {
  id: string
  name: string
  role: string
  avatar: string
  text: string
  rating: number
  order: number
  isActive: boolean
}

interface SiteSettings {
  site_name: string
  site_tagline: string
  whatsapp: string
  whatsapp_link: string
  address: string
  operating_hours: string
  hero_description: string
  about_description: string
}

// Icon mapping
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText, Printer, File, Scan, BookCopy, Layers, DollarSign, 
  PenTool, BookOpen, Pencil, FolderOpen, Highlighter, Users, Award, Clock, Zap
}

// Navigation Component
function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '#tentang', label: 'Tentang' },
    { href: '#layanan', label: 'Layanan' },
    { href: '#produk', label: 'Produk' },
    { href: '#galeri', label: 'Galeri' },
    { href: '#keunggulan', label: 'Keunggulan' },
    { href: '#testimoni', label: 'Testimoni' },
    { href: '#kontak', label: 'Kontak' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb] flex items-center justify-center">
              <Printer className="w-6 h-6 text-white" />
            </div>
            <span className={`font-bold text-lg md:text-xl ${isScrolled ? 'text-[#1e293b]' : 'text-white'}`}>
              <span className="text-[#fbbf24]">Fatih</span>Production
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                className={`font-medium transition-colors hover:text-[#2563eb] ${
                  isScrolled ? 'text-[#64748b]' : 'text-white/90'
                }`}>
                {link.label}
              </a>
            ))}
            <a href="#kontak">
              <Button className="bg-[#fbbf24] hover:bg-[#f59e0b] text-[#1e293b] font-semibold px-6">
                Hubungi Kami
              </Button>
            </a>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-[#1e293b]' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-[#1e293b]' : 'text-white'}`} />
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white rounded-2xl shadow-xl p-4 mb-4 animate-fade-in">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                className="block py-3 text-[#64748b] font-medium hover:text-[#2563eb] transition-colors border-b border-[#f1f5f9] last:border-0"
                onClick={() => setIsMobileMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#kontak" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full mt-4 bg-[#fbbf24] hover:bg-[#f59e0b] text-[#1e293b] font-semibold">
                Hubungi Kami
              </Button>
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}

// Hero Section
function HeroSection({ settings }: { settings: SiteSettings }) {
  return (
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#fbbf24] rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left order-2 lg:order-1">
            <Badge className="mb-6 bg-white/20 text-white border-white/30 px-4 py-2 text-sm font-medium">
              <Zap className="w-4 h-4 mr-2" />
              Layanan Cepat & Berkualitas
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              {settings.site_tagline.split(' ').slice(0, 2).join(' ')}
              <span className="block text-[#fbbf24]">{settings.site_tagline.split(' ').slice(2).join(' ')}</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-white/90 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              {settings.hero_description}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#kontak">
                <Button size="lg" className="bg-[#fbbf24] hover:bg-[#f59e0b] text-[#1e293b] font-bold px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Pesan Sekarang
                </Button>
              </a>
              <a href="#produk">
                <Button size="lg" variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-[#2563eb] font-semibold px-8 py-6 text-lg rounded-xl backdrop-blur-sm">
                  Lihat Produk
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
              {[
                { number: '10K+', label: 'Pelanggan Puas' },
                { number: '50K+', label: 'Dokumen Dicetak' },
                { number: '5+', label: 'Tahun Pengalaman' },
                { number: '100+', label: 'Produk ATK' },
              ].map((stat, index) => (
                <div key={index} className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.number}</div>
                  <div className="text-white/70 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#fbbf24]/20 rounded-full blur-3xl"></div>
              <div className="relative z-10">
                <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl bg-white/10 backdrop-blur-sm">
                  <img src="/brand-ambassador.png" alt="FatihProduction" className="w-full h-full object-cover" />
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white text-[#1e293b] px-6 py-3 rounded-full shadow-xl flex items-center gap-2">
                  <Star className="w-5 h-5 fill-[#fbbf24] text-[#fbbf24]" />
                  <span className="font-bold">Fatih Production</span>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#fbbf24] rounded-2xl flex items-center justify-center shadow-lg animate-float">
                <Printer className="w-8 h-8 text-white" />
              </div>
              <div className="absolute top-1/4 -left-8 w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <FileText className="w-7 h-7 text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}

// Services Section
function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section id="layanan" className="py-20 md:py-28 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#dbeafe] text-[#2563eb] px-4 py-1">Layanan Kami</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e293b] mb-4">
            Layanan <span className="text-[#2563eb]">Fotocopy</span> Lengkap
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Kami menyediakan berbagai layanan fotocopy dan percetakan untuk memenuhi kebutuhan Anda
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-8">
          {services.filter(s => s.isActive).map((service, index) => {
            const IconComponent = iconMap[service.iconName] || FileText
            return (
              <Card key={service.id} className="h-full bg-white border-0 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-visible card-hover pt-12 relative">
                <CardContent className="p-6 text-center">
                  <div className={`absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-r from-[${service.colorFrom}] to-[${service.colorTo}] rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300`}
                    style={{ background: `linear-gradient(135deg, ${service.colorFrom}, ${service.colorTo})` }}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1e293b] mt-6 mb-3">{service.title}</h3>
                  <p className="text-[#64748b] mb-4 leading-relaxed text-sm">{service.description}</p>
                  <div className="flex flex-col items-center gap-3">
                    <span className="text-[#2563eb] font-bold text-lg">{service.price}</span>
                    <Badge className="bg-[#fef3c7] text-[#92400e] hover:bg-[#fef3c7]">Populer</Badge>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}

// Products Section
function ProductsSection({ products }: { products: Product[] }) {
  const productIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    BookOpen, PenTool, Pencil, FolderOpen, File, Layers, Highlighter
  }

  return (
    <section id="produk" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#fef3c7] text-[#92400e] px-4 py-1">Produk ATK</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e293b] mb-4">
            Produk <span className="text-[#fbbf24]">ATK</span> Lengkap
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Tersedia berbagai macam alat tulis kantor dengan kualitas terbaik dan harga bersahabat
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.filter(p => p.isActive).map((product) => {
            const IconComponent = productIconMap[product.iconName] || BookOpen
            return (
              <Card key={product.id} className="h-full bg-white border border-[#e2e8f0] hover:border-[#2563eb] hover:shadow-xl transition-all duration-300 card-hover overflow-hidden">
                <CardContent className="p-6 text-center">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-4`}
                    style={{ backgroundColor: product.bgColor }}>
                    <IconComponent className="w-10 h-10" style={{ color: product.iconColor }} />
                  </div>
                  <Badge className="mb-2 bg-[#f1f5f9] text-[#64748b] text-xs">{product.category}</Badge>
                  <h3 className="font-bold text-[#1e293b] text-lg mb-2">{product.name}</h3>
                  <p className="text-[#2563eb] font-semibold">{product.price}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center mt-12">
          <p className="text-[#64748b] mb-4">Dan masih banyak produk ATK lainnya...</p>
          <a href="#kontak">
            <Button className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold px-8 py-6 text-lg rounded-xl">
              <MessageCircle className="w-5 h-5 mr-2" />
              Tanya Ketersediaan Produk
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}

// Gallery Section
function GallerySection() {
  const galleryImages = [
    { src: '/640213308_122166321716675890_210201831041918707_n.jpg', alt: 'Gallery 1', category: 'Produk' },
    { src: '/641245534_122205001826758463_3825658556424829848_n.jpg', alt: 'Gallery 2', category: 'Layanan' },
    { src: '/641343320_122204996828758463_3838871537657726268_n.jpg', alt: 'Gallery 3', category: 'Produk' },
    { src: '/641367119_122204933426758463_358708826651559917_n.jpg', alt: 'Gallery 4', category: 'Layanan' },
    { src: '/641372283_122205232928758463_5610495808143158550_n.jpg', alt: 'Gallery 5', category: 'Produk' },
    { src: '/643771109_122205710678758463_956102265916882877_n.jpg', alt: 'Gallery 6', category: 'Team' },
    { src: '/643804303_122205711830758463_5708594398379250824_n.jpg', alt: 'Gallery 7', category: 'Layanan' },
    { src: '/644203332_122206247060758463_3032305228758437236_n.jpg', alt: 'Gallery 8', category: 'Produk' },
  ]
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <section id="galeri" className="py-20 md:py-28 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#dbeafe] text-[#2563eb] px-4 py-1">Galeri</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e293b] mb-4">
            Galeri <span className="text-[#2563eb]">Foto</span>
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Lihat dokumentasi kegiatan dan produk kami
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <div key={index} className="group relative aspect-square overflow-hidden rounded-2xl cursor-pointer"
              onClick={() => setSelectedImage(image.src)}>
              <img src={image.src} alt={image.alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1e293b]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <Badge className="bg-[#2563eb] text-white w-fit text-xs mb-2">{image.category}</Badge>
                <p className="text-white font-semibold">{image.alt}</p>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg">
                <ImageIcon className="w-6 h-6 text-[#2563eb]" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}>
          <button className="absolute top-4 right-4 text-white hover:text-[#fbbf24] transition-colors"
            onClick={() => setSelectedImage(null)}>
            <XCircle className="w-10 h-10" />
          </button>
          <img src={selectedImage} alt="Gallery Image" className="max-w-full max-h-[90vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  )
}

// Advantages Section
function AdvantagesSection() {
  const advantages = [
    { icon: <Printer className="w-8 h-8" />, title: 'Mesin Fotocopy Modern', description: 'Menggunakan mesin fotocopy terbaru dengan teknologi canggih untuk hasil cetak yang tajam dan jernih.', highlight: 'Canon & Xerox' },
    { icon: <Zap className="w-8 h-8" />, title: 'Proses Cepat', description: 'Layanan kilat untuk kebutuhan mendesak. Fotocopy ratusan lembar dalam hitungan menit.', highlight: 'Waktu Tunggu Minimal' },
    { icon: <DollarSign className="w-8 h-8" />, title: 'Harga Terjangkau', description: 'Harga kompetitif dan transparan tanpa biaya tersembunyi. Cocok untuk kantong pelajar dan mahasiswa.', highlight: 'Harga Bersahabat' },
    { icon: <MapPin className="w-8 h-8" />, title: 'Lokasi Strategis', description: 'Berlokasi di pusat kota, mudah dijangkau dengan berbagai moda transportasi.', highlight: 'Akses Mudah' },
  ]

  return (
    <section id="keunggulan" className="py-20 md:py-28 bg-gradient-to-br from-[#2563eb] to-[#1e40af] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#fbbf24] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-white/20 text-white px-4 py-1 border border-white/30">Keunggulan Kami</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Mengapa Memilih <span className="text-[#fbbf24]">FatihProduction</span>?
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Kami berkomitmen memberikan layanan terbaik dengan berbagai keunggulan
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {advantages.map((advantage, index) => (
            <Card key={index} className="h-full bg-white/10 backdrop-blur-sm border border-white/20 text-white card-hover">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-[#fbbf24] rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#1e293b]">{advantage.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{advantage.title}</h3>
                <p className="text-white/70 text-sm mb-3 leading-relaxed">{advantage.description}</p>
                <Badge className="bg-[#fbbf24] text-[#1e293b] font-semibold">{advantage.highlight}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section id="testimoni" className="py-20 md:py-28 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#dbeafe] text-[#2563eb] px-4 py-1">Testimoni</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e293b] mb-4">
            Apa Kata <span className="text-[#2563eb]">Pelanggan</span> Kami?
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Kepuasan pelanggan adalah prioritas utama kami
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.filter(t => t.isActive).map((testimonial) => (
            <Card key={testimonial.id} className="h-full bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#fbbf24] text-[#fbbf24]" />
                  ))}
                </div>
                <p className="text-[#475569] mb-6 leading-relaxed italic">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12 bg-[#2563eb]">
                    <AvatarFallback className="bg-[#2563eb] text-white font-bold">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-bold text-[#1e293b]">{testimonial.name}</div>
                    <div className="text-sm text-[#64748b]">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section
function ContactSection({ settings }: { settings: SiteSettings }) {
  return (
    <section id="kontak" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-[#dbeafe] text-[#2563eb] px-4 py-1">Hubungi Kami</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1e293b] mb-4">
            Siap Melayani <span className="text-[#2563eb]">Kebutuhan</span> Anda
          </h2>
          <p className="text-lg text-[#64748b] max-w-2xl mx-auto">
            Hubungi kami untuk informasi lebih lanjut atau langsung kunjungi toko kami
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#10b981] rounded-xl flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-[#1e293b] mb-1">Telepon / WhatsApp</h4>
                <a href={settings.whatsapp_link} target="_blank" className="text-[#2563eb] hover:underline">
                  {settings.whatsapp}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#2563eb] rounded-xl flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-[#1e293b] mb-1">Alamat</h4>
                <p className="text-[#64748b]">{settings.address}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-[#f97316] rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-[#1e293b] mb-1">Jam Operasional</h4>
                <p className="text-[#64748b]">{settings.operating_hours}</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.4741854844434!2d110.62338387476847!3d-7.484862992528039!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a85d8b5f6f4f1%3A0x6f6f6f6f6f6f6f6f!2sJl.%20RA.%20Kartini%2C%20Sindon%2C%20Ngemplak%2C%20Boyolali!5e0!3m2!1sid!2sid!4v1699999999999!5m2!1sid!2sid" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

// Partner Links Section
function PartnerLinksSection() {
  return (
    <section className="py-12 bg-gradient-to-r from-[#1e293b] to-[#334155]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">Partner Layanan Kami</h2>
          <p className="text-white/70">Kunjungi layanan partner kami lainnya</p>
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://pembuatwebsite.biz.id" target="_blank" 
            className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-[#3b82f6] to-[#1d4ed8] rounded-xl text-white font-semibold hover:shadow-xl hover:-translate-y-1 transition-all">
            <Settings className="w-6 h-6" />
            Jasa Pembuatan Website & Toko Online
          </a>
          <a href="https://pembuatwebsite.biz.id/fc" target="_blank"
            className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-[#10b981] to-[#059669] rounded-xl text-white font-semibold hover:shadow-xl hover:-translate-y-1 transition-all">
            <Printer className="w-6 h-6" />
            Jasa FotoCopy & Stationary
          </a>
          <a href="https://pembuatwebsite.biz.id/sablon" target="_blank"
            className="flex items-center gap-3 px-6 py-4 bg-gradient-to-r from-[#f59e0b] to-[#d97706] rounded-xl text-white font-semibold hover:shadow-xl hover:-translate-y-1 transition-all">
            <Layers className="w-6 h-6" />
            Jasa Sablon & Konveksi
          </a>
        </div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="bg-[#0f172a] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb] flex items-center justify-center">
              <Printer className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl">
              <span className="text-[#fbbf24]">Fatih</span>Production
            </span>
          </div>
          <p className="text-white/60 text-sm">
            © 2024 FatihProduction FotoCopy Center & ATK. All rights reserved.
          </p>
          <a href="/admin" className="text-white/40 hover:text-white text-sm flex items-center gap-1">
            <Edit className="w-4 h-4" />
            Admin
          </a>
        </div>
      </div>
    </footer>
  )
}

// Back to Top Button
function BackToTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShow(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  if (!show) return null

  return (
    <button onClick={scrollToTop}
      className="fixed bottom-8 right-8 w-12 h-12 bg-[#2563eb] hover:bg-[#1d4ed8] text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:shadow-xl z-40">
      <ChevronUp className="w-6 h-6" />
    </button>
  )
}

// Main Page
export default function HomePage() {
  const [services, setServices] = useState<Service[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [settings, setSettings] = useState<SiteSettings>({
    site_name: 'FatihProduction FotoCopy Center & ATK',
    site_tagline: 'Solusi Fotocopy & ATK Terlengkap',
    whatsapp: '+62 882-2162-0003',
    whatsapp_link: 'https://wa.me/6288221620003',
    address: 'Jl. RA. Kartini, Sindon RT/RW : 001/001, Sindon, Ngemplak, Boyolali',
    operating_hours: 'Senin - Minggu: 08.00 - 22.00 WIB',
    hero_description: 'Cepat, Murah, dan Berkualitas untuk Pelajar, Mahasiswa, dan Kantor.',
    about_description: '',
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, productsRes, testimonialsRes, settingsRes] = await Promise.all([
          fetch('/api/services'),
          fetch('/api/products'),
          fetch('/api/testimonials'),
          fetch('/api/settings'),
        ])

        const [servicesData, productsData, testimonialsData, settingsData] = await Promise.all([
          servicesRes.json(),
          productsRes.json(),
          testimonialsRes.json(),
          settingsRes.json(),
        ])

        setServices(servicesData)
        setProducts(productsData)
        setTestimonials(testimonialsData)
        setSettings(settingsData)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#2563eb] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#64748b]">Memuat...</p>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />
      <HeroSection settings={settings} />
      <div id="tentang" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gradient-to-br from-[#2563eb] to-[#1d4ed8] rounded-3xl p-8 md:p-12 text-white">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: <Clock className="w-10 h-10 text-[#fbbf24]" />, title: 'Cepat', desc: 'Proses Kilat' },
                  { icon: <DollarSign className="w-10 h-10 text-[#fbbf24]" />, title: 'Murah', desc: 'Harga Bersahabat' },
                  { icon: <Award className="w-10 h-10 text-[#fbbf24]" />, title: 'Berkualitas', desc: 'Hasil Terbaik' },
                  { icon: <Users className="w-10 h-10 text-[#fbbf24]" />, title: 'Ramah', desc: 'Pelayanan Prima' },
                ].map((item, i) => (
                  <div key={i} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                    <div className="flex justify-center mb-3">{item.icon}</div>
                    <div className="font-bold text-xl">{item.title}</div>
                    <div className="text-white/70 text-sm">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <Badge className="mb-4 bg-[#dbeafe] text-[#2563eb] px-4 py-1">Tentang Kami</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b] mb-6">
                Layanan Fotocopy & ATK <span className="text-[#2563eb]">Terpercaya</span>
              </h2>
              <p className="text-lg text-[#64748b] mb-6 leading-relaxed">
                {settings.about_description}
              </p>
              <div className="space-y-3">
                {['Mesin fotocopy modern dengan hasil tajam dan jernih', 'Tersedia berbagai jenis kertas berkualitas', 'Harga kompetitif dan transparan', 'Pelayanan ramah dan profesional'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2563eb]" />
                    <span className="text-[#475569]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <ServicesSection services={services} />
      <ProductsSection products={products} />
      <GallerySection />
      <AdvantagesSection />
      <TestimonialsSection testimonials={testimonials} />
      <ContactSection settings={settings} />
      <PartnerLinksSection />
      <Footer />
      <BackToTop />
    </main>
  )
}
