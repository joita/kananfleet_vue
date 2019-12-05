import Vue from 'vue'
import Router from 'vue-router'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _618942d7 = () => interopDefault(import('..\\pages\\recepcionTaller.vue' /* webpackChunkName: "pages_recepcionTaller" */))
const _4074572f = () => interopDefault(import('..\\pages\\index.vue' /* webpackChunkName: "pages_index" */))

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: decodeURI('/'),
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/recepcionTaller",
    component: _618942d7,
    name: "recepcionTaller"
  }, {
    path: "/:id?",
    component: _4074572f,
    name: "index"
  }],

  fallback: false
}

export function createRouter () {
  return new Router(routerOptions)
}
