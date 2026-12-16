<script setup>
const props = defineProps({ banner: { type: Object, required: true } })
const img = (name) => new URL(`../assets/img/${name}`, import.meta.url).href
</script>

<template>
  <header id="pageHeader" class="lg:bg-[#333]">
    <picture>
      <source media="(max-width: 520px)" :srcset="img(banner.mobile)" />
      <source media="(max-width: 820px)" :srcset="img(banner.desktop)" />
      <img :src="img(banner.desktop)" :alt="banner.alt" class="w-full" />
    </picture>
  </header>
</template>
