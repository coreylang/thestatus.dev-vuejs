<script setup>
import { useRoute } from 'vue-router'
import { computed } from 'vue'

import footerLogo from '../assets/footer-logo.png'

const route = useRoute()

const hideLinks = computed(() => {
  return ['/contact', '/demo'].includes(route.path)
})
</script>

<template>
  <footer class="mt-auto bg-[var(--color-surface)] border-t border-ink-100 dark:border-ink-800">
    <div class="mx-auto max-w-7xl px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="flex items-center gap-2">
        <img :src="footerLogo" alt="The Status" class="w-30" />
      </div>

      <nav class="flex gap-6 text-sm font-medium">

        <router-link to="/" v-if="hideLinks" class="hover:text-basil-600">Home</router-link>
        <a href="#top" v-if="!hideLinks">Home</a>
        <a href="#how-it-works" v-if="!hideLinks" class="hover:text-citrus-600">How It Works </a>
        <a href="#faq" v-if="!hideLinks" class="hover:text-blueberry-600">FAQ</a>
        <a href="#about" v-if="!hideLinks" class="hover:text-eggplant-600">About</a>
        <router-link to="/demo" class="hover:text-basil-600">Demo</router-link>
        <router-link to="/contact" class="hover:text-citrus-600">Contact</router-link>
      </nav>

      <div class="flex gap-4">
        <a href="#" class="text-ink-400 hover:text-tomato-600" aria-label="Twitter">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M19.633 7.997c.013.18.013.36.013.54 0 5.49-4.178 11.82-11.82 11.82-2.35 0-4.54-.69-6.38-1.87.33.04.65.06.99.06 1.95 0 3.74-.66 5.16-1.77a4.16 4.16 0 0 1-3.88-2.88c.25.04.5.07.76.07.36 0 .72-.05 1.05-.14a4.15 4.15 0 0 1-3.33-4.07v-.05c.56.31 1.2.5 1.88.52a4.15 4.15 0 0 1-1.85-3.46c0-.76.2-1.47.56-2.08a11.8 11.8 0 0 0 8.57 4.35 4.69 4.69 0 0 1-.1-.95 4.15 4.15 0 0 1 7.18-2.84 8.2 8.2 0 0 0 2.63-1 4.13 4.13 0 0 1-1.82 2.29 8.3 8.3 0 0 0 2.39-.65 8.9 8.9 0 0 1-2.08 2.16z"/>
          </svg>
        </a>
        <a href="#" class="text-ink-400 hover:text-blueberry-600" aria-label="Instagram">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 3.25a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm0 1.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.25-.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z"/>
          </svg>
        </a>
      </div>
    </div>

    <div class="border-t border-ink-100 dark:border-ink-800 py-4 text-center text-xs text-ink-500">
      &copy; 2025 The Status. All rights reserved.
    </div>
  </footer>
</template>
