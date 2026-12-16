import { createRouter, createWebHistory } from 'vue-router'
import YearView from './views/YearView.vue'
import { latestYear, getYear } from './years'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'latest', component: YearView, props: { year: latestYear } },
    {
      path: '/:year(\\d{4})',
      name: 'year',
      component: YearView,
      props: (route) => ({ year: Number(route.params.year) }),
      beforeEnter: (to) => (getYear(to.params.year) ? true : { name: 'latest' }),
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
