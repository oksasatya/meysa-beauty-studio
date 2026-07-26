<script setup lang="ts">
const isMenuOpen = ref(false)
const route = useRoute()

// Close the mobile sheet whenever navigation happens (all links are in-page anchors).
watch(() => route.hash, () => {
  isMenuOpen.value = false
})
</script>

<template>
  <div>
    <p class="bg-burgundy px-4 py-2 text-center text-[11px] leading-relaxed text-soft-white md:px-6 md:py-2.5 md:text-[13px] md:tracking-[0.02em]">
      Buka setiap hari 10.00–21.00 · Reservasi lebih mudah melalui WhatsApp.
    </p>

    <header class="sticky top-0 z-40 border-b border-taupe bg-soft-white/85 backdrop-blur-md">
      <div class="mx-auto flex h-15 max-w-[1120px] items-center gap-9 px-4 md:h-18 md:px-6">
        <a
          href="#beranda"
          class="flex items-baseline gap-2 md:gap-2.5"
        >
          <span class="font-display text-[22px] font-semibold leading-none text-charcoal md:text-[27px]">Meysa</span>
          <span class="text-[8px] font-semibold uppercase tracking-[0.26em] text-warm-gray md:text-[10px] md:tracking-[0.28em]">Beauty Studio</span>
        </a>

        <nav
          class="hidden flex-1 justify-center gap-7 lg:flex"
          aria-label="Navigasi utama"
        >
          <a
            v-for="link in NAV_LINKS"
            :key="link.href"
            :href="link.href"
            class="border-b-2 border-transparent py-6 text-sm font-semibold text-warm-gray transition-colors duration-150 ease-soft hover:text-burgundy"
          >
            {{ link.label }}
          </a>
        </nav>

        <div class="ml-auto flex items-center gap-2.5 lg:ml-0">
          <a
            :href="waLink()"
            target="_blank"
            rel="noopener"
            class="inline-flex size-11 items-center justify-center rounded-full bg-burgundy text-soft-white transition-colors duration-150 ease-soft hover:bg-burgundy-deep lg:hidden"
            aria-label="Reservasi via WhatsApp"
          >
            <UIcon
              name="i-simple-icons-whatsapp"
              class="size-[19px]"
            />
          </a>

          <a
            :href="waLink()"
            target="_blank"
            rel="noopener"
            class="hidden items-center justify-center gap-2.5 rounded-full bg-burgundy px-6 py-3 text-sm font-semibold leading-tight text-soft-white transition-colors duration-150 ease-soft hover:bg-burgundy-deep active:translate-y-px lg:inline-flex"
          >
            <UIcon
              name="i-simple-icons-whatsapp"
              class="size-4 shrink-0"
            />
            Reservasi Sekarang
          </a>

          <button
            type="button"
            class="inline-flex size-11 items-center justify-center rounded-full border border-taupe bg-soft-white text-charcoal lg:hidden"
            :aria-expanded="isMenuOpen"
            aria-controls="mobile-nav"
            :aria-label="isMenuOpen ? 'Tutup menu' : 'Buka menu'"
            @click="isMenuOpen = !isMenuOpen"
          >
            <UIcon
              :name="isMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
              class="size-[19px]"
            />
          </button>
        </div>
      </div>

      <nav
        v-if="isMenuOpen"
        id="mobile-nav"
        class="border-t border-taupe bg-soft-white px-4 py-2 lg:hidden"
        aria-label="Navigasi mobile"
        @keydown.esc="isMenuOpen = false"
      >
        <a
          v-for="link in NAV_LINKS"
          :key="link.href"
          :href="link.href"
          class="flex min-h-11 items-center border-b border-taupe/60 text-[15px] font-semibold text-charcoal last:border-0"
          @click="isMenuOpen = false"
        >
          {{ link.label }}
        </a>
      </nav>
    </header>
  </div>
</template>
