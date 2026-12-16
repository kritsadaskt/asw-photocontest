<script setup>
import { ref } from 'vue'
import { TabGroup, TabList, Tab, TabPanels, TabPanel } from '@headlessui/vue'
import ImageLightbox from './ImageLightbox.vue'
import { fullName } from '../composables'

const props = defineProps({ config: { type: Object, required: true } })

const base = import.meta.env.BASE_URL // "/photocontest/"
const thumb = (contest, item) => `${base}${contest.path}/thumbnails/${item.url}.jpg`
const fullImage = (contest, item) => `${props.config.imageBase}${contest.s3path}/optimized/${item.url}.jpg`
const alt = (p) => `${p.imageName} โดย ${p.prefix}${p.name} ${p.lastname}`

const lightbox = ref(null)
const openLightbox = (contest, item) => {
  lightbox.value = {
    src: fullImage(contest, item),
    imageName: item.imageName,
    artist: fullName(item),
    description: item.imageDesc,
  }
}
</script>

<template>
  <TabGroup :default-index="0">
    <div class="container mx-auto">
      <TabList class="justify-center text-md md:text-2xl font-semibold leading-none grid grid-cols-2 py-[15px]">
        <Tab
          v-for="contest in config.contests"
          :key="contest.key"
          class="uppercase whitespace-pre-line text-[#6d6e71] hover:text-[#333] ui-selected:text-[#333] xl:px-[20%] xl:py-[20px] font-DBHeavent text-[24px] md:text-[36px] leading-none first:border-r-4 border-[#58595b] focus-visible:outline-0 cursor-pointer"
        >
          {{ contest.contestLabel }}
        </Tab>
      </TabList>
    </div>

    <TabPanels class="bg-white">
      <TabPanel v-for="contest in config.contests" :key="contest.key">
        <Transition appear enter-active-class="transition-opacity duration-500" enter-from-class="opacity-0" enter-to-class="opacity-100">
          <div class="winnerBox bg-[#fff4d4]">
            <div class="container mx-auto">
              <div class="grid grid-cols-1 md:grid-cols-5 xl:grid-cols-5 gap-0 md:gap-3 lg:gap-2 xl:gap-4">
                <div class="details col-span-2 px-4 2xl:px-0 pt-5 xl:pt-10">
                  <h2 class="text-[3rem] xl:text-[5rem] leading-[.75] font-bold text-primary pb-4 lg:pb-6">รางวัลชนะเลิศ</h2>
                  <h3 class="text-[2rem] xl:text-[2.6rem] leading-[.75] font-semibold pb-4 lg:pb-6">
                    <template v-for="(line, i) in config.winnerPrize" :key="i">
                      <br v-if="i > 0" />{{ line }}
                    </template>
                  </h3>
                  <h3 class="text-4xl md:text-[3rem] mb-5 font-medium leading-[.9] pr-8 whitespace-pre-line uppercase">{{ contest.contestLabel }}</h3>
                  <p class="text-xl lg:text-2xl lg:leading-[.8]"><span class="font-semibold inline-block w-auto lg:w-[85px]">ศิลปิน</span> {{ fullName(contest.winner) }}</p>
                  <p class="text-xl lg:text-2xl"><span class="font-semibold inline-block w-auto lg:w-[85px]">ชื่อภาพ</span> {{ contest.winner.imageName }}</p>
                  <p class="text-xl lg:text-2xl leading-tight lg:leading-[.9] mb-5"><span class="font-semibold">คำบรรยาย</span> {{ contest.winner.imageDesc }}</p>
                </div>
                <div class="image-thumb md:col-span-3 xl:col-span-3">
                  <img :alt="alt(contest.winner)" :src="thumb(contest, contest.winner)" />
                </div>
              </div>
            </div>
          </div>
        </Transition>

        <div class="container mx-auto pt-10 pb-2 px-3 md:py-10 2xl:px-0 xl:py-16">
          <p class="font-semibold text-[2rem] leading-4 lg:text-[2.5rem]">รางวัลดีเด่น จำนวน {{ config.awardsCount }} รางวัล</p>
          <hr class="border border-black mt-4 mb-3" />
          <div class="awards-listed pb-5">
            <p class="text-xl lg:text-2xl mb-4">ภายใต้หัวข้อ {{ contest.contestDesc }}</p>
            <div class="columns-1 min-[750px]:columns-2 min-[900px]:columns-3 gap-[10px]">
              <img
                v-for="item in contest.awards"
                :key="item.id"
                :alt="alt(item)"
                :src="thumb(contest, item)"
                loading="lazy"
                class="w-full mb-[10px] break-inside-avoid cursor-pointer hover:opacity-80 transition-all"
                @click="openLightbox(contest, item)"
              />
            </div>
          </div>
        </div>
      </TabPanel>
    </TabPanels>
  </TabGroup>

  <ImageLightbox v-if="lightbox" v-bind="lightbox" @close="lightbox = null" />
</template>
