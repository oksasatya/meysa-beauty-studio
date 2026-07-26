/**
 * Single source of truth for Meysa Beauty Studio contact details and navigation.
 * Every conversion path on the landing page ends in WhatsApp, so the link builder
 * lives here rather than being re-typed per section.
 */

export const WHATSAPP_NUMBER = '6285773826703'

export const CONTACT = {
  phoneDisplay: '0857-7382-6703',
  phoneHref: 'tel:+6285773826703',
  instagramHandle: '@meysabeautystudio',
  instagramUrl: 'https://www.instagram.com/meysabeautystudio',
  addressShort: 'Jl. Kedasih Raya No.110, Mekarmukti, Cikarang Utara',
  addressFull: 'Jl. Kedasih Raya No.110, Mekarmukti, Cikarang Utara, Kabupaten Bekasi, Jawa Barat 17530',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Meysa%20Beauty%20Studio%20Jl.%20Kedasih%20Raya%20No.110%20Mekarmukti%20Cikarang%20Utara',
  hours: 'Setiap hari · 10.00–21.00'
} as const

export const RESERVATION_MESSAGE = 'Halo Meysa Beauty Studio, saya ingin reservasi.'

/** Builds a wa.me deep link with the message pre-filled. */
export function waLink(message: string = RESERVATION_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Hasil Treatment', href: '#hasil-treatment' },
  { label: 'Lokasi', href: '#lokasi' },
  { label: 'FAQ', href: '#faq' }
] as const
