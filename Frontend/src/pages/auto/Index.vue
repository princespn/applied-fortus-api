<script setup>
import Header from "./components/Header.vue";
import Vehicles from "./components/Vehicles.vue";
import Drivers from "./components/Drivers.vue";
import { useAutoQuoteStore } from "../../store/auto-quote-form";
import Discounts from "./components/Discounts.vue";
import FinalQuote from "./components/FinalQuote.vue";

const steps = [
  { title: "Vehicle Info", icon: "car" },
  { title: "Driver Info", icon: "user" },
  { title: "Discounts", icon: "shield" },
  { title: "Your Quote", icon: "mail" },
];

const store = useAutoQuoteStore();
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-4 px-2 sm:py-8 sm:px-4"
  >
    <div class="max-w-4xl mx-auto">
      <Header />
      <!-- Progress Bar -->
      <div class="mb-20 sm:mb-8 px-10">
        <div class="flex items-center justify-between mb-4">
          <div
            v-for="(step, index) in steps"
            :key="index"
            class="flex items-center"
            :class="{ 'flex-1': index < steps.length - 1 }"
          >
            <div class="relative">
              <div
                class="w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white font-semibold transition-all duration-500 transform shadow-lg text-xs sm:text-base"
                :class="[
                  store.currentStep > index
                    ? 'bg-emerald-500 scale-110'
                    : store.currentStep === index
                    ? 'bg-emerald-400 scale-105'
                    : 'bg-gray-300',
                ]"
              >
                <component
                  :is="store.currentStep > index ? 'svg' : 'span'"
                  v-if="store.currentStep > index"
                  class="w-4 h-4 sm:w-6 sm:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  ></path>
                </component>
                <span v-else>{{ index + 1 }}</span>
              </div>
              <div
                class="absolute -bottom-6 sm:-bottom-8 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-600 whitespace-nowrap"
              >
                {{ step.title }}
              </div>
            </div>
            <div
              v-if="index < steps.length - 1"
              class="flex-1 h-1 sm:h-2 mx-2 sm:mx-4 rounded-full transition-all duration-500 shadow-inner"
              :class="
                store.currentStep > index
                  ? 'bg-gradient-to-r from-emerald-400 to-emerald-500'
                  : 'bg-gray-200'
              "
            ></div>
          </div>
        </div>
      </div>

      <!-- Form Container -->
      <div
        class="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden border border-gray-100 mt-10"
      >
        <div class="p-4 sm:p-8">
          <!-- Step 1: Vehicle Information -->
          <Vehicles v-if="store.currentStep === 0" />

          <!-- Step 2: Driver Information -->
          <Drivers v-if="store.currentStep === 1" />

          <!-- Step 3: Coverage Options -->
          <Discounts v-if="store.currentStep === 2" />

          <!-- Step 4: Contact & Review -->
          <FinalQuote v-if="store.currentStep === 3" class="animate-fade-in" />
        </div>
      </div>

      <!-- Insurance Company Logos -->
      <div class="mt-6 sm:mt-8 text-center">
        <p class="text-sm sm:text-base text-gray-600 mb-4">
          Compare quotes from trusted Canadian insurers
        </p>
        <div
          class="flex justify-center items-center gap-4 sm:gap-8 opacity-60 flex-wrap"
        >
          <div class="text-sm sm:text-lg font-bold text-gray-700">Intact</div>
          <div class="text-sm sm:text-lg font-bold text-gray-700">
            Desjardins
          </div>
          <div class="text-sm sm:text-lg font-bold text-gray-700">Aviva</div>
          <div class="text-sm sm:text-lg font-bold text-gray-700">
            TD Insurance
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
@keyframes fade-in {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fade-in 0.5s ease-out;
}
</style>
