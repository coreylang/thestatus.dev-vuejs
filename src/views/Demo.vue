<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Example orders cycling through statuses
const orders = ref([
  { name: 'Athena L.', statuses: ['Received', 'Preparing', 'Ready'], current: 0 },
  { name: 'Marcus T.', statuses: ['Received', 'Preparing', 'Ready'], current: 1 },
  { name: 'Sofia R.', statuses: ['Received', 'Preparing', 'Ready'], current: 2 },
])

// Map statuses to brand colors
const statusColors = {
  Received: 'bg-blueberry-500',
  Preparing: 'bg-citrus-500',
  Ready: 'bg-basil-500',
}

// Live clock state
const now = ref(new Date())

let statusTimer
let clockTimer

onMounted(() => {
  statusTimer = setInterval(() => {
    orders.value = orders.value.map(order => {
      const next = (order.current + 1) % order.statuses.length
      return { ...order, current: next }
    })
  }, 3000)

  clockTimer = setInterval(() => {
    now.value = new Date()
  }, 1000)
})

onUnmounted(() => {
  clearInterval(statusTimer)
  clearInterval(clockTimer)
})

// Simple time/date formatters
const timeString = () =>
  now.value.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })

const dateString = () =>
  now.value.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })
</script>

<template>
  <section class="relative min-h-screen bg-ink-900 text-white flex flex-col items-center justify-center px-6 py-12">
    <div class="absolute top-4 right-4 text-right select-none">
      <div class="text-sm text-ink-400">{{ dateString() }}</div>
      <div class="text-2xl text-ink-300 font-semibold tracking-wider drop-shadow-md">{{ timeString() }}</div>
    </div>

    <h1 class="font-display text-4xl md:text-6xl font-bold mb-12 text-brand drop-shadow-lg">
      Order Status Monitor
    </h1>
    <div
      v-for="order in orders"
      :key="order.name"
      class="w-full max-w-3xl flex items-center justify-between rounded-lg bg-ink-800 mb-5 shadow-lg p-6"
    >
      <div>
        <p class="text-ink-300 font-semibold text-xl">{{ order.name }}</p>
        <p class="text-sm text-ink-400">Order</p>
      </div>
      <span
        class="inline-block rounded-full px-6 py-2 font-semibold text-white text-lg transition-all duration-700 ease-in-out"
        :class="statusColors[order.statuses[order.current]]"
      >
        {{ order.statuses[order.current] }}
      </span>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.6s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
