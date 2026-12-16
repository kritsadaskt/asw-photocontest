<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const visible = ref(false)
const onScroll = () => { visible.value = window.scrollY > 500 }
const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

onMounted(() => { onScroll(); window.addEventListener('scroll', onScroll, { passive: true }) })
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <button
    aria-label="Back to top"
    class="animate__animated animate__faster fixed bottom-4 right-6 z-10 p-4 rounded-full bg-[#105596] shadow-lg"
    :class="visible ? 'animate__slideInUp' : 'hidden'"
    @click="toTop"
  >
    <svg width="20" height="20" fill="white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><path d="M201.4 105.4c12.5-12.5 32.8-12.5 45.3 0l192 192c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L224 173.3 54.6 342.6c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3l192-192z" /></svg>
  </button>
</template>
