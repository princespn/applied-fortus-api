<template>
  <section class="relative bg-green-100 py-20 overflow-hidden">
    <!-- Decorative Bottom Curve -->
    <div
      class="absolute -bottom-16 left-0 w-full h-40 bg-green-50 rounded-t-full"
    ></div>

    <div class="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
      <h2
        class="text-4xl md:text-5xl font-bold text-green-900 text-center mb-12 animate-fade-slide"
      >
        What Our Customers Say
      </h2>

      <div class="relative">
        <!-- Testimonial Card -->
        <transition name="fade-slide" mode="out-in">
          <div
            key="testimonial-{{ currentIndex }}"
            class="bg-white shadow-2xl rounded-2xl p-10 text-green-900 space-y-4 md:space-y-6 transform hover:scale-105 transition-all duration-300"
          >
            <p class="text-lg md:text-xl italic">
              "{{ testimonials[currentIndex].quote }}"
            </p>
            <h3 class="font-semibold text-green-800 text-md md:text-lg">
              - {{ testimonials[currentIndex].name }}
            </h3>
            <p class="text-sm md:text-base text-green-700">
              {{ testimonials[currentIndex].position }}
            </p>
          </div>
        </transition>

        <!-- Navigation Buttons -->
        <div class="flex justify-between mt-8 md:mt-12">
          <button
            @click="prev"
            class="bg-green-200 hover:bg-green-300 text-green-800 px-5 py-2 rounded-full transition"
          >
            Prev
          </button>
          <button
            @click="next"
            class="bg-green-200 hover:bg-green-300 text-green-800 px-5 py-2 rounded-full transition"
          >
            Next
          </button>
        </div>

        <!-- Dots Indicator -->
        <div class="flex justify-center mt-6 space-x-2">
          <span
            v-for="(t, i) in testimonials"
            :key="i"
            :class="{
              'bg-green-700': i === currentIndex,
              'bg-green-300': i !== currentIndex,
            }"
            class="w-3 h-3 rounded-full transition"
          ></span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const testimonials = [
  {
    name: "Sarah M.",
    position: "Toronto, ON",
    quote:
      "I found the perfect car insurance at a great price! The process was simple and fast.",
  },
  {
    name: "David L.",
    position: "Ottawa, ON",
    quote:
      "Excellent service! The team guided me through my home insurance options effortlessly.",
  },
  {
    name: "Emily R.",
    position: "Vancouver, BC",
    quote:
      "I highly recommend their health insurance plans. Easy to manage online and very reliable.",
  },
];

const currentIndex = ref(0);

const next = () =>
  (currentIndex.value = (currentIndex.value + 1) % testimonials.length);
const prev = () =>
  (currentIndex.value =
    (currentIndex.value - 1 + testimonials.length) % testimonials.length);

// Auto-play carousel
setInterval(next, 6000);
</script>

<style>
.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
.fade-slide-enter-to,
.fade-slide-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>
