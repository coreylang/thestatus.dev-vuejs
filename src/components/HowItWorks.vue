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
  <section id="how-it-works" class="relative bg-gradient-to-br from-basil-100 via-citrus-100 to-eggplant-100 py-20 px-6">
    <div class="mx-auto max-w-5xl text-center">
      <h2 class="font-display text-3xl md:text-4xl text-ink-300 dark:text-ink-50">
        How It Works
      </h2>
      <p class="mt-4 text-lg text-ink-300 dark:text-ink-300 max-w-2xl mx-auto">
        <span class="font-semibold">The Status</span> keeps your customers in the loop. 
        As soon as an order is placed, the system updates in real time — showing the customer’s name and their order status.
      </p>
    </div>

    <div class="mt-16 grid gap-12 md:grid-cols-3 max-w-5xl mx-auto">
      <div class="flex flex-col items-center text-center">
        <div class="flex h-16 w-16 items-center justify-center rounded-full bg-blueberry-500 text-white text-xl font-bold shadow-[--shadow-subtle]">1</div>
        <h3 class="mt-6 font-semibold text-xl text-ink-300 dark:text-ink-50">Order Received</h3>
        <p class="mt-2 text-ink-400 dark:text-ink-300">A new order comes in. The customer’s name and “Received” status appear instantly on the order screen.</p>
      </div>
      <div class="flex flex-col items-center text-center">
        <div class="flex h-16 w-16 items-center justify-center rounded-full bg-citrus-500 text-white text-xl font-bold shadow-[--shadow-subtle]">2</div>
        <h3 class="mt-6 font-semibold text-xl text-ink-300 dark:text-ink-50">Preparing</h3>
        <p class="mt-2 text-ink-400 dark:text-ink-300">As the kitchen starts cooking, the status updates to “Preparing” — keeping the customer engaged and informed.</p>
      </div>
      <div class="flex flex-col items-center text-center">
        <div class="flex h-16 w-16 items-center justify-center rounded-full bg-basil-500 text-white text-xl font-bold shadow-[--shadow-subtle]">3</div>
        <h3 class="mt-6 font-semibold text-xl text-ink-300 dark:text-ink-50">Ready</h3>
        <p class="mt-2 text-ink-400 dark:text-ink-300">Once the order is complete, the status flips to “Ready” — signaling it’s time to serve or pick up.</p>
      </div>
    </div>

    <div class="mt-20 flex justify-center">
      <div class="relative w-full max-w-md rounded-xl bg-white dark:bg-ink-800 shadow-[var(--shadow-elevated)] p-6 text-left">
        <h4 class="font-semibold text-lg text-ink-300 dark:text-ink-50">Live Demo</h4>
        <p class="mt-1 text-sm pb-2.5 text-ink-300 dark:text-ink-300 border-b border-ink-700">Order Status Screen</p>

        <div class="mt-6 flex items-center justify-between">
          <div>
            <p class="font-medium text-ink-300 dark:text-ink-50">Athena L.</p>
            <p class="text-sm text-ink-300 dark:text-ink-300">Customer</p>
          </div>

          <transition name="fade" mode="out-in">
            <span
              :key="statuses[current].label"
              class="inline-block rounded-full px-4 py-1 text-white font-semibold"
              :class="statuses[current].color"
            >
              {{ statuses[current].label }}
            </span>
          </transition>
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
