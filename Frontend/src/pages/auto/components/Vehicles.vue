<script setup>
import { useAutoQuoteStore } from "../../../store/auto-quote-form.js";
import { computed, ref, watch } from "vue";
import Button from "./Button.vue";
import { v4 as uuidv4 } from "uuid";
import { axiosPublic } from "../../../utils/axiosInstances.js";
import { kmEachDay, kmEachYear } from "../../../data/auto-static-data.js";

const activeVehicleIndex = ref(0);
const vehiclesMakers = ref({});
const vehiclesModels = ref({});
const purchasedYears = ref([]);

const store = useAutoQuoteStore();

//  Enhanced vehicle and driver management functions
const addVehicle = () => {
  store.vehicles.push({
    year: "",
    make: "",
    model: "",
    fId: uuidv4(),
    financing: "",
    purchaseMonth: "",
    purchaseYear: "",
    parkingLocation: "",
    primaryUse: "",
    dailyKm: "",
    annualKm: "",
    comprehensiveCoverage: true,
    collisionCoverage: true,
  });
  activeVehicleIndex.value = store.vehicles.length - 1;
};

const removeVehicle = (index) => {
  if (store.vehicles.length > 1) {
    store.vehicles.splice(index, 1);
    if (activeVehicleIndex.value >= store.vehicles.length) {
      activeVehicleIndex.value = store.vehicles.length - 1;
    }
    // Update driver vehicle assignments
    store.drivers.forEach((driver) => {
      if (driver.primaryVehicle >= index) {
        driver.primaryVehicle =
          driver.primaryVehicle > index ? driver.primaryVehicle - 1 : "";
      }
    });

    delete vehiclesMakers[activeVehicleIndex.value];
    delete vehiclesModels[activeVehicleIndex.value];
  }
};

watch(
  () => store.vehicles[activeVehicleIndex.value].year,
  async (newValue, oldValue) => {
    //get all the models for the year
    try {
      const { data } = await axiosPublic.get(
        `/auto/get-vehicles-data?year=${newValue}`
      );
      vehiclesMakers.value = {
        ...vehiclesMakers.value,
        [activeVehicleIndex.value]: data,
      };

      //determine the years from making till now
      purchasedYears.value = [];
      const currentYear = new Date().getFullYear();
      const vehicleReleaseYear = store.vehicles[activeVehicleIndex.value].year;
      for (let i = vehicleReleaseYear; i <= currentYear; i++) {
        purchasedYears.value.push(i);
      }
    } catch (err) {
      console.log(err);
    }
  }
);

watch(
  () => store.vehicles[activeVehicleIndex.value].make,
  async (newValue, oldValue) => {
    //get all the models for the year
    try {
      const { data } = await axiosPublic.get(
        `/auto/get-vehicles-data?year=${
          store.vehicles[activeVehicleIndex.value].year
        }&maker=${newValue}`
      );

      vehiclesModels.value = {
        ...vehiclesModels.value,
        [activeVehicleIndex.value]: data,
      };
    } catch (err) {
      console.log(err);
    }
  }
);

watch(
  () => store.vehicles[activeVehicleIndex.value].model,
  async (newValue, oldValue) => {
    //get all the models for the year
    try {
      const { data } = await axiosPublic.get(
        `/auto/get-vehicles-data?year=${
          store.vehicles[activeVehicleIndex.value].year
        }&maker=${
          store.vehicles[activeVehicleIndex.value].make
        }&model=${newValue}`
      );

      store.vehicles[activeVehicleIndex.value].vehicleDataId = data[0].id;
    } catch (err) {
      console.log(err);
    }
  }
);

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const years = computed(() => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear; i >= currentYear - 40; i--) {
    years.push(i);
  }
  return years;
});
</script>

