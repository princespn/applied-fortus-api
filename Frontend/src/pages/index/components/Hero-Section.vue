<script setup>
import { ref } from "vue";
// Images
import car from "/src/assets/images/auto.png";
import home from "/src/assets/images/home.png";
import business from "/src/assets/images/business.png";
import trucking from "/src/assets/images/trucking.png";
import travel from "/src/assets/images/travel.png";
import life from "/src/assets/images/life.png";
import AutoPostalCode from "./Auto-Postal-Code.vue";

const selectedService = ref("auto");

function setSelectedService(newSelectedService) {
  selectedService.value = newSelectedService;
}
</script>

<template>
  <div class="relative bg-green-50 overflow-hidden">
    <!-- Curved Background -->
    <div
      class="absolute -top-40 -left-40 w-[800px] h-[800px] bg-green-200 rounded-full opacity-40 animate-pulse-slow"
    ></div>
    <div
      class="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-green-300 rounded-full opacity-30 animate-pulse-slow"
    ></div>

    <!-- Hero Content -->
    <div
      class="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 relative z-10 mt-20"
    >
      <div class="flex flex-col lg:flex-row items-center gap-8">
        <!-- Hero Text -->
        <div class="flex-1 text-center lg:text-left">
          <h2 class="text-4xl font-extrabold text-green-700 mb-3">
            <span class="text-green-500">Futuristic Way</span> to Buy Insurance
          </h2>
          <p class="text-lg text-gray-600 mb-8">Get Quick Quote</p>

          <!-- Category Boxes -->
          <div
            class="grid grid-cols-3 sm:grid-cols-6 gap-4 justify-center lg:justify-start"
          >
            <div
              v-for="(item, idx) in [
                { name: 'auto', img: car, label: 'Auto' },
                { name: 'home', img: home, label: 'Home' },
                { name: 'business', img: business, label: 'Business' },
                { name: 'trucking', img: trucking, label: 'Trucking' },
                { name: 'travel', img: travel, label: 'Travel' },
                { name: 'life', img: life, label: 'Life' },
              ]"
              :key="idx"
              @click="() => setSelectedService(item.name)"
              :class="[
                'flex flex-col items-center cursor-pointer transition-transform duration-300',
                selectedService === item.name ? 'scale-110' : 'hover:scale-105',
              ]"
            >
              <div
                :class="[
                  'w-24 h-24 flex items-center justify-center rounded-xl shadow-md transition-colors duration-300',
                  selectedService === item.name ? 'bg-green-500' : 'bg-white',
                ]"
              >
                <img :src="item.img" class="w-16 h-16" />
              </div>
              <p class="mt-2 text-sm font-medium text-gray-800">
                {{ item.label }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Quote Forms -->
      <div class="mt-12 max-w-md mx-auto">
        <!-- Auto Quote -->
        <AutoPostalCode v-if="selectedService === 'auto'" />
      </div>
    </div>
  </div>
</template>

<style>
@keyframes pulse-slow {
  0%,
  100% {
    transform: translateY(0px) translateX(0px);
  }
  50% {
    transform: translateY(10px) translateX(10px);
  }
}
.animate-pulse-slow {
  animation: pulse-slow 12s ease-in-out infinite;
}
</style>
