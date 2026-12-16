<script setup>
import { computed } from 'vue'
import { otherYears } from '../years'

const props = defineProps({ config: { type: Object, required: true } })
const others = computed(() => otherYears(props.config.year))
const logo = (name) => new URL(`../assets/img/${name}`, import.meta.url).href
</script>

<template>
  <footer class="pt-7">
    <div class="container mx-auto gap-0 md:gap-5 grid md:grid-cols-3 px-3 2xl:px-0">
      <div class="juries col-span-2">
        <h4 class="font-semibold text-3xl md:text-4xl mb-2 md:mb-4">คณะกรรมการตัดสิน - The Panel of Judges</h4>
        <div class="juries-listed sm:w-100">
          <ul>
            <li v-for="j in config.juries" :key="j.name" class="mb-3">
              <div class="line1 text-[20px] md:text-[24px] leading-tight">
                <strong class="font-semibold block md:inline-block">{{ j.name }}</strong> {{ j.position }}
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div class="mt-4 md:mt-0">
        <h4 class="font-semibold text-3xl md:text-4xl mb-4">สนับสนุนโดย</h4>
        <div class="footer-sponsors-logo flex items-center mb-5">
          <a title="assetwise.co.th" href="https://assetwise.co.th" target="_blank" rel="noreferrer" class="footer-sponsor-link w-1/6 mr-6">
            <img :src="logo('asw-logo-sq.png')" alt="AssetWise" />
          </a>
          <a title="rpst.or.th" href="http://www.rpst.or.th/" target="_blank" rel="noreferrer" class="footer-sponsor-link w-1/4 mr-6">
            <img :src="logo('rpst-logo.png')" alt="RPST" />
          </a>
        </div>
        <div class="h-5"></div>
        <h4 class="font-semibold text-3xl md:text-4xl mb-2">การประกวดปีที่ผ่านมา</h4>
        <ul class="text-[22px] md:text-[26px] flex gap-2">
          <li v-for="(y, i) in others" :key="y.year">
            <!-- Frozen React years are separate pages -> normal link, same tab -->
            <a v-if="y.external" :href="y.href" class="underline md:no-underline md:hover:underline">{{ y.year }}<template v-if="i < others.length - 1">,</template></a>
            <router-link v-else :to="y.to" class="underline md:no-underline md:hover:underline">{{ y.year }}<template v-if="i < others.length - 1">,</template></router-link>
          </li>
        </ul>
      </div>
    </div>

    <div class="copyright pt-2 pb-2 mt-4 px-3 2xl:px-0">
      <div class="container mx-auto grid md:grid-cols-2">
        <div class="copyright-txt text-center sm:text-left text-[#105596]">© Copyright ASSETWISE PHOTO CONTEST {{ config.year }}. All Rights Reserved.</div>
        <div class="socialIcons flex space-x-2 justify-center items-center sm:justify-end py-3 md:py-0">
          <a href="https://www.facebook.com/AssetWiseThailand" title="AssetWise Facebook" class="social-link">
            <svg class="h-5 fill-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" /></svg>
          </a>
          <a href="https://x.com/AssetwiseTH" title="AssetWise X" class="social-link">
            <svg xmlns="http://www.w3.org/2000/svg" class="fill-gray-500" width="24" height="24" viewBox="0 0 24 24">
              <path d="M10.053,7.988l5.631,8.024h-1.497L8.566,7.988H10.053z M21,6v12	c0,1.657-1.343,3-3,3H6c-1.657,0-3-1.343-3-3V6c0-1.657,1.343-3,3-3h12C19.657,3,21,4.343,21,6z M17.538,17l-4.186-5.99L16.774,7	h-1.311l-2.704,3.16L10.552,7H6.702l3.941,5.633L6.906,17h1.333l3.001-3.516L13.698,17H17.538z" />
            </svg>
          </a>
          <a href="mailto:info@assetwise.co.th" title="Email" class="social-link">
            <svg class="h-5 fill-gray-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M64 112c-8.8 0-16 7.2-16 16v22.1L220.5 291.7c20.7 17 50.4 17 71.1 0L464 150.1V128c0-8.8-7.2-16-16-16H64zM48 212.2V384c0 8.8 7.2 16 16 16H448c8.8 0 16-7.2 16-16V212.2L322 328.8c-38.4 31.5-93.7 31.5-132 0L48 212.2zM0 128C0 92.7 28.7 64 64 64H448c35.3 0 64 28.7 64 64V384c0 35.3-28.7 64-64 64H64c-35.3 0-64-28.7-64-64V128z" /></svg>
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
