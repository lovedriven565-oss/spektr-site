import Link from 'next/link'
import { services } from '@/content/site'
import { Building, Sparkles, Hammer, Wind, ArrowRight } from 'lucide-react'

const iconMap: { [key: string]: React.ReactNode } = {
  contract: <Building className="w-8 h-8" />,
  general: <Sparkles className="w-8 h-8" />,
  'post-construction': <Hammer className="w-8 h-8" />,
  windows: <Wind className="w-8 h-8" />,
}

const serviceData = services.map((service, i) => ({
  ...service,
  gridClass: i === 0 ? 'md:col-span-2' : i === 3 ? 'md:col-span-2' : '',
  image: i % 2 === 0 ? 'https://lh3.googleusercontent.com/aida/ADBb0uhb2smgssS6s_CPj0CgGMCvO9kRcrBvp_WeI0ePOI1FzrKsKB0jBamAVplGTyDPu9D56dc3kvkDzkfK6osBekx04j2Tus-EOhCiv272U6hXqx1nQZzDP06COmb7695Nn-s-c-L3Kal0jr96hXQ93Wdec_LEW3_QLxiqJmunKzk9-jnw920G71-UHYyEkGypcuOzHmqGaLxGd5amjxv_y20BkVWJHk13da3fYJegvN5Fj55ElXJ5Q4X5At8p' : 'https://lh3.googleusercontent.com/aida/ADBb0ujgr093_xMC5kuJSHAHmFF1qwYN98gpolljip50bN2KNlt1OEb_T39ythJHmRua3XijF_spRNZcOofezQx6Wzb79i94evxzoEzaiKpzwPG7eZfMEtYISQ7PK_02nSXmDXt8VAQFvJAdv1W4soxslpExdy0MXOBt6iK8DZu4gXCvevIp4GD3Z1WzSJwp1kneKGmXscxAtH_N20_Hfhax27DfKugaWYhb7dG9LegFpcR3e5GSA2LtFR7kSj4'
}));

export default function ServicesBento() {
  return (
    <section className="py-section-gap border-b border-border-subtle bg-surface-bright">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-stack-lg gap-stack-md">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface">Наши Услуги</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-stack-sm max-w-xl">Immaculate spaces maintained to the highest standards.</p>
          </div>
          <Link className="inline-flex items-center gap-2 font-label-caps text-label-caps text-primary-container uppercase hover:text-primary transition-colors" href="/services">
              View Full Portfolio
              <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
          {serviceData.map((service) => (
            <Link key={service.id} href={`/services/${service.id}`} className="border border-border-subtle overflow-hidden group">
              <div className="aspect-video relative overflow-hidden">
                <img alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={service.image} />
              </div>
              <div className="p-4 bg-surface border-t border-border-subtle">
                <p className="font-label-caps text-label-caps text-text-muted uppercase">{service.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
