<script setup>
import { ref } from "vue";
import logo from "/src/assets/images/logo.png";

const isMenuOpen = ref(false);
</script>

<template>
  <header class="bg-white shadow-md fixed w-full z-50 mb-10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <img :src="logo" alt="Logo" class="h-10 w-auto" />
        </div>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex space-x-6 items-center">
          <a
            href="/"
            class="text-gray-700 hover:text-green-500 font-medium transition"
            >Home</a
          >
          <a
            href="/about"
            class="text-gray-700 hover:text-green-500 font-medium transition"
            >About</a
          >
          <a
            href="/services"
            class="text-gray-700 hover:text-green-500 font-medium transition"
            >Services</a
          >
          <a
            href="/contact"
            class="text-gray-700 hover:text-green-500 font-medium transition"
            >Contact</a
          >
          <router-link
            class="ml-4 bg-green-500 text-white px-4 py-2 rounded-xl font-bold hover:bg-green-600 transition"
            to="/login"
            >Login</router-link
          >
        </nav>

        <!-- Mobile Menu Button -->
        <div class="md:hidden flex items-center">
          <button
            @click="isMenuOpen = !isMenuOpen"
            class="text-gray-700 hover:text-green-500 focus:outline-none focus:ring-2 focus:ring-green-500 rounded"
          >
            <svg
              v-if="!isMenuOpen"
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <svg
              v-else
              xmlns="http://www.w3.org/2000/svg"
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide-down">
      <div v-if="isMenuOpen" class="md:hidden bg-white shadow-lg">
        <nav class="px-4 pt-4 pb-6 space-y-2">
          <a
            href="/"
            class="block text-gray-700 hover:text-green-500 font-medium transition"
            >Home</a
          >
          <a
            href="/about"
            class="block text-gray-700 hover:text-green-500 font-medium transition"
            >About</a
          >
          <a
            href="/services"
            class="block text-gray-700 hover:text-green-500 font-medium transition"
            >Services</a
          >
          <a
            href="/contact"
            class="block text-gray-700 hover:text-green-500 font-medium transition"
            >Contact</a
          >
          <button
            class="w-full mt-2 bg-green-500 text-white px-4 py-2 rounded-xl font-bold hover:bg-green-600 transition"
          >
            Login
          </button>
        </nav>
      </div>
    </transition>
  </header>
</template>

<style scoped>
/* Slide down animation for mobile menu */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: max-height 0.3s ease-in-out, opacity 0.3s ease-in-out;
}
.slide-down-enter-from,
.slide-down-leave-to {
  max-height: 0;
  opacity: 0;
}
.slide-down-enter-to,
.slide-down-leave-from {
  max-height: 500px;
  opacity: 1;
}
</style>
