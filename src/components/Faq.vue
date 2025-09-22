<script setup lang="ts">
import { ref } from 'vue'

const faqs = [
  {
    q: "What is The Status?",
    a: "The Status is a real-time food order tracking system. As soon as an order is placed, it appears on the order status screen with the customer’s name and current status."
  },
  {
    q: "How does it update?",
    a: "The system automatically updates as the kitchen progresses. Orders move from Received → Preparing → Ready without manual refresh."
  },
  {
    q: "Can customers see their name?",
    a: "Yes. Each order displays the customer’s first name and last initial, so they can easily identify their order while keeping privacy intact."
  },
  {
    q: "Does it work on mobile?",
    a: "Absolutely. The Status is designed to be responsive, so customers can check their order status on phones, tablets, or large in-store displays."
  },
  {
    q: "Can I customize the theme?",
    a: "Yes. The Status supports brand theming with semantic tokens, so you can align colors, fonts, and styles with your restaurant’s identity."
  }
]

const openIndex = ref<number | null>(null)
function toggle(index: number) {
  openIndex.value = openIndex.value === index ? null : index
}
</script>

<template>
  <section id="faq" class="bg-gradient-to-br from-citrus-100 via-basil-100 to-blueberry-100 py-20 px-6">
    <div class="mx-auto max-w-4xl">
      <h2 class="text-center font-display text-3xl md:text-4xl text-ink-300 dark:text-ink-50">
        Frequently Asked Questions
      </h2>

      <!-- Accordion -->
      <div class="mt-12 space-y-4">
        <div
          v-for="(item, i) in faqs"
          :key="i"
          class="rounded-lg bg-white dark:bg-ink-800 shadow-[var(--shadow-subtle)] overflow-hidden"
        >
          <!-- Question -->
          <button
            @click="toggle(i)"
            class="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-lg text-brand focus:outline-none"
          >
            <span>{{ item.q }}</span>
            <svg
              :class="['h-5 w-5 transition-transform duration-300', openIndex === i ? 'rotate-180' : 'rotate-0']"
              xmlns="http://www.w3.org/2000/svg"
              fill="none" viewBox="0 0 24 24" stroke="currentColor"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          <!-- Answer -->
          <transition name="accordion">
            <div v-show="openIndex === i" class="px-6 pb-4 text-ink-600 dark:text-ink-300">
              {{ item.a }}
            </div>
          </transition>
        </div>
      </div>

      <div class="mt-16 text-center">
        <h3 class="text-xl font-semibold text-ink-300 dark:text-ink-50">
          Still have questions?
        </h3>
        <p class="mt-2 text-ink-500 dark:text-ink-300">
          We’d love to help you learn more about <span class="font-semibold">The Status</span>.
        </p>
        <a
          href="/contact"
          class="mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-white shadow-[var(--shadow-subtle)] hover:shadow-[var(--shadow-floating)] transition"
        >
          Contact Us
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.accordion-enter-active,
.accordion-leave-active {
  transition: all 0.3s ease;
}
.accordion-enter-from,
.accordion-leave-to {
  max-height: 0;
  opacity: 0;
}
.accordion-enter-to,
.accordion-leave-from {
  max-height: 200px;
  opacity: 1;
}
</style>