<template>
  <!-- Step 1: Vehicle Information -->

  <!-- <CHANGE> Added mobile-optimized header with vehicle switching -->
  <div
    class="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4 animate-fade-in"
  >
    <div class="flex items-center">
      <div
        class="bg-gradient-to-r from-emerald-100 to-teal-100 p-2 sm:p-3 rounded-full mr-3 sm:mr-4 shadow-sm"
      >
        <svg
          class="w-5 h-5 sm:w-6 sm:h-6 text-emerald-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
          ></path>
        </svg>
      </div>
      <h2 class="text-xl sm:text-2xl font-bold text-gray-800">
        Vehicle Information
      </h2>
    </div>
    <button
      @click="addVehicle"
      class="inline-flex items-center px-4 py-2 bg-emerald-500 text-white rounded-xl font-medium hover:bg-emerald-600 transition-colors shadow-sm text-sm sm:text-base"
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
          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
        ></path>
      </svg>
      Add Vehicle
    </button>
  </div>

  <!-- <CHANGE> Added vehicle tabs for easy switching -->
  <div v-if="store.vehicles.length > 1" class="flex flex-wrap gap-2 mb-6">
    <button
      v-for="(vehicle, index) in store.vehicles"
      :key="index"
      @click="activeVehicleIndex = index"
      class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
      :class="
        activeVehicleIndex === index
          ? 'bg-emerald-500 text-white shadow-md'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      "
    >
      <span class="flex items-center">
        <svg
          class="w-4 h-4 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
          ></path>
        </svg>
        {{
          vehicle.year && vehicle.make && vehicle.model
            ? `${vehicle.year} ${vehicle.make} ${vehicle.model}`
            : `Vehicle ${index + 1}`
        }}
      </span>
    </button>
  </div>

  <!-- <CHANGE> Show only active vehicle with improved mobile layout -->
  <div class="bg-gray-50 rounded-2xl p-4 sm:p-6 mb-4">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-gray-700 flex items-center">
        <svg
          class="w-5 h-5 mr-2 text-emerald-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
          ></path>
        </svg>
        Vehicle {{ activeVehicleIndex + 1 }}
      </h3>
      <button
        v-if="store.vehicles.length > 1"
        @click="removeVehicle(activeVehicleIndex)"
        class="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 transition-colors"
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
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          ></path>
        </svg>
      </button>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
      <!-- Vehicle Year -->
      <div class="mb-4">
        <label class="flex items-center text-sm font-medium text-gray-700 mb-2">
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
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            ></path>
          </svg>
          Vehicle Year
        </label>
        <select
          v-model="store.vehicles[activeVehicleIndex].year"
          class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
        >
          <option value="">Select year...</option>
          <option v-for="year in years" :key="year" :value="year">
            {{ year }}
          </option>
        </select>
      </div>

      <!-- Vehicle Make -->
      <div class="mb-4">
        <label class="flex items-center text-sm font-medium text-gray-700 mb-2">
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
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
            ></path>
          </svg>
          Vehicle Make
        </label>
        <select
          v-model="store.vehicles[activeVehicleIndex].make"
          class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
        >
          <option value="">Select make...</option>
          <option
            v-if="vehiclesMakers[activeVehicleIndex]?.length != 0"
            v-for="make in vehiclesMakers[activeVehicleIndex]"
            :key="make"
            :value="make.maker"
          >
            {{ make.maker }}
          </option>
        </select>
      </div>

      <!-- Vehicle Model -->
      <div class="mb-4">
        <label class="flex items-center text-sm font-medium text-gray-700 mb-2">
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
              d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            ></path>
          </svg>
          Vehicle Model
        </label>

        <select
          v-model="store.vehicles[activeVehicleIndex].model"
          class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
        >
          <option value="">Select model...</option>
          <option
            v-for="model in vehiclesModels[activeVehicleIndex]"
            :key="model"
            :value="model.model"
          >
            {{ model.model }}
          </option>
        </select>
      </div>

      <!-- <CHANGE> Added financing/leasing option -->
      <div class="mb-4">
        <label class="flex items-center text-sm font-medium text-gray-700 mb-2">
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
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
            ></path>
          </svg>
          Is the vehicle financed or leased?
        </label>
        <select
          v-model="store.vehicles[activeVehicleIndex].financing"
          class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
        >
          <option value="">Select...</option>
          <option value="owned">Owned</option>
          <option value="financed">Financed</option>
          <option value="leased">Leased</option>
        </select>
      </div>

      <!-- <CHANGE> Added purchase date with separate month/year -->
      <div class="mb-4 sm:col-span-2">
        <label class="flex items-center text-sm font-medium text-gray-700 mb-2">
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
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            ></path>
          </svg>
          Vehicle Purchase Date
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div class="flex justify-start items-center">
            <select
              v-model="store.vehicles[activeVehicleIndex].purchaseMonth"
              class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
            >
              <option value="">Month</option>
              <option
                v-for="(month, index) in months"
                :key="index"
                :value="index + 1"
              >
                {{ month }}
              </option>
            </select>
            <select
              v-model="store.vehicles[activeVehicleIndex].purchaseYear"
              class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
            >
              <option value="">Year</option>
              <option v-for="year in purchasedYears" :key="year" :value="year">
                {{ year }}
              </option>
            </select>
          </div>
          <div>
            <div>
              <label
                class="flex items-center text-sm font-medium text-gray-700 mb-2"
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
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  ></path>
                </svg>
                VIN Number
              </label>
              <input
                v-model="store.vehicles[activeVehicleIndex].vinNum"
                type="text"
                class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
                placeholder="Enter first name"
              />
            </div>
          </div>
        </div>
      </div>

      <!-- Parking Location -->
      <div class="mb-4">
        <label class="flex items-center text-sm font-medium text-gray-700 mb-2">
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
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            ></path>
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            ></path>
          </svg>
          Where is vehicle parked overnight?
        </label>
        <select
          v-model="store.vehicles[activeVehicleIndex].parkingLocation"
          class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
        >
          <option value="">Select location...</option>
          <option value="private-garage">Private Garage</option>
          <option value="driveway">Driveway</option>
          <option value="street">Street</option>
          <option value="parking-lot">Parking Lot</option>
        </select>
      </div>

      <!-- Primary Use -->
      <div class="mb-4">
        <label class="flex items-center text-sm font-medium text-gray-700 mb-2">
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
              d="M13 10V3L4 14h7v7l9-11h-7z"
            ></path>
          </svg>
          Primary use of vehicle
        </label>
        <select
          v-model="store.vehicles[activeVehicleIndex].primaryUse"
          class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
        >
          <option value="">Select use...</option>
          <option value="personal">Personal</option>
          <option value="commute">Commute to Work</option>
          <option value="business">Business</option>
        </select>
      </div>

      <!-- <CHANGE> Added daily kilometers option -->
      <div class="mb-4">
        <label class="flex items-center text-sm font-medium text-gray-700 mb-2">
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
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          Daily kilometers driven
        </label>
        <select
          v-model="store.vehicles[activeVehicleIndex].dailyKm"
          class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
        >
          <option value="">Select range...</option>
          <option v-for="km in kmEachDay" :key="km" :value="km">
            {{ `${km} km` }}
          </option>
        </select>
      </div>

      <!-- Annual Kilometers -->
      <div class="mb-4">
        <label class="flex items-center text-sm font-medium text-gray-700 mb-2">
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
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            ></path>
          </svg>
          Annual kilometers driven
        </label>
        <select
          v-model="store.vehicles[activeVehicleIndex].annualKm"
          class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
        >
          <option value="">Select range...</option>
          <option v-for="km in kmEachYear" :key="km" :value="km">
            {{ `${km} km` }}
          </option>
        </select>
      </div>
    </div>

    <!-- <CHANGE> Enhanced coverage options card with better mobile layout -->
    <div
      class="mt-6 p-4 sm:p-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 shadow-sm"
    >
      <h4 class="text-lg font-semibold text-gray-800 mb-4 flex items-center">
        <svg
          class="w-5 h-5 mr-2 text-emerald-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          ></path>
        </svg>
        Coverage Options
      </h4>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        <div
          class="p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <div class="">
            <label class="flex justify-start gap-5 items-center cursor-pointer">
              <input
                v-model="
                  store.vehicles[activeVehicleIndex].comprehensiveCoverage
                "
                type="checkbox"
                class="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
              />
              <div class="flex justify-center items-center">
                <svg
                  class="w-4 h-4 mr-2 text-blue-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  ></path>
                </svg>
                <p class="font-medium text-gray-800 flex items-center">
                  Comprehensive Coverage
                </p>
              </div>
            </label>
          </div>
          <p class="text-sm text-gray-600 mb-1 mt-5">
            Covers theft, vandalism, weather damage, and other non-collision
            incidents
          </p>
        </div>

        <div
          class="p-4 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200"
        >
          <div class="">
            <label class="flex justify-start gap-5 items-center cursor-pointer">
              <input
                v-model="store.vehicles[activeVehicleIndex].collisionCoverage"
                type="checkbox"
                class="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
              />
              <div class="flex justify-center items-center">
                <svg
                  class="w-4 h-4 mr-2 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.464 0L4.35 16.5c-.77.833.192 2.5 1.732 2.5z"
                  ></path>
                </svg>
                <p class="font-medium text-gray-800 flex items-center">
                  Collision Coverage
                </p>
              </div>
            </label>
          </div>
          <p class="text-sm text-gray-600 mb-1 mt-5">
            Covers damage from collisions with other vehicles or objects
          </p>
        </div>
      </div>
    </div>
    <Button />
  </div>
</template>
