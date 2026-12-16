<script setup>
import { onMounted, onBeforeUnmount } from 'vue'

defineProps({
  src: String,
  imageName: String,
  artist: String,
  description: String,
})
const emit = defineEmits(['close'])

const onKey = (e) => { if (e.key === 'Escape') emit('close') }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="fixed flex flex-col justify-center bg-stone-800/95 w-full h-full z-30 top-0 left-0" @click="emit('close')">
    <button class="w-[40px] h-auto p-3 absolute top-3 right-5" aria-label="Close" @click.stop="emit('close')">
      <svg class="fill-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M310.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L160 210.7 54.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L114.7 256 9.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 301.3 265.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L205.3 256 310.6 150.6z" /></svg>
    </button>
    <img class="align-center h-auto lg:h-4/5 mx-auto mb-3 justify-center" :src="src" alt="" />
    <div class="w-4/5 lg:w-3/5 mx-auto">
      <p class="text-2xl text-center font-semibold text-white">ชื่อภาพ "{{ imageName }}"</p>
      <p class="text-xl text-center font-semibold text-white">ศิลปิน : {{ artist }}</p>
      <p class="text-[16px] leading-tight md:text-xl text-center text-slate-200">{{ description }}</p>
    </div>
  </div>
</template>
