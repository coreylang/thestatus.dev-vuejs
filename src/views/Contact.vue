<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
const submitted = ref(false)

function handleSubmit() {
  // Normally you'd send data to a backend here
  submitted.value = true

  // Reset form fields (optional)
  name.value = ''
  email.value = ''
  message.value = ''
}
</script>

<template>
  <section class="min-h-screen bg-gradient-to-br from-basil-100 via-citrus-100 to-blueberry-100 py-20 px-6 flex items-center justify-center">
    <div class="w-full max-w-lg bg-white dark:bg-ink-800 rounded-xl shadow-lg p-8">
      <h1 class="font-display text-3xl text-ink-300 dark:text-ink-50 mb-6">Contact Us</h1>

      <form v-if="!submitted" @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-ink-400 dark:text-ink-300">Name</label>
          <input
            v-model="name"
            type="text"
            required
            class="mt-1 w-full rounded-md border text-black border-ink-500 dark:border-ink-600 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-ink-400 dark:text-ink-300">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="mt-1 w-full rounded-md border text-black border-ink-500 dark:border-ink-600 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-ink-400 dark:text-ink-300">Message</label>
          <textarea
            v-model="message"
            rows="4"
            required
            class="mt-1 w-full rounded-md border text-black border-ink-500 dark:border-ink-600 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand"
          ></textarea>
        </div>

        <button
          type="submit"
          class="w-full rounded-lg bg-brand px-4 py-2 font-semibold text-white shadow hover:shadow-lg transition"
        >
          Submit
        </button>
      </form>

      <!-- Success Message -->
      <div v-else class="text-center py-12">
        <h2 class="text-2xl font-semibold text-basil-600 dark:text-basil-400">Message sent successfully!</h2>
        <p class="mt-2 text-ink-600 dark:text-ink-300">We’ll get back to you shortly.</p>
      </div>
    </div>
  </section>
</template>
