<script setup>
import { ref, onMounted } from 'vue'

const statuses = [
  { label: 'Received', color: 'bg-blueberry-500' },
  { label: 'Preparing', color: 'bg-citrus-500' },
  { label: 'Ready', color: 'bg-basil-500' },
]

const current = ref(0)

onMounted(() => {
  setInterval(() => {
    current.value = (current.value + 1) % statuses.length
  }, 2500)
})
</script>

<template>
  <section
    id="hero"
    class="relative flex flex-col items-center justify-center text-center min-h-[70vh] px-6
           bg-gradient-to-br from-basil-100 via-citrus-100 to-tomato-100 shadow-lg"
  >
    <div class="relative z-10 max-w-2xl">
      <h1 class="font-display text-4xl md:text-6xl text-blueberry-600 dark:text-ink-50 drop-shadow-md">
        Track Your <span class="font-semibold text-blue-800">Order</span> in <span class="font-semibold text-blue-800">Real Time</span>
      </h1>
      <p class="mt-4 text-lg text-ink-300 dark:text-ink-300">
        Athena L.’s order status
      </p>
      <transition name="fade" mode="out-in">
        <span
          :key="statuses[current].label"
          class="mt-8 inline-block rounded-full px-6 py-2 text-white font-semibold text-lg"
          :class="statuses[current].color"
        >
          {{ statuses[current].label }}
        </span>
      </transition>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.6s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
