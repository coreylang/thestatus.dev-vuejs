<script setup>
import { ref, onMounted } from 'vue'

// Demo cycling statuses for the monitor preview
const statuses = [
  { name: 'Athena L.', status: 'Received', color: 'bg-blueberry-500' },
  { name: 'Athena L.', status: 'Preparing', color: 'bg-citrus-500' },
  { name: 'Athena L.', status: 'Ready', color: 'bg-basil-500' },
]

const current = ref(0)

onMounted(() => {
  setInterval(() => {
    current.value = (current.value + 1) % statuses.length
  }, 2500)
})
</script>

<template>
  <section id="about" class="relative bg-gradient-to-br from-eggplant-100 via-basil-100 to-citrus-100 py-20 px-6">
    <div class="mx-auto max-w-5xl grid gap-12 md:grid-cols-2 items-center">
      <!-- Text Content -->
      <div>
        <h2 class="font-display text-3xl md:text-4xl text-ink-300 dark:text-ink-50">
          About <span class="text-brand">The Status</span>
        </h2>
        <p class="mt-4 text-lg text-ink-500 dark:text-ink-300">
          Waiting for food can feel uncertain — customers often wonder if their order
          was received, how long it will take, or if it’s ready. <span class="font-semibold">The Status</span>
          solves this by giving diners real‑time visibility into their order’s journey.
        </p>
        <p class="mt-4 text-lg text-ink-500 dark:text-ink-300">
          Restaurants can display <span class="font-semibold">The Status</span> on a large monitor in the waiting area.
          Customers see their name and order status update instantly, reducing anxiety
          and cutting down on staff interruptions.
        </p>
      </div>

      <!-- Monitor Preview -->
      <div class="relative rounded-xl bg-white dark:bg-ink-800 shadow-[--shadow-floating] p-6">
        <h3 class="font-semibold text-lg text-ink-300 dark:text-ink-50 mb-4">
          Restaurant Monitor Preview
        </h3>
        <div class="space-y-4">
          <transition name="fade" mode="out-in">
            <div
              :key="statuses[current].status"
              class="flex items-center justify-between rounded-lg border border-ink-200 dark:border-ink-700 p-4"
            >
              <div>
                <p class="font-medium text-ink-300 dark:text-ink-50">
                  {{ statuses[current].name }}
                </p>
                <p class="text-sm text-ink-500 dark:text-ink-300">Order</p>
              </div>
              <span
                class="inline-block rounded-full px-4 py-1 text-white font-semibold"
                :class="statuses[current].color"
              >
                {{ statuses[current].status }}
              </span>
            </div>
          </transition>
          <div class="flex items-center justify-between rounded-lg border border-ink-200 dark:border-ink-700 p-4">
            <div>
              <p class="font-medium text-ink-300 dark:text-ink-50">Marcus T.</p>
              <p class="text-sm text-ink-500 dark:text-ink-300">Order</p>
            </div>
            <span class="inline-block rounded-full px-4 py-1 text-white font-semibold bg-citrus-500">
              Preparing
            </span>
          </div>
          <div class="flex items-center justify-between rounded-lg border border-ink-200 dark:border-ink-700 p-4">
            <div>
              <p class="font-medium text-ink-300 dark:text-ink-50">Sofia R.</p>
              <p class="text-sm text-ink-500 dark:text-ink-300">Order</p>
            </div>
            <span class="inline-block rounded-full px-4 py-1 text-white font-semibold bg-basil-500">
              Ready
            </span>
          </div>
        </div>
      </div>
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
