<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow: string
  description?: string
  align?: 'left' | 'center'
  ornament?: boolean
}>(), {
  description: undefined,
  align: 'left',
  ornament: true
})
</script>

<template>
  <div :class="align === 'center' ? 'text-center' : ''">
    <p class="text-[13px] font-semibold uppercase tracking-[0.22em] text-burgundy">
      {{ eyebrow }}
    </p>

    <h2 class="mt-3 font-display text-[27px] font-semibold leading-[1.15] text-charcoal text-pretty md:text-4xl md:leading-[1.1]">
      <slot />
    </h2>

    <div
      v-if="ornament"
      aria-hidden="true"
      class="mt-3.5 flex items-center gap-2.5 md:mt-4"
      :class="align === 'center' ? 'justify-center' : ''"
    >
      <span class="h-px w-8 bg-champagne md:w-10" />
      <span class="size-1.5 rotate-45 bg-champagne" />
      <span class="h-px w-8 bg-champagne md:w-10" />
    </div>

    <p
      v-if="description"
      class="mt-4 text-[15px] leading-relaxed text-warm-gray md:text-base"
      :class="align === 'center' ? 'mx-auto max-w-xl' : 'max-w-xl'"
    >
      {{ description }}
    </p>
  </div>
</template>
