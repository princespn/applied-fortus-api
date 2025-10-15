<template>
  <div v-if="premiums === null">Loading</div>
  <div class="min-h-screen bg-gray-50 py-8 px-4">
    <div class="max-w-4xl mx-auto">
      <h1 class="text-2xl font-bold text-center mb-6 text-gray-800">
        Insurance Quote Comparison
      </h1>

      <div class="flex flex-wrap justify-center gap-4">
        <!-- GA Quote Card -->
        <div
          class="bg-white rounded-lg shadow-md border border-gray-200 p-3 w-72 transition-transform hover:scale-105"
        >
          <!-- Carrier Logo -->
          <div class="flex justify-center mb-3">
            <div
              class="w-20 h-10 bg-gray-100 rounded flex items-center justify-center"
            >
              <img
                :src="`/placeholder.svg?height=32&width=64&text=GA`"
                alt="GA Insurance"
                class="w-16 h-8 object-contain"
              />
            </div>
          </div>

          <!-- Pricing -->
          <div class="text-center mb-3">
            <div class="text-xl font-bold text-gray-800">
              ${{ formatPrice(quotes[0].monthlyPremium) }}/mo
            </div>
            <div class="text-sm text-gray-600">
              ${{ formatPrice(quotes[0].yearlyPremium) }}/year
            </div>
          </div>

          <!-- Policy Details -->
          <div class="space-y-2 mb-3">
            <div class="flex justify-between text-xs">
              <span class="text-gray-600">Policy Term:</span>
              <span class="font-medium"
                >{{ quotes[0].termRequested }} months</span
              >
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-gray-600">Effective Date:</span>
              <span class="font-medium">{{
                formatDate(quotes[0].policyEffectiveDate)
              }}</span>
            </div>
          </div>

          <!-- Features -->
          <div class="mb-3">
            <div class="text-xs font-semibold text-gray-700 mb-1">
              Coverage Features:
            </div>
            <ul class="text-xs text-gray-600 space-y-1">
              <li>• Comprehensive Coverage</li>
              <li>• 24/7 Claims Support</li>
              <li>• Online Policy Management</li>
            </ul>
          </div>

          <!-- Buy Button -->
          <button
            @click="openContactModal('GA')"
            class="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2 px-3 rounded-md text-sm font-medium transition-colors"
          >
            Get Quote
          </button>
        </div>

        <!-- HAL Quote Card (Best Value) -->
        <div
          class="bg-white rounded-lg shadow-lg border-2 border-emerald-400 p-3 w-72 transform scale-105 relative"
        >
          <!-- Best Value Badge -->
          <div class="absolute -top-2 left-1/2 transform -translate-x-1/2">
            <span
              class="bg-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold"
              >BEST VALUE</span
            >
          </div>

          <!-- Carrier Logo -->
          <div class="flex justify-center mb-3 mt-2">
            <div
              class="w-20 h-10 bg-emerald-50 rounded flex items-center justify-center border border-emerald-200"
            >
              <img
                :src="`/placeholder.svg?height=32&width=64&text=HAL`"
                alt="HAL Insurance"
                class="w-16 h-8 object-contain"
              />
            </div>
          </div>

          <!-- Pricing with Savings -->
          <div class="text-center mb-3">
            <div class="text-xl font-bold text-emerald-600">
              ${{ formatPrice(bestQuote.monthlyPremium) }}/mo
            </div>
            <div class="text-sm text-gray-600">
              ${{ formatPrice(bestQuote.yearlyPremium) }}/year
            </div>
            <div class="text-xs text-emerald-600 font-medium">
              Save ${{ calculateSavings() }}/year
            </div>
          </div>

          <!-- Policy Details -->
          <div class="space-y-2 mb-3">
            <div class="flex justify-between text-xs">
              <span class="text-gray-600">Policy Term:</span>
              <span class="font-medium"
                >{{ bestQuote.termRequested }} months</span
              >
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-gray-600">Effective Date:</span>
              <span class="font-medium">{{
                formatDate(bestQuote.policyEffectiveDate)
              }}</span>
            </div>
            <div class="flex justify-between text-xs">
              <span class="text-gray-600">Expiry Date:</span>
              <span class="font-medium">{{
                formatDate(bestQuote.policyExpiryDate)
              }}</span>
            </div>
          </div>

          <!-- Enhanced Features -->
          <div class="mb-3">
            <div class="text-xs font-semibold text-gray-700 mb-1">
              Premium Features:
            </div>
            <ul class="text-xs text-gray-600 space-y-1">
              <li>• Comprehensive Coverage</li>
              <li>• 24/7 Priority Claims</li>
              <li>• Accident Forgiveness</li>
              <li>• Roadside Assistance</li>
            </ul>
          </div>

          <!-- Buy Button -->
          <button
            @click="openContactModal('HAL')"
            class="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white py-2 px-3 rounded-md text-sm font-bold transition-all shadow-md"
          >
            Buy Now - Best Deal!
          </button>
        </div>
      </div>
    </div>

    <!-- Contact Modal -->
    <div
      v-if="showContactModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      @click="closeContactModal"
    >
      <div class="bg-white rounded-lg p-4 max-w-sm w-full mx-4" @click.stop>
        <div class="flex justify-between items-center mb-3">
          <h3 class="text-lg font-bold text-gray-800">
            Contact Insurance Rater
          </h3>
          <button
            @click="closeContactModal"
            class="text-gray-500 hover:text-gray-700"
          >
            <svg
              class="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        <div class="space-y-3">
          <div class="text-center">
            <div class="text-sm font-medium text-gray-700 mb-2">
              {{ selectedCarrier }} Insurance Quote
            </div>
            <div
              class="w-16 h-8 bg-gray-100 rounded mx-auto mb-2 flex items-center justify-center"
            >
              <img
                :src="`/placeholder.svg?height=24&width=48&text=${selectedCarrier}`"
                :alt="`${selectedCarrier} Insurance`"
                class="w-12 h-6 object-contain"
              />
            </div>
          </div>

          <div class="bg-emerald-50 p-3 rounded-lg">
            <h4 class="font-semibold text-emerald-800 mb-2 text-sm">
              Contact Information
            </h4>
            <div class="space-y-2 text-sm">
              <div class="flex items-center">
                <span class="font-medium text-emerald-700 w-12">Phone:</span>
                <span class="text-gray-700">1-800-INSURE-1</span>
              </div>
              <div class="flex items-center">
                <span class="font-medium text-emerald-700 w-12">Email:</span>
                <span class="text-gray-700">quotes@insurancerater.com</span>
              </div>
              <div class="flex items-start">
                <span class="font-medium text-emerald-700 w-12">Hours:</span>
                <span class="text-gray-700"
                  >Mon-Fri: 8AM-8PM<br />Sat-Sun: 9AM-5PM</span
                >
              </div>
            </div>
          </div>

          <div class="text-xs text-gray-600 text-center">
            Reference Quote ID: {{ getSelectedQuote()?.quoteId }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import axios from "axios";
import { onMounted } from "vue";

// Quote data
const quotes = ref(null);

// Modal state
const showContactModal = ref(false);
const selectedCarrier = ref("");

const premiums = ref(null);

const fetchData = async () => {
  try {
    const response = await axios.post(`/auto/genrate-auto-quote`, {
      postalCode: "L6W1A2",
      policyStatus: store.policyStartDate,
      email: store.email,
      phone: store.email,
      vehicles: store.vehicles,
      drivers: store.drivers,
      discounts: store.discounts,
    });
    const { data } = await response.json();
    console.log({ data });
    quotes.value = [];
    quotes.value.push(...data); // Assign fetched data to the reactive variable
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

onMounted(() => {
  fetchData();
});

// Computed properties
const bestQuote = computed(() => {
  return quotes.value.reduce((best, current) =>
    current.monthlyPremium < best.monthlyPremium ? current : best
  );
});

// Methods
const formatPrice = (price) => {
  return Math.round(price).toLocaleString();
};

const formatDate = (dateString) => {
  if (!dateString) return "N/A";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const calculateSavings = () => {
  const otherQuotes = quotes.value.filter(
    (q) => q.carrierId !== bestQuote.value.carrierId
  );
  if (otherQuotes.length === 0) return 0;
  const highestPremium = Math.max(...otherQuotes.map((q) => q.yearlyPremium));
  return Math.round(highestPremium - bestQuote.value.yearlyPremium);
};

const openContactModal = (carrier) => {
  selectedCarrier.value = carrier;
  showContactModal.value = true;
};

const closeContactModal = () => {
  showContactModal.value = false;
  selectedCarrier.value = "";
};

const getSelectedQuote = () => {
  return quotes.value.find((q) => q.carrierId === selectedCarrier.value);
};
</script>

<style scoped>
/* Additional custom styles if needed */
</style>
