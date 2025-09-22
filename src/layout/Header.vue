<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { computed } from 'vue'

import headerLogo from '../assets/header-logo.png'

const route = useRoute()

const hideLinks = computed(() => {
  return ['/contact', '/demo'].includes(route.path)
})

const navOpen = ref(false)
</script>

<template>
  <header id="top" class="flex items-center justify-start px-4 py-3 bg-gradient-to-r from-basil-100 to-citrus-100 shadow-[var(--shadow-elevated)]">
    <button
      @click="navOpen = true"
      class="mr-3 flex flex-col justify-center gap-1.5 p-2 focus:outline-none"
      aria-label="Open menu"
    >
      <span class="block h-1 w-6 bg-blueberry-600"></span>
      <span class="block h-1 w-6 bg-blueberry-600"></span>
      <span class="block h-1 w-6 bg-blueberry-600"></span>
    </button>
    <img
      :src="headerLogo"
      alt="The Status"
      class="w-28"
    />
    <transition name="fade">
      <div
        v-if="navOpen"
        class="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-eggplant-100 via-basil-100 to-citrus-100 text-ink-900 dark:text-ink-100"
      >
        <button
          @click="navOpen = false"
          class="absolute top-4 right-4 text-4xl text-blueberry-600 focus:outline-none cursor-pointer"
          aria-label="Close menu"
        >
          &times;
        </button>

        <nav class="flex flex-col gap-8 text-2xl font-display text-ink-300">
          <router-link to="/" @click="navOpen = false" class="hover:text-blueberry-600">Home</router-link>
          <a href="#how-it-works" v-if="!hideLinks"  @click="navOpen = false" class="hover:text-blueberry-600">How It Works</a>
          <a href="#faq" v-if="!hideLinks"  @click="navOpen = false" class="hover:text-blueberry-600">FAQ</a>
          <a href="#about" v-if="!hideLinks"  @click="navOpen = false" class="hover:text-blueberry-600">About</a>
          <router-link to="/demo" @click="navOpen = false" class="hover:text-blueberry-600">Demo</router-link>
          <router-link to="/contact" @click="navOpen = false" class="hover:text-blueberry-600">Contact</router-link>
        </nav>
      </div>
    </transition>
  </header>
</template>

<style scoped>
/* Simple fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
