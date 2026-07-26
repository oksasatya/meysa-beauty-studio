<script setup lang="ts">
const title = 'Meysa Beauty Studio — Perawatan Rambut, Wajah & Tubuh di Cikarang Utara'
const description = 'Beauty studio di Cikarang Utara untuk hair coloring, hair treatment, facial, body spa, make up, lash dan brow. Tersedia ruang hijab. Buka setiap hari 10.00–21.00 — reservasi via WhatsApp.'

useHead({
  htmlAttrs: { lang: 'id' },
  link: [
    { rel: 'icon', href: '/favicon.ico' },
    // Hero photo is the LCP element — start it alongside the stylesheet, not after it.
    {
      rel: 'preload',
      as: 'image',
      href: '/images/hero.webp',
      imagesrcset: '/images/hero-sm.webp 500w, /images/hero.webp 1000w',
      imagesizes: '(min-width: 1024px) 475px, 100vw',
      fetchpriority: 'high'
    }
  ],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BeautySalon',
      'name': 'Meysa Beauty Studio',
      'description': description,
      'image': '/images/hero.webp',
      'telephone': `+${WHATSAPP_NUMBER}`,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Jl. Kedasih Raya No.110',
        'addressLocality': 'Cikarang Utara',
        'addressRegion': 'Jawa Barat',
        'postalCode': '17530',
        'addressCountry': 'ID'
      },
      'openingHoursSpecification': [{
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        'opens': '10:00',
        'closes': '21:00'
      }],
      'sameAs': [CONTACT.instagramUrl]
    })
  }]
})

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogLocale: 'id_ID',
  ogImage: '/images/hero.webp',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div class="pb-[68px] lg:pb-0">
    <SiteHeader />

    <main>
      <NuxtPage />
    </main>

    <SiteFooter />
    <StickyCta />
  </div>
</template>
