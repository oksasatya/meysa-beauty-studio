<script setup lang="ts">
const socials = [
  { href: CONTACT.instagramUrl, icon: 'i-simple-icons-instagram', label: 'Instagram Meysa Beauty Studio', external: true },
  { href: `https://wa.me/${WHATSAPP_NUMBER}`, icon: 'i-simple-icons-whatsapp', label: 'WhatsApp Meysa Beauty Studio', external: true },
  { href: CONTACT.phoneHref, icon: 'i-lucide-phone', label: `Telepon ${CONTACT.phoneDisplay}`, external: false }
]
</script>

<template>
  <footer class="bg-burgundy-deep text-soft-white">
    <div class="mx-auto max-w-[1120px] px-5 pb-12 pt-12 md:px-6 md:pb-0 md:pt-16">
      <div class="grid gap-8 md:grid-cols-[1.4fr_1fr_1.2fr_1fr] md:gap-10">
        <div>
          <div class="flex items-baseline gap-2 md:gap-2.5">
            <span class="font-display text-2xl font-semibold leading-none text-soft-white md:text-3xl">Meysa</span>
            <span class="text-[8.5px] font-semibold uppercase tracking-[0.26em] text-soft-white/70 md:text-[10px] md:tracking-[0.28em]">Beauty Studio</span>
          </div>
          <p class="mt-3 max-w-[300px] text-[13px] leading-relaxed text-soft-white/75 md:mt-3.5 md:text-sm">
            Beauty studio di Cikarang Utara untuk perawatan rambut, wajah, dan tubuh.
          </p>
          <div class="mt-4 flex gap-2.5 md:mt-5">
            <a
              v-for="social in socials"
              :key="social.icon"
              :href="social.href"
              :target="social.external ? '_blank' : undefined"
              :rel="social.external ? 'noopener' : undefined"
              :aria-label="social.label"
              class="inline-flex size-11 items-center justify-center rounded-full border border-soft-white/30 transition-colors duration-150 ease-soft hover:bg-soft-white/10 md:size-10"
            >
              <UIcon
                :name="social.icon"
                class="size-[17px]"
              />
            </a>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-6 md:contents">
          <div>
            <h2 class="text-[11px] font-semibold uppercase tracking-[0.16em] text-soft-white/55 md:text-xs md:tracking-[0.18em]">
              Navigasi
            </h2>
            <ul class="mt-3 flex flex-col gap-2 text-[13px] md:mt-4 md:gap-2.5 md:text-sm">
              <li
                v-for="link in NAV_LINKS"
                :key="link.href"
              >
                <a
                  :href="link.href"
                  class="text-soft-white/85 transition-colors duration-150 ease-soft hover:text-soft-white"
                >{{ link.label }}</a>
              </li>
            </ul>
          </div>

          <div>
            <h2 class="text-[11px] font-semibold uppercase tracking-[0.16em] text-soft-white/55 md:text-xs md:tracking-[0.18em]">
              Kontak
            </h2>
            <address class="mt-3 text-[12.5px] not-italic leading-relaxed text-soft-white/80 md:mt-4 md:text-sm">
              {{ CONTACT.addressFull }}
              <span class="mt-2 block">
                <a
                  :href="CONTACT.phoneHref"
                  class="hover:text-soft-white"
                >{{ CONTACT.phoneDisplay }}</a>
                ·
                <a
                  :href="CONTACT.instagramUrl"
                  target="_blank"
                  rel="noopener"
                  class="hover:text-soft-white"
                >{{ CONTACT.instagramHandle }}</a>
              </span>
            </address>
          </div>
        </div>

        <div>
          <h2 class="text-[11px] font-semibold uppercase tracking-[0.16em] text-soft-white/55 md:text-xs md:tracking-[0.18em]">
            Jam Operasional
          </h2>
          <p class="mt-3 text-[12.5px] text-soft-white/80 md:mt-4 md:text-sm">
            <b class="text-soft-white">Setiap hari</b><br>10.00–21.00
          </p>
          <div
            aria-hidden="true"
            class="mt-3.5 flex items-center gap-2"
          >
            <span class="h-px w-7 bg-champagne" />
            <span class="size-[5px] rotate-45 bg-champagne" />
          </div>
        </div>
      </div>

      <div class="mt-7 flex flex-col gap-1 border-t border-soft-white/15 pt-3.5 text-[10.5px] leading-relaxed text-soft-white/60 md:mt-12 md:flex-row md:items-center md:justify-between md:gap-6 md:py-5 md:text-xs">
        <span>© {{ new Date().getFullYear() }} Meysa Beauty Studio · Logo &amp; foto pada halaman ini masih placeholder</span>
        <span>Konsep website untuk presentasi — bukan situs resmi Meysa Beauty Studio.</span>
      </div>
    </div>
  </footer>
</template>
