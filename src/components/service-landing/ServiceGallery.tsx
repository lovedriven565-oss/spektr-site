import Image from 'next/image'
import type { ServiceLanding } from '@/content/serviceLandings'

interface ServiceGalleryProps {
  service: ServiceLanding;
}

export default function ServiceGallery({ service }: ServiceGalleryProps) {
  if (!service.gallery || service.gallery.length === 0) return null

  return (
    <>
      <section className="py-16 md:py-20 bg-surface">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center text-on-surface">Галерея</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.gallery.map((img, i) => (
                <div key={i} className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-md group">
                  <Image 
                    src={img.src} 
                    alt={img.alt} 
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    placeholder="blur"
                    blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNsaPhfDwADfgGZKZ1MYgAAAABJRU5ErkJggg=="
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <div className="section-divider" />
    </>
  )
}
