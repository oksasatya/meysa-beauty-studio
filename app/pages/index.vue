<script setup lang="ts">
const trustChips = [
  { icon: 'i-lucide-user', label: 'Professional Team' },
  { icon: 'i-lucide-sparkles', label: 'Complete Treatment' },
  { icon: 'i-lucide-heart', label: 'Private Hijab Room' },
  { icon: 'i-lucide-clock', label: 'Open Daily' }
]

const services = [
  {
    image: '/images/service-hair-coloring.webp',
    imageSmall: '/images/service-hair-coloring-sm.webp',
    alt: 'Proses hair coloring di Meysa Beauty Studio (foto placeholder)',
    title: 'Hair Style & Coloring',
    description: 'Haircut, styling, dan coloring — dari warna natural hingga transformasi penuh.'
  },
  {
    image: '/images/service-hair-treatment.webp',
    imageSmall: '/images/service-hair-treatment-sm.webp',
    alt: 'Perawatan hair spa (foto placeholder)',
    title: 'Hair & Scalp Treatment',
    description: 'Hair spa, keratin, smoothing, hingga hair extension untuk rambut lebih sehat.'
  },
  {
    image: '/images/service-facial.webp',
    imageSmall: '/images/service-facial-sm.webp',
    alt: 'Perawatan facial (foto placeholder)',
    title: 'Facial & Make Up',
    description: 'Facial glow untuk kulit lebih segar, plus make up artist untuk momen spesial.'
  },
  {
    image: '/images/service-lash-brow.webp',
    imageSmall: '/images/service-lash-brow-sm.webp',
    alt: 'Eyelash extension (foto placeholder)',
    title: 'Lash & Brow',
    description: 'Eyelash extension, lash lift, dan penataan alis yang rapi dan natural.'
  },
  {
    image: '/images/service-body-spa.webp',
    imageSmall: '/images/service-body-spa-sm.webp',
    alt: 'Ruang body spa (foto placeholder)',
    title: 'Body Spa & Sauna',
    description: 'Body treatment, spa, dan sauna untuk relaksasi dari kepala sampai kaki.'
  },
  {
    image: '/images/service-semi-permanent.webp',
    imageSmall: '/images/service-semi-permanent-sm.webp',
    alt: 'Eyebrow microblading (foto placeholder)',
    title: 'Semi-Permanent Beauty',
    description: 'Eyebrow microblading dan lips micropigmentation oleh tim berpengalaman.'
  }
]

const signatureTreatments = [
  {
    number: '01',
    title: 'Hair Coloring Transformation',
    description: 'Konsultasi warna sesuai skin tone — dari full color hingga balayage dan highlight.'
  },
  {
    number: '02',
    title: 'Keratin / Hair Treatment',
    description: 'Mengembalikan kehalusan dan kilau rambut yang kering, mengembang, atau rusak.'
  },
  {
    number: '03',
    title: 'Facial Glow Treatment',
    description: 'Membersihkan dan mencerahkan wajah dengan tahapan yang nyaman dan tidak terburu-buru.'
  },
  {
    number: '04',
    title: 'Lash & Brow Styling',
    description: 'Bingkai wajah yang rapi — extension, lash lift, dan shaping alis yang natural.'
  }
]

const resultCategories = ['Hair Coloring', 'Haircut', 'Keratin', 'Make Up', 'Eyelash', 'Eyebrow']
const activeCategory = ref(resultCategories[0])

const aboutPoints = [
  'Perawatan rambut, wajah, hingga tubuh dalam satu studio',
  'Konsultasi singkat sebelum setiap treatment',
  'Ruang hijab / private room tersedia'
]

const reasons = [
  {
    icon: 'i-lucide-sparkles',
    title: 'Layanan lengkap dalam satu tempat',
    description: 'Rambut, wajah, dan tubuh — tanpa pindah tempat.'
  },
  {
    icon: 'i-lucide-message-circle',
    title: 'Konsultasi sesuai kondisi dan kebutuhan',
    description: 'Setiap treatment diawali obrolan singkat tentang kondisi dan hasil yang diinginkan.'
  },
  {
    icon: 'i-lucide-user',
    title: 'Tim berpengalaman',
    description: 'Ditangani tim yang terlatih di bidangnya masing-masing.'
  },
  {
    icon: 'i-lucide-heart',
    title: 'Tersedia ruang hijab',
    description: 'Private room agar semua pelanggan nyaman dirawat.'
  },
  {
    icon: 'i-lucide-map-pin',
    title: 'Lokasi strategis di Cikarang Utara',
    description: 'Mudah dijangkau, buka setiap hari 10.00–21.00.'
  }
]

