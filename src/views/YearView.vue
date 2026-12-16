<script setup>
import { computed } from 'vue'
import { getYear } from '../years'
import { useYearHead } from '../composables'
import PageHeader from '../components/PageHeader.vue'
import ContestTabs from '../components/ContestTabs.vue'
import PageFooter from '../components/PageFooter.vue'
import BackToTop from '../components/BackToTop.vue'

const props = defineProps({ year: { type: Number, required: true } })
const config = computed(() => getYear(props.year))
useYearHead(config)

// "THE 2026 ASSETWISE PHOTO CONTEST" -> highlight the word PHOTO
const headingParts = computed(() => config.value.heading.split('PHOTO'))
</script>

<template>
  <div v-if="config" class="App">
    <PageHeader :banner="config.banner" />
    <section id="pageBody" class="bg-[#f9f9f9]">
      <section class="intro-text px-2 md:px-0 py-10 bg-white border-y-[1px] border-y-stone-300">
        <div class="container mx-auto text-center">
          <p class="text-[26px] leading-[28px]">
            <span class="font-semibold">Assetwise</span> ร่วมกับ
            <span class="font-semibold">สมาคมถ่ายภาพแห่งประเทศไทย ในพระบรมราชูปถัมภ์</span><br />จัดโครงการประกวดภาพถ่าย
          </p>
          <h3 class="text-5xl font-semibold mt-4 mb-1">
            “{{ headingParts[0] }}<span class="text-primary">PHOTO</span>{{ headingParts[1] }}”
          </h3>
          <p class="text-[24px]">{{ config.introLine }}</p>
          <div class="h-7"></div>
        </div>
      </section>
      <ContestTabs :config="config" :key="config.year" />
    </section>
    <BackToTop />
    <PageFooter :config="config" />
  </div>
</template>
