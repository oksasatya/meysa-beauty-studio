<template>
  <div class="fixed inset-x-0 bottom-0 z-40 flex gap-2.5 border-t border-taupe bg-soft-white/95 px-3.5 py-2.5 shadow-[0_-8px_24px_rgb(107_35_51_/_0.08)] backdrop-blur-md lg:hidden">
    <a
      :href="waLink()"
      target="_blank"
      rel="noopener"
      class="inline-flex h-12 flex-1 items-center justify-center gap-2.5 rounded-full bg-burgundy text-[15px] font-semibold text-soft-white transition-colors duration-150 ease-soft hover:bg-burgundy-deep active:translate-y-px"
    >
      <UIcon
        name="i-simple-icons-whatsapp"
        class="size-[18px] shrink-0"
      />
      Reservasi via WhatsApp
    </a>
    <a
      :href="CONTACT.phoneHref"
      class="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-burgundy bg-soft-white text-burgundy"
      :aria-label="`Telepon ${CONTACT.phoneDisplay}`"
    >
      <UIcon
        name="i-lucide-phone"
        class="size-[19px]"
      />
    </a>
  </div>
</template>
