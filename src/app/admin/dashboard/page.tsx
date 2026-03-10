'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Printer, LogOut, Save, Plus, Trash2, Edit, 
  Settings, FileText, Package, Users, Loader2, Check
} from 'lucide-react'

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

interface Settings {
  site_name: string
  site_tagline: string
  whatsapp: string
  whatsapp_link: string
  address: string
  operating_hours: string
  hero_description: string
  about_description: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState('services')
  
  // Data states
  const [services, setServices] = useState<Service[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [settings, setSettings] = useState<Settings>({
    site_name: '',
    site_tagline: '',
    whatsapp: '',
    whatsapp_link: '',
    address: '',
    operating_hours: '',
    hero_description: '',
    about_description: '',
  })

  // Edit states
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null)

  // Check authentication and load data
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('/api/auth/session')
        const data = await response.json()

        if (!data.authenticated) {
          router.push('/admin')
          return
        }

        // Load all data
        await Promise.all([loadServices(), loadProducts(), loadTestimonials(), loadSettings()])
        setLoading(false)
      } catch {
        router.push('/admin')
      }
    }

    checkAuth()
  }, [router])

  const loadServices = async () => {
    const response = await fetch('/api/services')
    const data = await response.json()
    setServices(data)
  }

  const loadProducts = async () => {
    const response = await fetch('/api/products')
    const data = await response.json()
    setProducts(data)
  }

  const loadTestimonials = async () => {
    const response = await fetch('/api/testimonials')
    const data = await response.json()
    setTestimonials(data)
  }

  const loadSettings = async () => {
    const response = await fetch('/api/settings')
    const data = await response.json()
    setSettings(data)
  }

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin')
  }

  // Save handlers
  const saveService = async (service: Service) => {
    setSaving(true)
    try {
      await fetch('/api/services', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(service),
      })
      await loadServices()
      setEditingService(null)
    } catch (error) {
      console.error('Save error:', error)
    }
    setSaving(false)
  }

  const saveProduct = async (product: Product) => {
    setSaving(true)
    try {
      await fetch('/api/products', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      })
      await loadProducts()
      setEditingProduct(null)
    } catch (error) {
      console.error('Save error:', error)
    }
    setSaving(false)
  }

  const saveTestimonial = async (testimonial: Testimonial) => {
    setSaving(true)
    try {
      await fetch('/api/testimonials', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testimonial),
      })
      await loadTestimonials()
      setEditingTestimonial(null)
    } catch (error) {
      console.error('Save error:', error)
    }
    setSaving(false)
  }

  const saveSettings = async () => {
    setSaving(true)
    try {
      await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      })
      alert('Pengaturan berhasil disimpan!')
    } catch (error) {
      console.error('Save error:', error)
    }
    setSaving(false)
  }

  const deleteService = async (id: string) => {
    if (!confirm('Yakin ingin menghapus layanan ini?')) return
    await fetch(`/api/services?id=${id}`, { method: 'DELETE' })
    await loadServices()
  }

  const deleteProduct = async (id: string) => {
    if (!confirm('Yakin ingin menghapus produk ini?')) return
    await fetch(`/api/products?id=${id}`, { method: 'DELETE' })
    await loadProducts()
  }

  const deleteTestimonial = async (id: string) => {
    if (!confirm('Yakin ingin menghapus testimoni ini?')) return
    await fetch(`/api/testimonials?id=${id}`, { method: 'DELETE' })
    await loadTestimonials()
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8fafc]">
        <Loader2 className="w-8 h-8 animate-spin text-[#2563eb]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563eb] flex items-center justify-center">
              <Printer className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-[#1e293b]">Admin Dashboard</h1>
              <p className="text-sm text-[#64748b]">FatihProduction</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="/" target="_blank" className="text-sm text-[#2563eb] hover:underline">
              Lihat Website
            </a>
            <Button onClick={handleLogout} variant="outline" size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="services" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Layanan
            </TabsTrigger>
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Produk ATK
            </TabsTrigger>
            <TabsTrigger value="testimonials" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Testimoni
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Pengaturan
            </TabsTrigger>
          </TabsList>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Daftar Layanan</h2>
            </div>
            <div className="grid gap-4">
              {services.map((service) => (
                <Card key={service.id}>
                  <CardContent className="p-4">
                    {editingService?.id === service.id ? (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Judul</Label>
                          <Input
                            value={editingService.title}
                            onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Harga</Label>
                          <Input
                            value={editingService.price}
                            onChange={(e) => setEditingService({ ...editingService, price: e.target.value })}
                          />
                        </div>
                        <div className="col-span-2">
                          <Label>Deskripsi</Label>
                          <Input
                            value={editingService.description}
                            onChange={(e) => setEditingService({ ...editingService, description: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Urutan</Label>
                          <Input
                            type="number"
                            value={editingService.order}
                            onChange={(e) => setEditingService({ ...editingService, order: parseInt(e.target.value) })}
                          />
                        </div>
                        <div className="flex items-end gap-2">
                          <Button onClick={() => saveService(editingService)} disabled={saving}>
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            Simpan
                          </Button>
                          <Button variant="outline" onClick={() => setEditingService(null)}>Batal</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-[#1e293b]">{service.title}</h3>
                          <p className="text-sm text-[#64748b]">{service.description}</p>
                          <p className="text-[#2563eb] font-semibold mt-1">{service.price}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => setEditingService(service)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => deleteService(service.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Daftar Produk ATK</h2>
            </div>
            <div className="grid gap-4">
              {products.map((product) => (
                <Card key={product.id}>
                  <CardContent className="p-4">
                    {editingProduct?.id === product.id ? (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Nama Produk</Label>
                          <Input
                            value={editingProduct.name}
                            onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Harga</Label>
                          <Input
                            value={editingProduct.price}
                            onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Kategori</Label>
                          <Input
                            value={editingProduct.category}
                            onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Urutan</Label>
                          <Input
                            type="number"
                            value={editingProduct.order}
                            onChange={(e) => setEditingProduct({ ...editingProduct, order: parseInt(e.target.value) })}
                          />
                        </div>
                        <div className="col-span-2 flex gap-2">
                          <Button onClick={() => saveProduct(editingProduct)} disabled={saving}>
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            Simpan
                          </Button>
                          <Button variant="outline" onClick={() => setEditingProduct(null)}>Batal</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-[#1e293b]">{product.name}</h3>
                          <p className="text-sm text-[#64748b]">{product.category}</p>
                          <p className="text-[#2563eb] font-semibold mt-1">{product.price}</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => setEditingProduct(product)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => deleteProduct(product.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Testimonials Tab */}
          <TabsContent value="testimonials" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Daftar Testimoni</h2>
            </div>
            <div className="grid gap-4">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.id}>
                  <CardContent className="p-4">
                    {editingTestimonial?.id === testimonial.id ? (
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Nama</Label>
                          <Input
                            value={editingTestimonial.name}
                            onChange={(e) => setEditingTestimonial({ ...editingTestimonial, name: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Role/Profesi</Label>
                          <Input
                            value={editingTestimonial.role}
                            onChange={(e) => setEditingTestimonial({ ...editingTestimonial, role: e.target.value })}
                          />
                        </div>
                        <div className="col-span-2">
                          <Label>Testimoni</Label>
                          <Input
                            value={editingTestimonial.text}
                            onChange={(e) => setEditingTestimonial({ ...editingTestimonial, text: e.target.value })}
                          />
                        </div>
                        <div>
                          <Label>Rating (1-5)</Label>
                          <Input
                            type="number"
                            min={1}
                            max={5}
                            value={editingTestimonial.rating}
                            onChange={(e) => setEditingTestimonial({ ...editingTestimonial, rating: parseInt(e.target.value) })}
                          />
                        </div>
                        <div className="flex items-end gap-2">
                          <Button onClick={() => saveTestimonial(editingTestimonial)} disabled={saving}>
                            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                            Simpan
                          </Button>
                          <Button variant="outline" onClick={() => setEditingTestimonial(null)}>Batal</Button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-[#1e293b]">{testimonial.name}</h3>
                          <p className="text-sm text-[#64748b]">{testimonial.role}</p>
                          <p className="text-[#475569] mt-1 italic">"{testimonial.text}"</p>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => setEditingTestimonial(testimonial)}>
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="destructive" onClick={() => deleteTestimonial(testimonial.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-4">
            <h2 className="text-xl font-bold">Pengaturan Website</h2>
            <Card>
              <CardHeader>
                <CardTitle>Informasi Kontak</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Nama Website</Label>
                    <Input
                      value={settings.site_name}
                      onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Tagline</Label>
                    <Input
                      value={settings.site_tagline}
                      onChange={(e) => setSettings({ ...settings, site_tagline: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Nomor WhatsApp</Label>
                    <Input
                      value={settings.whatsapp}
                      onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Link WhatsApp</Label>
                    <Input
                      value={settings.whatsapp_link}
                      onChange={(e) => setSettings({ ...settings, whatsapp_link: e.target.value })}
                    />
                  </div>
                  <div className="col-span-2">
                    <Label>Alamat</Label>
                    <Input
                      value={settings.address}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    />
                  </div>
                  <div className="col-span-2">
                    <Label>Jam Operasional</Label>
                    <Input
                      value={settings.operating_hours}
                      onChange={(e) => setSettings({ ...settings, operating_hours: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Deskripsi Website</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Deskripsi Hero</Label>
                  <textarea
                    className="w-full p-3 border rounded-lg min-h-[100px]"
                    value={settings.hero_description}
                    onChange={(e) => setSettings({ ...settings, hero_description: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Deskripsi Tentang Kami</Label>
                  <textarea
                    className="w-full p-3 border rounded-lg min-h-[100px]"
                    value={settings.about_description}
                    onChange={(e) => setSettings({ ...settings, about_description: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>

            <Button onClick={saveSettings} disabled={saving} className="w-full">
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Menyimpan...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  Simpan Pengaturan
                </>
              )}
            </Button>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
