import Vue from 'vue'
import Router from 'vue-router'
import { interopDefault } from './utils'
import scrollBehavior from './router.scrollBehavior.js'

const _731c9ed0 = () => interopDefault(import('..\\pages\\recepcionTaller.vue' /* webpackChunkName: "pages_recepcionTaller" */))
const _33d5d230 = () => interopDefault(import('..\\pages\\index.vue' /* webpackChunkName: "pages_index" */))

Vue.use(Router)

export const routerOptions = {
  mode: 'history',
  base: decodeURI('/'),
  linkActiveClass: 'nuxt-link-active',
  linkExactActiveClass: 'nuxt-link-exact-active',
  scrollBehavior,

  routes: [{
    path: "/recepcionTaller",
    component: _731c9ed0,
    name: "recepcionTaller"
  }, {
    path: "/",
    component: _33d5d230,
    name: "index"
  }],

  fallback: false
}

export function createRouter () {
  return new Router(routerOptions)
}
