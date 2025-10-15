<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";

const postalCode = ref("");
const errorResponse = ref(false);
const router = useRouter();

defineProps({
  selectedService: {
    type: String,
    default: "auto",
  },
});

function checkPostalCode() {
  try {
    //call the api

    router.push(`/auto?postalcode=${postalCode.value}`);
  } catch {
    // postal code is not supported
    errorResponse.value = true;
  }
}
</script>

<template>
  <form @submit.prevent="checkPostalCode" class="flex flex-col gap-4">
    <div class="relative">
      <span class="absolute left-4 top-1/2 -translate-y-1/2 text-green-500">
        <i class="fas fa-map-marker-alt"></i>
      </span>
      <input
        type="text"
        v-model="postalCode"
        placeholder="Enter Postal Code (e.g., L6W 1A2)"
        class="w-full pl-10 rounded-xl border-2 border-green-400 px-4 py-3 shadow focus:outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
    <p v-if="errorResponse" class="text-red-500 text-sm">
      We currentely doesn't provide servies to your postal code.
    </p>
    <div class="flex justify-end">
      <button
        type="submit"
        class="bg-green-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-600 disabled:bg-green-200 disabled:cursor-not-allowed transition"
      >
        Get My Quote
      </button>
    </div>
  </form>
</template>