// Placeholder skeletons — swap for approved Google reviews before launch.
const testimonialSkeletons = [
  { lines: ['100%', '94%', '62%'], nameWidth: '110px' },
  { lines: ['96%', '100%', '48%'], nameWidth: '96px' },
  { lines: ['88%', '97%', '70%'], nameWidth: '120px' }
]

const instagramPhotos = [
  { image: '/images/balayage.webp', imageSmall: '/images/balayage-sm.webp', width: 600, height: 600, alt: 'Hasil balayage (foto placeholder)' },
  { image: '/images/service-hair-coloring.webp', imageSmall: '/images/service-hair-coloring-sm.webp', width: 760, height: 570, alt: 'Proses coloring (foto placeholder)' },
  { image: '/images/service-facial.webp', imageSmall: '/images/service-facial-sm.webp', width: 760, height: 570, alt: 'Perawatan facial (foto placeholder)' },
  { image: '/images/service-body-spa.webp', imageSmall: '/images/service-body-spa-sm.webp', width: 760, height: 570, alt: 'Ruang body spa (foto placeholder)' },
  { image: '/images/service-lash-brow.webp', imageSmall: '/images/service-lash-brow-sm.webp', width: 760, height: 570, alt: 'Lash extension (foto placeholder)' },
  { image: '/images/interior.webp', imageSmall: '/images/interior-sm.webp', width: 1000, height: 750, alt: 'Interior studio (foto placeholder)' }
]

const contactDetails = [
  { icon: 'i-lucide-map-pin', title: 'Alamat', value: CONTACT.addressFull },
  { icon: 'i-lucide-clock', title: 'Jam operasional', value: CONTACT.hours },
  { icon: 'i-lucide-phone', title: 'WhatsApp / Telepon', value: CONTACT.phoneDisplay }
]

const faqs = [
  {
    question: 'Apakah harus reservasi terlebih dahulu?',
    answer: 'Kami sarankan reservasi melalui WhatsApp agar jadwal dan tim yang menangani sudah disiapkan. Kunjungan langsung tetap dilayani sesuai slot yang tersedia.'
  },
  {
    question: 'Apakah tersedia ruang hijab atau private room?',
    answer: 'Ya, tersedia. Sampaikan saat reservasi agar ruangan disiapkan sebelum kamu datang.'
  },
  {
    question: 'Bagaimana cara konsultasi treatment?',
    answer: 'Cukup chat WhatsApp — ceritakan kondisi dan hasil yang kamu inginkan. Tim Meysa akan membantu memilih treatment yang sesuai sebelum kamu datang.'
  },
  {
    question: 'Apakah beberapa treatment bisa dilakukan dalam satu kunjungan?',
    answer: 'Bisa. Sebutkan kombinasi yang diinginkan saat reservasi agar urutan dan durasinya kami siapkan.'
  },
  {
    question: 'Bagaimana mengetahui harga dan promo terbaru?',
    answer: `Tanyakan langsung melalui WhatsApp, atau ikuti Instagram ${CONTACT.instagramHandle} untuk info harga dan promo terbaru.`
  }
]
</script>

