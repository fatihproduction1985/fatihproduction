import { PrismaClient } from '@prisma/client'
import * as bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create default admin
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.admin.upsert({
    where: { email: 'admin@fatihproduction.com' },
    update: {},
    create: {
      email: 'admin@fatihproduction.com',
      password: hashedPassword,
      name: 'Admin FatihProduction',
    },
  })
  console.log('Created admin:', admin.email)

  // Create services
  const services = [
    { title: 'Fotocopy Hitam Putih', description: 'Cetak dokumen hitam putih dengan kualitas tajam dan harga terjangkau per lembar.', price: 'Mulai Rp 300/lembar', iconName: 'FileText', colorFrom: '#2563eb', colorTo: '#1d4ed8', order: 1 },
    { title: 'Fotocopy Warna', description: 'Cetak dokumen berwarna dengan hasil yang tajam dan warna yang akurat.', price: 'Mulai Rp 1000/lembar', iconName: 'Printer', colorFrom: '#f97316', colorTo: '#ea580c', order: 2 },
    { title: 'Print Dokumen', description: 'Layanan print dokumen dari file digital dengan berbagai ukuran kertas.', price: 'Mulai Rp 1000/lembar', iconName: 'File', colorFrom: '#10b981', colorTo: '#059669', order: 3 },
    { title: 'Scan Dokumen', description: 'Scan dokumen fisik ke format digital dengan resolusi tinggi.', price: 'Mulai Rp 1000/lembar', iconName: 'Scan', colorFrom: '#8b5cf6', colorTo: '#7c3aed', order: 4 },
    { title: 'Jilid Makalah/Artikel', description: 'Jilid dokumen dengan berbagai pilihan cover dan binding yang rapi.', price: 'Mulai Rp 5.000', iconName: 'BookCopy', colorFrom: '#ec4899', colorTo: '#db2777', order: 5 },
    { title: 'Laminating/Press', description: 'Laminating dokumen untuk perlindungan dan tampilan yang lebih profesional.', price: 'Mulai Rp 5.000', iconName: 'Layers', colorFrom: '#06b6d4', colorTo: '#0891b2', order: 6 },
    { title: 'Pulsa/Token/E-Wallet', description: 'Layanan isi ulang pulsa, token listrik, top up e-wallet, dan berbagai pembayaran lainnya.', price: 'Mulai Rp 1.000', iconName: 'DollarSign', colorFrom: '#0ea5e9', colorTo: '#0284c7', order: 7 },
    { title: 'Jasa Ketik', description: 'Jasa pengetikan dokumen, makalah, skripsi, dan berbagai naskah lainnya.', price: 'Mulai Rp 5.000/halaman', iconName: 'PenTool', colorFrom: '#f43f5e', colorTo: '#e11d48', order: 8 },
    { title: 'Jasa Desain', description: 'Jasa desain grafis untuk poster, brosur, kartu nama, dan keperluan lainnya.', price: 'Mulai Rp 15.000', iconName: 'FileText', colorFrom: '#a855f7', colorTo: '#9333ea', order: 9 },
    { title: 'Jasa Cari Artikel', description: 'Jasa pencarian artikel ilmiah, jurnal, dan referensi untuk kebutuhan akademik.', price: 'Mulai Rp 500/lembar', iconName: 'BookOpen', colorFrom: '#14b8a6', colorTo: '#0d9488', order: 10 },
  ]

  for (const service of services) {
    await prisma.service.upsert({
      where: { title: service.title },
      update: service,
      create: service,
    })
  }
  console.log('Created', services.length, 'services')

  // Create products
  const products = [
    { name: 'Buku Tulis', price: 'Rp 5.000 - 15.000', category: 'Buku', iconName: 'BookOpen', bgColor: '#dbeafe', iconColor: '#2563eb', order: 1 },
    { name: 'Pulpen', price: 'Rp 2.000 - 10.000', category: 'Alat Tulis', iconName: 'PenTool', bgColor: '#fef3c7', iconColor: '#d97706', order: 2 },
    { name: 'Pensil', price: 'Rp 1.500 - 8.000', category: 'Alat Tulis', iconName: 'Pencil', bgColor: '#dcfce7', iconColor: '#16a34a', order: 3 },
    { name: 'Map Plastik', price: 'Rp 2.000 - 5.000', category: 'Perlengkapan', iconName: 'FolderOpen', bgColor: '#fce7f3', iconColor: '#db2777', order: 4 },
    { name: 'Kertas A4/F4', price: 'Rp 40.000/rim', category: 'Kertas', iconName: 'File', bgColor: '#e0e7ff', iconColor: '#4f46e5', order: 5 },
    { name: 'Stapler', price: 'Rp 10.000 - 50.000', category: 'Alat Kantor', iconName: 'Layers', bgColor: '#cffafe', iconColor: '#0891b2', order: 6 },
    { name: 'Highlighter', price: 'Rp 3.000 - 8.000', category: 'Alat Tulis', iconName: 'Highlighter', bgColor: '#fef08a', iconColor: '#ca8a04', order: 7 },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { name: product.name },
      update: product,
      create: product,
    })
  }
  console.log('Created', products.length, 'products')

  // Create testimonials
  const testimonials = [
    { name: 'Ahmad Rizky', role: 'Mahasiswa S1 Teknik', avatar: 'AR', text: 'Tempat fotocopy favorit saya! Harganya murah, hasilnya jernih, dan pelayanannya ramah. Sangat membantu untuk ngejilid skripsi.', rating: 5, order: 1 },
    { name: 'Siti Nurhaliza', role: 'Guru SMA', avatar: 'SN', text: 'Sudah langganan di sini untuk fotocopy soal-soal ujian. Proses cepat dan hasilnya selalu memuaskan. Recommended banget!', rating: 5, order: 2 },
    { name: 'Budi Santoso', role: 'Pegawai Kantoran', avatar: 'BS', text: 'Layanan print dan scan sangat memuaskan. Dokumen penting kantor selalu dihandle dengan baik. Harga juga sangat bersaing.', rating: 5, order: 3 },
    { name: 'Dewi Kusuma', role: 'Pelajar SMA', avatar: 'DK', text: 'Tempat langganan beli ATK. Lengkap dan murah! Pulpen, buku, kertas semuanya ada. Lokasinya juga strategis dekat sekolah.', rating: 5, order: 4 },
    { name: 'Hendra Wijaya', role: 'Mahasiswa S2', avatar: 'HW', text: 'Jilid skripsi hasilnya rapi dan profesional. Cover-nya juga bagus. Prosesnya cepat, gak perlu nunggu lama.', rating: 5, order: 5 },
    { name: 'Ratna Dewi', role: 'Ibu Rumah Tangga', avatar: 'RD', text: 'Suka fotocopy di sini karena hasilnya bersih dan harga terjangkau. Pelayanannya juga sabar dan ramah. Top!', rating: 5, order: 6 },
    { name: 'Ibu Siti Aminah', role: 'Guru TK Assyiyah Sindon', avatar: 'SA', text: 'Tempat fotocopy langganan kami untuk keperluan administrasi sekolah. Harga sangat terjangkau dan hasilnya selalu memuaskan.', rating: 5, order: 7 },
    { name: 'Ibu Nur Hasanah', role: 'Guru TK Assyiyah Sindon', avatar: 'NH', text: 'Pelayanan sangat ramah dan cepat. Sering fotocopy lembar kerja anak-anak TK di sini. Hasilnya rapi dan bersih!', rating: 5, order: 8 },
    { name: 'Ibu Fatimah', role: 'Guru TK Assyiyah Sindon', avatar: 'FT', text: 'Sudah langganan lama di FatihProduction. Selalu puas dengan hasil cetakannya. Harga bersahabat untuk guru seperti kami.', rating: 5, order: 9 },
  ]

  for (const testimonial of testimonials) {
    await prisma.testimonial.upsert({
      where: { name: testimonial.name },
      update: testimonial,
      create: testimonial,
    })
  }
  console.log('Created', testimonials.length, 'testimonials')

  // Create site settings
  const settings = [
    { key: 'site_name', value: 'FatihProduction FotoCopy Center & ATK', description: 'Nama website' },
    { key: 'site_tagline', value: 'Solusi Fotocopy & ATK Terlengkap', description: 'Tagline website' },
    { key: 'whatsapp', value: '+62 882-2162-0003', description: 'Nomor WhatsApp' },
    { key: 'whatsapp_link', value: 'https://wa.me/6288221620003', description: 'Link WhatsApp' },
    { key: 'address', value: 'Jl. RA. Kartini, Sindon RT/RW : 001/001, Sindon, Ngemplak, Boyolali', description: 'Alamat' },
    { key: 'operating_hours', value: 'Senin - Minggu: 08.00 - 22.00 WIB', description: 'Jam operasional' },
    { key: 'hero_description', value: 'Cepat, Murah, dan Berkualitas untuk Pelajar, Mahasiswa, dan Kantor. Kami hadir untuk memenuhi semua kebutuhan cetak dan ATK Anda.', description: 'Deskripsi hero' },
    { key: 'about_description', value: 'FatihProduction FotoCopy Center & ATK hadir sebagai solusi lengkap untuk kebutuhan fotocopy dan alat tulis kantor Anda. Dengan pengalaman lebih dari 5 tahun, kami telah melayani ribuan pelanggan dengan pelayanan yang cepat, harga terjangkau, dan hasil cetak berkualitas tinggi.', description: 'Deskripsi tentang kami' },
  ]

  for (const setting of settings) {
    await prisma.siteSettings.upsert({
      where: { key: setting.key },
      update: setting,
      create: setting,
    })
  }
  console.log('Created', settings.length, 'site settings')

  console.log('\n✅ Seed completed!')
  console.log('🔐 Admin login: admin@fatihproduction.com / admin123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
