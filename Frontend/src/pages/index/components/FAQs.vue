<template>
  <section class="relative bg-green-50 py-20 overflow-hidden">
    <!-- Decorative Top Curve -->
    <div
      class="absolute -top-16 left-0 w-full h-40 bg-green-100 rounded-b-full"
    ></div>

    <div class="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
      <h2
        class="text-4xl md:text-5xl font-bold text-green-900 text-center mb-12 animate-fade-slide"
      >
        Frequently Asked Questions
      </h2>

      <div class="grid gap-6 md:gap-8">
        <div
          v-for="(item, index) in faqs"
          :key="index"
          class="bg-white shadow-lg rounded-2xl overflow-hidden border border-green-100 transform hover:scale-105 transition-all duration-300"
        >
          <button
            @click="toggle(index)"
            class="w-full text-left px-6 py-5 flex justify-between items-center bg-green-50 hover:bg-green-100 transition-colors"
          >
            <span class="font-semibold text-green-900">{{
              item.question
            }}</span>
            <svg
              :class="{ 'rotate-180': openIndex === index }"
              class="w-6 h-6 text-green-700 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M19 9l-7 7-7-7"
              ></path>
            </svg>
          </button>

          <transition
            name="fade-slide"
            enter-active-class="transition-all duration-300 ease-out"
            leave-active-class="transition-all duration-200 ease-in"
          >
            <div
              v-show="openIndex === index"
              class="px-6 py-5 text-green-800 bg-white border-t border-green-100"
            >
              {{ item.answer }}
            </div>
          </transition>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue";

const openIndex = ref(null);

const faqs = [
  {
    question: "What types of insurance do you offer in Canada?",
    answer:
      "We offer car, home, health, and travel insurance tailored to Canadian residents.",
  },
  {
    question: "How can I get a quote for car insurance?",
    answer:
      "Enter your postal code and vehicle details in our online quote tool to get instant quotes.",
  },
  {
    question: "Can I manage my policy online?",
    answer:
      "Yes! You can view, modify, and renew your policies directly from our website.",
  },
  {
    question: "Do you provide coverage across all provinces?",
    answer:
      "Currently, our services are available in Ontario, Quebec, and British Columbia.",
  },
  {
    question: "How do I file a claim?",
    answer:
      "You can file a claim online or call our support team. We guide you through every step.",
  },
];

const toggle = (index) => {
  openIndex.value = openIndex.value === index ? null : index;
};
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