<template>
  <div>
    <!-- Hero -->
    <section
      id="beranda"
      class="relative scroll-mt-24 overflow-hidden"
    >
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -right-30 -top-30 size-75 rounded-full bg-rose/15 md:-right-[150px] md:-top-[170px] md:size-[540px]"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-37 right-75 hidden size-75 rounded-full bg-blush md:block"
      />

      <div class="relative mx-auto grid max-w-[1120px] items-center gap-12 px-5 pb-14 pt-11 md:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-18 lg:pb-24 lg:pt-18">
        <div>
          <p class="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-burgundy md:text-[13px] md:tracking-[0.22em]">
            Beauty Studio di Cikarang Utara
          </p>
          <h1 class="mt-3.5 font-display text-[34px] font-semibold leading-[1.14] text-charcoal text-pretty md:text-5xl md:leading-[1.12]">
            Perawatan lengkap untuk rambut, wajah, dan tubuh—<em class="font-medium">dalam satu tempat</em>.
          </h1>
          <p class="mt-3.5 max-w-[500px] text-[15px] leading-relaxed text-warm-gray text-pretty md:mt-5 md:text-lg">
            Dari hair coloring dan treatment hingga facial, body spa, make up, lash dan brow. Temukan perawatan yang sesuai untuk tampil lebih segar, stylish, dan percaya diri.
          </p>

          <div class="mt-6 flex flex-col gap-2.5 md:mt-8 md:flex-row md:gap-3.5">
            <a
              :href="waLink()"
              target="_blank"
              rel="noopener"
              class="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-burgundy px-8 text-[15px] font-semibold leading-tight text-soft-white transition-colors duration-150 ease-soft hover:bg-burgundy-deep active:translate-y-px md:h-auto md:py-4 md:text-base"
            >
              <UIcon
                name="i-simple-icons-whatsapp"
                class="size-[18px] shrink-0"
              />
              Reservasi via WhatsApp
            </a>
            <a
              href="#layanan"
              class="inline-flex h-13 items-center justify-center gap-2.5 rounded-full border border-burgundy px-8 text-[15px] font-semibold leading-tight text-burgundy transition-colors duration-150 ease-soft hover:bg-blush active:translate-y-px md:h-auto md:py-4 md:text-base"
            >
              Lihat Layanan
              <UIcon
                name="i-lucide-arrow-right"
                class="size-4 shrink-0"
              />
            </a>
          </div>

          <ul class="mt-5 flex flex-wrap gap-2 md:mt-9 md:gap-2.5">
            <li
              v-for="chip in trustChips"
              :key="chip.label"
              class="inline-flex items-center gap-2 rounded-full border border-taupe bg-soft-white px-3.5 py-2 text-xs font-medium text-charcoal md:px-4 md:py-2.5 md:text-[13px]"
            >
              <UIcon
                :name="chip.icon"
                class="size-[13px] shrink-0 text-burgundy md:size-[15px]"
              />
              {{ chip.label }}
            </li>
          </ul>
        </div>

        <div>
          <div class="relative">
            <div
              aria-hidden="true"
              class="absolute -right-3.5 -top-3.5 hidden size-full rounded-hero border border-champagne md:block"
            />
            <img
              src="/images/hero.webp"
              srcset="/images/hero-sm.webp 500w, /images/hero.webp 1000w"
              sizes="(min-width: 1024px) 475px, 100vw"
              alt="Stylist Meysa menata rambut pelanggan (foto placeholder)"
              width="1000"
              height="1334"
              fetchpriority="high"
              decoding="async"
              class="relative block h-100 w-full rounded-hero object-cover shadow-soft-md md:h-140"
            >
            <div class="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-soft border border-taupe bg-soft-white p-2.5 shadow-soft-md md:-left-7 md:bottom-7 md:rounded-card md:px-5 md:py-3.5">
              <span class="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-blush md:size-10">
                <UIcon
                  name="i-lucide-clock"
                  class="size-[15px] text-burgundy md:size-[19px]"
                />
              </span>
              <span>
                <b class="block text-[13px] text-charcoal md:text-[15px]">Buka Setiap Hari</b>
                <span class="text-[11.5px] text-warm-gray md:text-[13px]">10.00–21.00 · Cikarang Utara</span>
              </span>
            </div>
          </div>
          <p class="mt-2 text-right text-[10px] text-warm-gray md:mt-3 md:text-[11px]">
            Foto: placeholder — ganti dengan foto studio asli
          </p>
        </div>
      </div>
    </section>

    <!-- Layanan -->
    <section
      id="layanan"
      class="scroll-mt-24 bg-blush py-14 md:py-24"
    >
      <div class="mx-auto max-w-[1120px] px-5 md:px-6">
        <SectionHeading
          eyebrow="Layanan"
          align="center"
          description="Enam kategori layanan — dari rambut hingga tubuh. Semuanya bisa dikonsultasikan dulu lewat WhatsApp."
        >
          Pilih perawatan yang kamu butuhkan
        </SectionHeading>
      </div>

      <!-- Horizontal scroller on phones, grid from tablet up -->
      <div class="mt-7 flex snap-x snap-mandatory scroll-px-5 gap-3.5 overflow-x-auto px-5 pb-2.5 md:mx-auto md:mt-14 md:grid md:max-w-[1120px] md:grid-cols-2 md:gap-6 md:overflow-visible md:px-6 md:pb-0 lg:grid-cols-3">
        <article
          v-for="service in services"
          :key="service.title"
          class="w-59 shrink-0 snap-start overflow-hidden rounded-card border border-taupe bg-soft-white shadow-soft-sm transition duration-250 ease-soft hover:-translate-y-0.5 hover:shadow-soft-md md:w-auto"
        >
          <img
            :src="service.image"
            :srcset="`${service.imageSmall} 500w, ${service.image} 760w`"
            sizes="(min-width: 1024px) 347px, (min-width: 768px) 50vw, 236px"
            :alt="service.alt"
            width="760"
            height="570"
            loading="lazy"
            decoding="async"
            class="block h-35 w-full object-cover md:h-52"
          >
          <div class="p-4.5 md:px-6 md:pb-6 md:pt-5.5">
            <h3 class="font-display text-[19px] font-semibold text-charcoal md:text-2xl">
              {{ service.title }}
            </h3>
            <p class="mt-1.5 text-[12.5px] leading-relaxed text-warm-gray md:mt-2 md:text-sm">
              {{ service.description }}
            </p>
            <a
              :href="waLink(`Halo Meysa, saya ingin tahu lebih detail tentang ${service.title}.`)"
              target="_blank"
              rel="noopener"
              class="mt-3 inline-flex min-h-6 items-center gap-2 text-[13px] font-semibold text-burgundy hover:text-burgundy-deep hover:underline md:text-sm"
            >
              Lihat Detail
              <UIcon
                name="i-lucide-arrow-right"
                class="size-[13px] shrink-0 md:size-[15px]"
              />
            </a>
          </div>
        </article>
      </div>

      <p class="mx-auto mt-4 max-w-[1120px] px-5 text-center text-[11px] text-warm-gray md:mt-6 md:px-6 md:text-xs">
        Semua foto kategori masih placeholder — ganti dengan dokumentasi asli studio.
      </p>
    </section>

    <!-- Signature treatments -->
    <section class="py-14 md:py-24">
      <div class="mx-auto max-w-[1120px] px-5 md:px-6">
        <div class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-6">
          <SectionHeading eyebrow="Signature">
            Treatment unggulan Meysa
          </SectionHeading>

          <a
            :href="waLink('Halo Meysa, saya ingin konsultasi treatment.')"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-full px-6 text-sm font-semibold text-burgundy transition-colors duration-150 ease-soft hover:bg-rose/15"
          >
            <UIcon
              name="i-lucide-message-circle"
              class="size-4 shrink-0"
            />
            Konsultasikan kebutuhanmu
          </a>
        </div>

        <div class="mt-8 md:mt-12">
          <div
            v-for="treatment in signatureTreatments"
            :key="treatment.number"
            class="grid gap-2 rounded-soft border-t border-taupe px-3 py-6 transition-colors duration-150 ease-soft last:border-b hover:bg-soft-white md:grid-cols-[80px_1.05fr_1.35fr_auto] md:items-center md:gap-6"
          >
            <span class="font-display text-2xl font-medium italic text-gold md:text-3xl">{{ treatment.number }}</span>
            <h3 class="font-display text-[22px] font-semibold text-charcoal md:text-[26px]">
              {{ treatment.title }}
            </h3>
            <p class="text-[13px] leading-relaxed text-warm-gray md:text-sm">
              {{ treatment.description }}
            </p>
            <a
              :href="waLink(`Halo Meysa, berapa harga ${treatment.title}?`)"
              target="_blank"
              rel="noopener"
              class="mt-1 inline-flex min-h-11 items-center gap-2 whitespace-nowrap text-[13px] font-semibold text-burgundy hover:text-burgundy-deep hover:underline md:mt-0 md:text-sm"
            >
              <UIcon
                name="i-simple-icons-whatsapp"
                class="size-4 shrink-0"
              />
              Tanya harga via WhatsApp
            </a>
          </div>

          <p class="mt-4 px-3 text-[13px] text-warm-gray">
            Harga menyesuaikan kondisi dan panjang rambut — tanyakan langsung melalui WhatsApp.
          </p>
        </div>
      </div>
    </section>

    <!-- Hasil treatment -->
    <section
      id="hasil-treatment"
      class="scroll-mt-24 border-y border-taupe bg-soft-white py-14 md:py-24"
    >
      <div class="mx-auto max-w-[1120px] px-5 md:px-6">
        <SectionHeading
          eyebrow="Hasil Treatment"
          align="center"
        >
          Lihat perubahannya sendiri
        </SectionHeading>

        <div class="mt-8 grid items-start gap-8 md:mt-14 lg:grid-cols-[7fr_5fr]">
          <figure class="overflow-hidden rounded-hero border border-taupe bg-ivory shadow-soft-sm">
            <div class="flex">
              <div class="relative w-1/2">
                <img
                  src="/images/before.webp"
                  srcset="/images/before-sm.webp 500w, /images/before.webp 760w"
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  alt="Kondisi rambut sebelum treatment (foto placeholder)"
                  width="760"
                  height="1014"
                  loading="lazy"
                  decoding="async"
                  class="block h-64 w-full object-cover md:h-110"
                >
                <span class="absolute left-3 top-3 rounded-full bg-charcoal/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-soft-white md:text-[11px]">Sebelum</span>
              </div>
              <div class="relative w-1/2 border-l-2 border-champagne">
                <img
                  src="/images/after.webp"
                  srcset="/images/after-sm.webp 500w, /images/after.webp 760w"
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  alt="Hasil rambut setelah treatment (foto placeholder)"
                  width="760"
                  height="1014"
                  loading="lazy"
                  decoding="async"
                  class="block h-64 w-full object-cover md:h-110"
                >
                <span class="absolute right-3 top-3 rounded-full bg-burgundy px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-soft-white md:text-[11px]">Sesudah</span>
              </div>
            </div>
            <figcaption class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
              <span class="rounded-full bg-blush px-3.5 py-1.5 text-xs font-semibold text-burgundy">{{ activeCategory }}</span>
              <span class="text-[12.5px] text-warm-gray">Contoh komposisi — ganti dengan foto asli klien Meysa.</span>
            </figcaption>
          </figure>

          <div>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="category in resultCategories"
                :key="category"
                type="button"
                :aria-pressed="activeCategory === category"
                class="min-h-11 rounded-full px-4.5 text-[13px] font-semibold transition-colors duration-150 ease-soft"
                :class="activeCategory === category
                  ? 'bg-burgundy text-soft-white'
                  : 'border border-taupe bg-ivory text-warm-gray hover:border-rose hover:text-burgundy'"
                @click="activeCategory = category"
              >
                {{ category }}
              </button>
            </div>

            <div class="mt-6 grid grid-cols-2 gap-4">
              <div
                v-for="slot in ['Haircut', 'Make Up']"
                :key="slot"
                class="flex h-42 flex-col items-center justify-center gap-2.5 rounded-card border border-taupe bg-blush"
              >
                <UIcon
                  name="i-lucide-sparkles"
                  class="size-[22px] text-rose"
                />
                <span class="text-[12.5px] font-semibold text-warm-gray">{{ slot }}</span>
                <span class="text-[11px] text-warm-gray">foto asli menyusul</span>
              </div>
            </div>

            <p class="mt-5 text-[13.5px] leading-relaxed text-warm-gray">
              Slot galeri siap diisi dokumentasi asli per kategori: hair coloring, haircut, keratin, make up, eyelash, dan eyebrow. Hindari foto stock agar tetap dipercaya calon pelanggan.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Tentang -->
    <section
      id="tentang"
      class="scroll-mt-24 py-14 md:py-24"
    >
      <div class="mx-auto grid max-w-[1120px] items-center gap-10 px-5 md:px-6 lg:grid-cols-[1fr_1.08fr] lg:gap-16">
        <div class="relative">
          <div
            aria-hidden="true"
            class="absolute -left-3.5 -top-3.5 hidden size-full rounded-hero border border-champagne md:block"
          />
          <img
            src="/images/interior.webp"
            srcset="/images/interior-sm.webp 500w, /images/interior.webp 1000w"
            sizes="(min-width: 1024px) 500px, 100vw"
            alt="Interior Meysa Beauty Studio (foto placeholder)"
            width="1000"
            height="750"
            loading="lazy"
            decoding="async"
            class="relative block h-80 w-full rounded-hero object-cover shadow-soft-md md:h-120"
          >
          <p class="mt-3 text-[11px] text-warm-gray">
            Foto: placeholder — ganti dengan foto interior studio asli
          </p>
        </div>

        <div>
          <SectionHeading
            eyebrow="Tentang Meysa"
            :ornament="false"
          >
            Satu tempat untuk merawat dan mengekspresikan dirimu.
          </SectionHeading>

          <p class="mt-5 text-[15px] leading-relaxed text-charcoal md:text-base">
            Berawal dari salon rambut, Meysa kini berkembang menjadi beauty studio dengan layanan yang lebih lengkap — dari perawatan rambut, wajah, hingga tubuh.
          </p>
          <p class="mt-3.5 text-sm leading-relaxed text-warm-gray md:text-[15px]">
            Pendekatannya tetap sama: mendengar dulu, baru merawat. Setiap orang datang dengan kondisi dan kebutuhan yang berbeda — karena itu setiap treatment dimulai dari obrolan singkat, bukan langsung eksekusi.
          </p>

          <ul class="mt-6 flex flex-col gap-3">
            <li
              v-for="point in aboutPoints"
              :key="point"
              class="flex items-center gap-3"
            >
              <span class="inline-flex size-6.5 shrink-0 items-center justify-center rounded-full bg-blush">
                <UIcon
                  name="i-lucide-check"
                  class="size-3.5 text-burgundy"
                />
              </span>
              <span class="text-sm text-charcoal md:text-[15px]">{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Kenapa Meysa -->
    <section class="bg-blush py-14 md:py-24">
      <div class="mx-auto grid max-w-[1120px] items-center gap-10 px-5 md:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Kenapa Meysa">
            Alasan pelanggan memilih Meysa
          </SectionHeading>

          <ul class="mt-8 flex flex-col gap-5 md:mt-10">
            <li
              v-for="reason in reasons"
              :key="reason.title"
              class="flex gap-4"
            >
              <span class="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-taupe bg-soft-white">
                <UIcon
                  :name="reason.icon"
                  class="size-5 text-burgundy"
                />
              </span>
              <span>
                <b class="block text-[15px] text-charcoal md:text-base">{{ reason.title }}</b>
                <span class="text-sm leading-relaxed text-warm-gray">{{ reason.description }}</span>
              </span>
            </li>
          </ul>
        </div>

        <div class="relative">
          <img
            src="/images/hijab-room.webp"
            srcset="/images/hijab-room-sm.webp 500w, /images/hijab-room.webp 1000w"
            sizes="(min-width: 1024px) 440px, 100vw"
            alt="Ruang hijab / private room (foto placeholder)"
            width="1000"
            height="750"
            loading="lazy"
            decoding="async"
            class="block h-80 w-full rounded-hero object-cover shadow-soft-md md:h-135"
          >
          <div class="absolute bottom-5 left-5 rounded-card border border-taupe bg-soft-white px-4.5 py-3 shadow-soft-md">
            <b class="block text-[15px] text-charcoal">Ruang hijab &amp; private room</b>
            <span class="text-[13px] text-warm-gray">Sampaikan saat reservasi agar disiapkan</span>
          </div>
          <span class="absolute right-3 top-3 rounded-full bg-charcoal/50 px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] text-soft-white">foto placeholder</span>
        </div>
      </div>
    </section>

    <!-- Testimoni -->
    <section class="py-14 md:py-24">
      <div class="mx-auto max-w-[1120px] px-5 md:px-6">
        <SectionHeading
          eyebrow="Kata Mereka"
          align="center"
          :ornament="false"
        >
          Cerita pelanggan Meysa
        </SectionHeading>

        <p class="mt-4 flex justify-center">
          <span class="inline-flex items-center gap-2 rounded-full border border-taupe bg-soft-white px-4 py-2">
            <UIcon
              name="i-lucide-quote"
              class="size-3.5 shrink-0 text-champagne"
            />
            <span class="text-[12.5px] text-warm-gray">Contoh layout — isi dengan review Google yang telah disetujui.</span>
          </span>
        </p>

        <div class="mt-8 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-6">
          <div
            v-for="(testimonial, index) in testimonialSkeletons"
            :key="index"
            aria-hidden="true"
            class="rounded-card border border-taupe bg-soft-white p-6 shadow-soft-sm md:p-7"
          >
            <UIcon
              name="i-lucide-quote"
              class="size-[22px] text-champagne"
            />
            <div class="mt-4 flex flex-col gap-2.5">
              <span
                v-for="(width, lineIndex) in testimonial.lines"
                :key="lineIndex"
                class="h-2.5 rounded-full bg-rose/30"
                :style="{ width }"
              />
            </div>
            <div class="mt-6 flex items-center gap-3">
              <span class="inline-flex size-9.5 shrink-0 items-center justify-center rounded-full bg-blush">
                <UIcon
                  name="i-lucide-user"
                  class="size-[17px] text-burgundy"
                />
              </span>
              <span class="flex flex-col gap-1.5">
                <span
                  class="h-2.5 rounded-full bg-rose/30"
                  :style="{ width: testimonial.nameWidth }"
                />
                <span class="h-2 w-16 rounded-full bg-taupe" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Instagram -->
    <section class="border-y border-taupe bg-soft-white py-14 md:py-24">
      <div class="mx-auto max-w-[1120px] px-5 md:px-6">
        <div class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-6">
          <SectionHeading
            eyebrow="Instagram"
            :ornament="false"
          >
            Hasil terbaru di <em class="font-medium">{{ CONTACT.instagramHandle }}</em>
          </SectionHeading>

          <a
            :href="CONTACT.instagramUrl"
            target="_blank"
            rel="noopener"
            class="inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-burgundy px-6 text-sm font-semibold text-burgundy transition-colors duration-150 ease-soft hover:bg-blush"
          >
            <UIcon
              name="i-simple-icons-instagram"
              class="size-4 shrink-0"
            />
            Lihat lebih banyak di Instagram
          </a>
        </div>

        <div class="mt-8 grid grid-cols-3 gap-3 md:mt-12 md:grid-cols-6">
          <img
            v-for="photo in instagramPhotos"
            :key="photo.image"
            :src="photo.image"
            :srcset="`${photo.imageSmall} 500w, ${photo.image} ${photo.width}w`"
            sizes="(min-width: 768px) 16vw, 33vw"
            :alt="photo.alt"
            :width="photo.width"
            :height="photo.height"
            loading="lazy"
            decoding="async"
            class="block aspect-square w-full rounded-card object-cover transition duration-250 ease-soft hover:-translate-y-0.5 hover:shadow-soft-md"
          >
        </div>

        <p class="mt-5 text-center text-[11px] text-warm-gray md:text-xs">
          Grid placeholder — hubungkan dengan feed asli {{ CONTACT.instagramHandle }} saat implementasi.
        </p>
      </div>
    </section>

    <!-- Lokasi & reservasi -->
    <section
      id="lokasi"
      class="scroll-mt-24 py-14 md:py-24"
    >
      <div class="mx-auto grid max-w-[1120px] items-center gap-10 px-5 md:px-6 lg:grid-cols-2 lg:gap-16">
        <div
          class="relative h-72 overflow-hidden rounded-hero border border-taupe bg-blush md:h-110"
          style="background-image: repeating-linear-gradient(0deg, rgb(223 211 207 / 0.6) 0 1px, transparent 1px 46px), repeating-linear-gradient(90deg, rgb(223 211 207 / 0.6) 0 1px, transparent 1px 46px)"
        >
          <div class="absolute inset-0 flex flex-col items-center justify-center gap-2.5">
            <span class="inline-flex size-16 items-center justify-center rounded-full border border-taupe bg-soft-white shadow-soft-sm">
              <UIcon
                name="i-lucide-map-pin"
                class="size-7 text-burgundy"
              />
            </span>
            <b class="text-[15px] text-charcoal">Preview Google Maps</b>
            <span class="text-[12.5px] text-warm-gray">Sematkan embed peta pada implementasi</span>
          </div>
          <p class="absolute inset-x-4 bottom-4 flex items-center gap-2.5 rounded-card border border-taupe bg-soft-white px-4 py-3 text-[13px] leading-relaxed text-charcoal shadow-soft-sm">
            <UIcon
              name="i-lucide-map-pin"
              class="size-4 shrink-0 text-burgundy"
            />
            {{ CONTACT.addressShort }}
          </p>
        </div>

        <div>
          <SectionHeading
            eyebrow="Lokasi & Reservasi"
            :ornament="false"
          >
            Mampir ke studio kami di Cikarang Utara
          </SectionHeading>

          <ul class="mt-7 flex flex-col gap-5 md:mt-8">
            <li
              v-for="detail in contactDetails"
              :key="detail.title"
              class="flex gap-4"
            >
              <span class="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-blush">
                <UIcon
                  :name="detail.icon"
                  class="size-5 text-burgundy"
                />
              </span>
              <span>
                <b class="block text-[15px] text-charcoal">{{ detail.title }}</b>
                <span class="text-sm leading-relaxed text-warm-gray md:text-[14.5px]">{{ detail.value }}</span>
              </span>
            </li>
          </ul>

          <div class="mt-8 flex flex-col gap-2.5 md:mt-9 md:flex-row md:gap-3.5">
            <a
              :href="waLink()"
              target="_blank"
              rel="noopener"
              class="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-burgundy px-8 text-[15px] font-semibold leading-tight text-soft-white transition-colors duration-150 ease-soft hover:bg-burgundy-deep active:translate-y-px md:h-auto md:py-4 md:text-base"
            >
              <UIcon
                name="i-simple-icons-whatsapp"
                class="size-[18px] shrink-0"
              />
              Reservasi via WhatsApp
            </a>
            <a
              :href="CONTACT.mapsUrl"
              target="_blank"
              rel="noopener"
              class="inline-flex h-13 items-center justify-center gap-2.5 rounded-full border border-burgundy px-8 text-[15px] font-semibold leading-tight text-burgundy transition-colors duration-150 ease-soft hover:bg-blush active:translate-y-px md:h-auto md:py-4 md:text-base"
            >
              Buka Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section
      id="faq"
      class="scroll-mt-24 bg-blush py-14 md:py-24"
    >
      <div class="mx-auto max-w-[760px] px-5 md:px-6">
        <SectionHeading
          eyebrow="FAQ"
          align="center"
        >
          Pertanyaan yang sering ditanyakan
        </SectionHeading>

        <div class="mt-8 flex flex-col gap-3.5 md:mt-12">
          <details
            v-for="faq in faqs"
            :key="faq.question"
            class="group overflow-hidden rounded-card border border-taupe bg-soft-white shadow-soft-sm"
          >
            <summary class="flex cursor-pointer list-none items-center gap-4 px-5 py-4 transition-colors duration-150 ease-soft hover:bg-ivory md:px-6 md:py-5">
              <span class="flex-1 text-[15px] font-semibold text-charcoal md:text-base">{{ faq.question }}</span>
              <UIcon
                name="i-lucide-chevron-down"
                class="size-5 shrink-0 text-burgundy transition-transform duration-250 ease-soft group-open:rotate-180"
              />
            </summary>
            <p class="px-5 pb-5 text-sm leading-relaxed text-warm-gray md:px-6 md:text-[15px]">
              {{ faq.answer }}
            </p>
          </details>
        </div>

        <p class="mt-5 text-center text-[12.5px] text-warm-gray">
          Jawaban di atas masih draf — konfirmasi detailnya dengan pemilik studio.
        </p>
      </div>
    </section>

    <!-- CTA akhir -->
    <section class="relative overflow-hidden bg-burgundy py-14 md:py-24">
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -left-40 -top-35 size-120 rounded-full bg-rose/15"
      />
      <div
        aria-hidden="true"
        class="pointer-events-none absolute -bottom-45 -right-30 size-105 rounded-full bg-rose/10"
      />

      <div class="relative mx-auto max-w-[760px] px-5 text-center md:px-6">
        <p class="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-light md:text-[13px] md:tracking-[0.22em]">
          Reservasi
        </p>
        <h2 class="mt-3.5 font-display text-[30px] font-semibold leading-[1.15] text-soft-white text-pretty md:text-[44px]">
          Siap menemukan treatment yang cocok untukmu?
        </h2>
        <p class="mx-auto mt-4 max-w-[540px] text-[15px] leading-relaxed text-soft-white/75 md:text-base">
          Ceritakan kebutuhanmu lewat WhatsApp — tim Meysa akan membantu memilih perawatan yang tepat.
        </p>

        <div class="mt-7 flex justify-center md:mt-9">
          <a
            :href="waLink()"
            target="_blank"
            rel="noopener"
            class="inline-flex h-13 items-center justify-center gap-2.5 rounded-full bg-soft-white px-9 text-[15px] font-semibold leading-tight text-burgundy shadow-soft-md transition-colors duration-150 ease-soft hover:bg-ivory active:translate-y-px md:h-auto md:py-4 md:text-base"
          >
            <UIcon
              name="i-simple-icons-whatsapp"
              class="size-[18px] shrink-0"
            />
            Chat Meysa Beauty Studio
          </a>
        </div>

        <div class="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[12.5px] text-soft-white/75 md:mt-7 md:gap-x-7 md:text-sm">
          <a
            :href="CONTACT.phoneHref"
            class="inline-flex items-center gap-2 hover:text-soft-white"
          >
            <UIcon
              name="i-lucide-phone"
              class="size-3.5 shrink-0"
            />
            {{ CONTACT.phoneDisplay }}
          </a>
          <span class="inline-flex items-center gap-2">
            <UIcon
              name="i-lucide-clock"
              class="size-3.5 shrink-0"
            />
            {{ CONTACT.hours }}
          </span>
        </div>
      </div>
    </section>
  </div>
</template>
