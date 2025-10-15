<script setup>
import { useAutoQuoteStore } from "../../../store/auto-quote-form";

const store = useAutoQuoteStore();

function getDateFromMonthYear(month, year) {
  // JavaScript months are 0-based (0 = January, 11 = December)
  return new Date(year, month - 1, 1);
}

const steps = [
  { title: "Vehicle Info", icon: "car" },
  { title: "Driver Info", icon: "user" },
  { title: "Discounts", icon: "shield" },
  { title: "Your Quote", icon: "mail" },
];

const nextStep = () => {
  if (store.currentStep < steps.length - 1) {
    store.currentStep++;
  }
};

const previousStep = () => {
  if (store.currentStep > 0) {
    store.currentStep--;
  }
};

const submitForm = () => {
  if (!store.agreeTerms) {
    return;
  }

  store.drivers.forEach((driver) => {
    driver.fVehId = store.vehicles[+driver.primaryVehicle].fId;
    driver.licenceDate = getDateFromMonthYear(
      driver.licenseMonth,
      driver.licenseMonth
    );
  });
};
</script>

<template>
  <div class="flex justify-around mt-10">
    <button
      v-if="store.currentStep !== 0"
      @click.prevent="previousStep"
      class="px-4 sm:px-6 py-2 sm:py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-all duration-200 flex items-center justify-center shadow-sm hover:shadow-md text-sm sm:text-base"
    >
      <svg
        class="w-4 h-4 mr-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M15 19l-7-7 7-7"
        ></path>
      </svg>
      Back
    </button>
    <div v-else></div>

    <button
      v-if="store.currentStep <= 1"
      @click.prevent="nextStep"
      class="px-4 sm:px-6 py-2 sm:py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl text-sm sm:text-base"
    >
      Next
      <svg
        class="w-4 h-4 ml-2"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M9 5l7 7-7 7"
        ></path>
      </svg>
    </button>
    <div v-else></div>

    <button
      v-if="store.currentStep === 2"
      @click.prevent="nextStep"
      class="px-4 sm:px-6 py-2 sm:py-3 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition-all duration-200 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl text-sm sm:text-base"
      :disabled="!store.agreeTerms"
    >
      Get My Quote
      <svg
        class="w-4 h-4 ml-2"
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
      </svg>
    </button>
  </div>
</template>
