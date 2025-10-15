<script setup>
import { useAutoQuoteStore } from "../../../store/auto-quote-form";
import { computed, ref } from "vue";
import Button from "./Button.vue";

const store = useAutoQuoteStore();

const activeDriverIndex = ref(0);

const addDriver = () => {
  store.drivers.push({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    occupationalStatus: "",
    licenseType: "",
    ageWhenLicensed: "",
    validLicense: "",
    licenseMonth: "",
    licenseYear: "",
    hasCancellations: "no",
    cancellations: [],
    suspensions: "none",
    suspensionReason: "",
    suspensionStartMonth: "",
    suspensionStartYear: "",
    suspensionEndMonth: "",
    suspensionEndYear: "",
    accidentCount: "0",
    accidents: [],
    ticketCount: "0",
    tickets: [],
    policyStartDate: "",
    primaryVehicle: "",
    driverType: "",
  });
  activeDriverIndex.value = store.drivers.length - 1;
};

const removeDriver = (index) => {
  if (store.drivers.length > 1) {
    store.drivers.splice(index, 1);
    if (activeDriverIndex.value >= store.drivers.length) {
      activeDriverIndex.value = store.drivers.length - 1;
    }
  }
};

//  Added functions for managing cancellations, accidents, and tickets
const addCancellation = (driverIndex) => {
  if (!store.drivers[driverIndex].cancellations) {
    store.drivers[driverIndex].cancellations = [];
  }
  store.drivers[driverIndex].cancellations.push({
    reason: "",
    startMonth: "",
    startYear: "",
    endMonth: "",
    endYear: "",
  });
};

const removeCancellation = (driverIndex, cancellationIndex) => {
  store.drivers[driverIndex].cancellations.splice(cancellationIndex, 1);
};

const getAccidentDate = (driverIndex, accidentIndex) => {
  if (!store.drivers[driverIndex].accidents) {
    store.drivers[driverIndex].accidents = [];
  }
  if (!store.drivers[driverIndex].accidents[accidentIndex]) {
    store.drivers[driverIndex].accidents[accidentIndex] = {
      month: "",
      year: "",
    };
  }
  return store.drivers[driverIndex].accidents[accidentIndex];
};

const getTicketDetails = (driverIndex, ticketIndex) => {
  if (!store.drivers[driverIndex].tickets) {
    store.drivers[driverIndex].tickets = [];
  }
  if (!store.drivers[driverIndex].tickets[ticketIndex]) {
    store.drivers[driverIndex].tickets[ticketIndex] = {
      reason: "",
      month: "",
      year: "",
    };
  }
  return store.drivers[driverIndex].tickets[ticketIndex];
};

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

//  Added license years and recent years for various date selections
const licenseYears = computed(() => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear; i >= currentYear - 50; i--) {
    years.push(i);
  }
  return years;
});

const recentYears = computed(() => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear; i >= currentYear - 10; i--) {
    years.push(i);
  }
  return years;
});
</script>

<template>
  <!-- <CHANGE> Added comprehensive driver information with mobile optimization -->

  <!-- Add animate-fade-in class by creating a top parent -->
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
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          ></path>
        </svg>
      </div>
      <h2 class="text-xl sm:text-2xl font-bold text-gray-800">
        Driver Information
      </h2>
    </div>
    <button
      @click="addDriver"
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
      Add Driver
    </button>
  </div>

  <!-- <CHANGE> Added driver tabs for easy switching -->
  <div v-if="store.drivers.length > 1" class="flex flex-wrap gap-2 mb-6">
    <button
      v-for="(driver, index) in store.drivers"
      :key="index"
      @click="activeDriverIndex = index"
      class="px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
      :class="
        activeDriverIndex === index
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
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          ></path>
        </svg>
        {{
          driver.firstName && driver.lastName
            ? `${driver.firstName} ${driver.lastName}`
            : `Driver ${index + 1}`
        }}
      </span>
    </button>
  </div>

  <!-- <CHANGE> Show only active driver with comprehensive information -->
  <div class="bg-gray-50 rounded-2xl p-4 sm:p-6 mb-4">
    <div class="flex items-center justify-between mb-6">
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
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          ></path>
        </svg>
        Driver {{ activeDriverIndex + 1 }}
      </h3>
      <button
        v-if="store.drivers.length > 1"
        @click="removeDriver(activeDriverIndex)"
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

    <!-- Personal Information -->
    <div class="mb-6">
      <h4 class="text-md font-semibold text-gray-800 mb-4 flex items-center">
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
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          ></path>
        </svg>
        Personal Information
      </h4>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            First Name
          </label>
          <input
            v-model="store.drivers[activeDriverIndex].firstName"
            type="text"
            class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
            placeholder="Enter first name"
          />
        </div>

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
            Last Name
          </label>
          <input
            v-model="store.drivers[activeDriverIndex].lastName"
            type="text"
            class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
            placeholder="Enter last name"
          />
        </div>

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
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              ></path>
            </svg>
            Date of Birth
          </label>
          <input
            v-model="store.drivers[activeDriverIndex].dateOfBirth"
            type="date"
            class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
          />
        </div>

        <!-- <CHANGE> Added gender field -->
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
            Gender
          </label>
          <select
            v-model="store.drivers[activeDriverIndex].gender"
            class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
          >
            <option value="">Select gender...</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <!-- <CHANGE> Added occupational status -->
        <div class="sm:col-span-2">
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
                d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0H8m8 0v2a2 2 0 01-2 2H10a2 2 0 01-2-2V6"
              ></path>
            </svg>
            Occupational Status
          </label>
          <select
            v-model="store.drivers[activeDriverIndex].occupationalStatus"
            class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
          >
            <option value="">Select status...</option>
            <option value="employed">Employed</option>
            <option value="unemployed">Unemployed</option>
            <option value="student">Student</option>
            <option value="retired">Retired</option>
          </select>
        </div>
      </div>
    </div>

    <!-- <CHANGE> Added comprehensive license information -->
    <div
      class="mb-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200"
    >
      <h4 class="text-md font-semibold text-gray-800 mb-4 flex items-center">
        <svg
          class="w-4 h-4 mr-2 text-blue-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          ></path>
        </svg>
        License Information
      </h4>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="text-sm font-medium text-gray-700 mb-2 block"
            >License Type</label
          >
          <select
            v-model="store.drivers[activeDriverIndex].licenseType"
            class="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm"
          >
            <option value="">Select license type...</option>
            <option value="G">G - Full License</option>
            <option value="G2">G2 - Graduated License</option>
            <option value="G1">G1 - Learner's Permit</option>
          </select>
        </div>

        <div>
          <label class="text-sm font-medium text-gray-700 mb-2 block"
            >Age when first licensed</label
          >
          <select
            v-model="store.drivers[activeDriverIndex].ageWhenLicensed"
            class="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm"
          >
            <option value="">Select age...</option>
            <option
              v-for="age in Array.from({ length: 50 }, (_, i) => i + 16)"
              :key="age"
              :value="age"
            >
              {{ age }}
            </option>
          </select>
        </div>

        <div>
          <label class="text-sm font-medium text-gray-700 mb-2 block"
            >Valid license for Canada/US?</label
          >
          <select
            v-model="store.drivers[activeDriverIndex].validLicense"
            class="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm"
          >
            <option value="">Select...</option>
            <option value="canada">Canada</option>
            <option value="us">United States</option>
            <option value="both">Both</option>
          </select>
        </div>

        <div>
          <label class="text-sm font-medium text-gray-700 mb-2 block"
            >License Date</label
          >
          <div class="grid grid-cols-2 gap-2">
            <select
              v-model="store.drivers[activeDriverIndex].licenseMonth"
              class="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm"
            >
              <option value="">Month</option>
              <option
                v-for="(month, index) in months"
                :key="index"
                :value="index + 1"
              >
                {{ month.substring(0, 3) }}
              </option>
            </select>
            <select
              v-model="store.drivers[activeDriverIndex].licenseYear"
              class="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm"
            >
              <option value="">Year</option>
              <option v-for="year in licenseYears" :key="year" :value="year">
                {{ year }}
              </option>
            </select>
          </div>
          <!-- Add more stuff here like when he was listed how long he is been with
          company -->
        </div>
      </div>
    </div>

    <!-- <CHANGE> Added insurance cancellation section -->
    <!--TODO Only one cancellation is allowed in past 3 year if selected more show contact info -->
    <div
      class="mb-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border border-yellow-200"
    >
      <h4 class="text-md font-semibold text-gray-800 mb-4 flex items-center">
        <svg
          class="w-4 h-4 mr-2 text-yellow-600"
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
        Past Insurance Cancellations
      </h4>
      <div class="mb-4">
        <label class="text-sm font-medium text-gray-700 mb-2 block">
          Any insurance cancellations in the past 3 years?
          <ul class="list-disc ml-5">
            <li>An insurance company cancel their policy?</li>
            <li>Any time without insurance coverage?</li>
          </ul>
        </label>
        <div class="flex gap-4">
          <label class="flex items-center cursor-pointer">
            <input
              v-model="store.drivers[activeDriverIndex].hasCancellations"
              type="radio"
              value="no"
              class="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
            />
            <span class="ml-2 text-sm">No</span>
          </label>
          <label class="flex items-center cursor-pointer">
            <input
              v-model="store.drivers[activeDriverIndex].hasCancellations"
              type="radio"
              value="yes"
              class="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
            />
            <span class="ml-2 text-sm">Yes</span>
          </label>
        </div>
      </div>

      <!-- <CHANGE> Show cancellation details if yes -->
      <div
        v-if="store.drivers[activeDriverIndex].hasCancellations == 'yes'"
        class="space-y-4"
      >
        <div
          v-for="(cancellation, index) in store.drivers[activeDriverIndex]
            .cancellations"
          :key="index"
          class="p-4 bg-white rounded-xl border border-gray-200"
        >
          <div class="flex justify-between items-center mb-3">
            <h5 class="font-medium text-gray-800">
              Cancellation {{ index + 1 }}
            </h5>
            <button
              @click="removeCancellation(activeDriverIndex, index)"
              class="text-red-500 hover:text-red-700"
            >
              <svg
                class="w-4 h-4"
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
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block"
                >Reason</label
              >
              <select
                v-model="cancellation.reason"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm"
              >
                <option value="">Select reason...</option>
                <option value="non-payment">Non-payment</option>
                <option value="misrepresentation">Misrepresentation</option>
                <option value="too-many-claims">Too many claims</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block"
                >Start Date</label
              >
              <div class="grid grid-cols-2 gap-1">
                <select
                  v-model="cancellation.startMonth"
                  class="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs"
                >
                  <option value="">Month</option>
                  <option v-for="(month, i) in months" :key="i" :value="i + 1">
                    {{ month.substring(0, 3) }}
                  </option>
                </select>
                <select
                  v-model="cancellation.startYear"
                  class="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs"
                >
                  <option value="">Year</option>
                  <option v-for="year in recentYears" :key="year" :value="year">
                    {{ year }}
                  </option>
                </select>
              </div>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block"
                >End Date</label
              >
              <div class="grid grid-cols-2 gap-1">
                <select
                  v-model="cancellation.endMonth"
                  class="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs"
                >
                  <option value="">Month</option>
                  <option v-for="(month, i) in months" :key="i" :value="i + 1">
                    {{ month.substring(0, 3) }}
                  </option>
                </select>
                <select
                  v-model="cancellation.endYear"
                  class="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs"
                >
                  <option value="">Year</option>
                  <option v-for="year in recentYears" :key="year" :value="year">
                    {{ year }}
                  </option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <button
          @click="addCancellation(activeDriverIndex)"
          class="text-sm text-emerald-600 hover:text-emerald-700 font-medium"
        >
          + Add Another Cancellation
        </button>
        <div
          v-if="store.drivers[activeDriverIndex].cancellations.length > 1"
          class="p-3 bg-red-50 border border-red-200 rounded-lg"
        >
          <p class="text-sm text-red-700">
            ⚠️ Please contact a licensed representative at 1-844-726-0907 from 8
            AM to 8 PM (Mon - Fri); 10 AM to 4 PM (Sat) to get an accurate
            quote. With quotes that have multiple licence suspensions, speaking
            with a representative will ensure that the incidents are accurately
            incorporated into your insurance quote..
          </p>
        </div>
      </div>
    </div>

    <!-- <CHANGE> Added license suspension section -->
    <!-- TODO Licence Suspension is only allowed one and if there is mor than 1 show contact info -->
    <div
      class="mb-6 p-4 bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl border border-red-200"
    >
      <h4 class="text-md font-semibold text-gray-800 mb-4 flex items-center">
        <svg
          class="w-4 h-4 mr-2 text-red-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636m12.728 12.728L18.364 5.636M5.636 18.364l12.728-12.728"
          ></path>
        </svg>
        License Suspensions
      </h4>
      <div class="mb-4">
        <label class="text-sm font-medium text-gray-700 mb-2 block"
          >Any license suspensions in the past 6 years?</label
        >
        <div class="flex flex-wrap gap-4">
          <label class="flex items-center cursor-pointer">
            <input
              v-model="store.drivers[activeDriverIndex].suspensions"
              type="radio"
              value="none"
              class="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
            />
            <span class="ml-2 text-sm">None</span>
          </label>
          <label class="flex items-center cursor-pointer">
            <input
              v-model="store.drivers[activeDriverIndex].suspensions"
              type="radio"
              value="once"
              class="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
            />
            <span class="ml-2 text-sm">Once</span>
          </label>
          <label class="flex items-center cursor-pointer">
            <input
              v-model="store.drivers[activeDriverIndex].suspensions"
              type="radio"
              value="multiple"
              class="w-4 h-4 text-emerald-600 border-gray-300 focus:ring-emerald-500"
            />
            <span class="ml-2 text-sm">More than once</span>
          </label>
        </div>
      </div>

      <!-- <CHANGE> Show suspension details if applicable -->
      <div
        v-if="store.drivers[activeDriverIndex].suspensions === 'once'"
        class="p-4 bg-white rounded-xl border border-gray-200"
      >
        <h5 class="font-medium text-gray-800 mb-3">Suspension Details</h5>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label class="text-xs font-medium text-gray-600 mb-1 block"
              >Reason</label
            >
            <select
              v-model="store.drivers[activeDriverIndex].suspensionReason"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm"
            >
              <option value="">Select reason...</option>
              <option value="dui">DUI/DWI</option>
              <option value="excessive-points">Excessive Points</option>
              <option value="reckless-driving">Reckless Driving</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label class="text-xs font-medium text-gray-600 mb-1 block"
              >Start Date</label
            >
            <div class="grid grid-cols-2 gap-1">
              <select
                v-model="store.drivers[activeDriverIndex].suspensionStartMonth"
                class="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs"
              >
                <option value="">Month</option>
                <option v-for="(month, i) in months" :key="i" :value="i + 1">
                  {{ month.substring(0, 3) }}
                </option>
              </select>
              <select
                v-model="store.drivers[activeDriverIndex].suspensionStartYear"
                class="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs"
              >
                <option value="">Year</option>
                <option v-for="year in recentYears" :key="year" :value="year">
                  {{ year }}
                </option>
              </select>
            </div>
          </div>
          <div>
            <label class="text-xs font-medium text-gray-600 mb-1 block"
              >End Date</label
            >
            <div class="grid grid-cols-2 gap-1">
              <select
                v-model="store.drivers[activeDriverIndex].suspensionEndMonth"
                class="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs"
              >
                <option value="">Month</option>
                <option v-for="(month, i) in months" :key="i" :value="i + 1">
                  {{ month.substring(0, 3) }}
                </option>
              </select>
              <select
                v-model="store.drivers[activeDriverIndex].suspensionEndYear"
                class="w-full px-2 py-2 border border-gray-300 rounded-lg text-xs"
              >
                <option value="">Year</option>
                <option v-for="year in recentYears" :key="year" :value="year">
                  {{ year }}
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>
      <div v-if="store.drivers[activeDriverIndex].suspensions === 'multiple'">
        <p class="text-sm text-red-700">
          ⚠️ Please contact a licensed representative at 1-844-726-0907 from 8
          AM to 8 PM (Mon - Fri); 10 AM to 4 PM (Sat) to get an accurate quote.
          With quotes that have multiple licence suspensions, speaking with a
          representative will ensure that the incidents are accurately
          incorporated into your insurance quote..
        </p>
      </div>
    </div>

    <!-- <CHANGE> Added accidents section -->
    <!-- TODO No to 6 accidents allowed -->
    <div
      class="mb-6 p-4 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl border border-orange-200"
    >
      <h4 class="text-md font-semibold text-gray-800 mb-4 flex items-center">
        <svg
          class="w-4 h-4 mr-2 text-orange-600"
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
        Accidents
      </h4>
      <div class="mb-4">
        <label class="text-sm font-medium text-gray-700 mb-2 block"
          >Number of at-fault accidents in the past 3 years?</label
        >
        <div class="flex flex-wrap gap-3">
          <select
            v-model="store.drivers[activeDriverIndex].accidentCount"
            class="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm"
          >
            <option value="0">None</option>
            <option
              v-for="num in ['1', '2', '3', '4', '5']"
              :key="num"
              :value="+num"
            >
              {{ `Yes, ${+num}` }}
            </option>
          </select>
        </div>
      </div>

      <!-- <CHANGE> Show accident details based on count -->
      <div
        v-if="parseInt(store.drivers[activeDriverIndex].accidentCount) > 0"
        class="space-y-3"
      >
        <div
          v-for="accidentIndex in parseInt(
            store.drivers[activeDriverIndex].accidentCount
          )"
          :key="accidentIndex"
          class="p-3 bg-white rounded-xl border border-gray-200"
        >
          <h5 class="font-medium text-gray-800 mb-2">
            Accident {{ accidentIndex }}
          </h5>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block"
                >Month</label
              >
              <select
                v-model="
                  getAccidentDate(activeDriverIndex, accidentIndex - 1).month
                "
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="">Select month...</option>
                <option v-for="(month, i) in months" :key="i" :value="i + 1">
                  {{ month }}
                </option>
              </select>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block"
                >Year</label
              >
              <select
                v-model="
                  getAccidentDate(activeDriverIndex, accidentIndex - 1).year
                "
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="">Select year...</option>
                <option v-for="year in recentYears" :key="year" :value="year">
                  {{ year }}
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- <CHANGE> Added traffic tickets section -->
    <!-- TODO No to 6 trafiic allowed -->
    <div
      class="mb-6 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-2xl border border-purple-200"
    >
      <h4 class="text-md font-semibold text-gray-800 mb-4 flex items-center">
        <svg
          class="w-4 h-4 mr-2 text-purple-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          ></path>
        </svg>
        Traffic Tickets
      </h4>
      <div class="mb-4">
        <label class="text-sm font-medium text-gray-700 mb-2 block"
          >Number of traffic tickets in the past 3 years?</label
        >
        <div class="flex flex-wrap gap-3">
          <select
            v-model="store.drivers[activeDriverIndex].ticketCount"
            class="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm"
          >
            <option value="0">None</option>
            <option
              v-for="num in ['1', '2', '3', '4', '5']"
              :key="num"
              :value="+num"
            >
              {{ `Yes, ${+num}` }}
            </option>
          </select>
        </div>
      </div>

      <!-- <CHANGE> Show ticket details based on count -->
      <div
        v-if="parseInt(store.drivers[activeDriverIndex].ticketCount) > 0"
        class="space-y-3"
      >
        <div
          v-for="ticketIndex in parseInt(
            store.drivers[activeDriverIndex].ticketCount
          )"
          :key="ticketIndex"
          class="p-3 bg-white rounded-xl border border-gray-200"
        >
          <h5 class="font-medium text-gray-800 mb-2">
            Ticket {{ ticketIndex }}
          </h5>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block"
                >Reason</label
              >
              <select
                v-model="
                  getTicketDetails(activeDriverIndex, ticketIndex - 1).reason
                "
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 text-sm"
              >
                <option value="">Select reason...</option>
                <option value="speeding">Speeding</option>
                <option value="running-red-light">Running Red Light</option>
                <option value="careless-driving">Careless Driving</option>
                <option value="parking">Parking Violation</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block"
                >Month</label
              >
              <select
                v-model="
                  getTicketDetails(activeDriverIndex, ticketIndex - 1).month
                "
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="">Month</option>
                <option v-for="(month, i) in months" :key="i" :value="i + 1">
                  {{ month.substring(0, 3) }}
                </option>
              </select>
            </div>
            <div>
              <label class="text-xs font-medium text-gray-600 mb-1 block"
                >Year</label
              >
              <select
                v-model="
                  getTicketDetails(activeDriverIndex, ticketIndex - 1).year
                "
                class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
              >
                <option value="">Select year...</option>
                <option v-for="year in recentYears" :key="year" :value="year">
                  {{ year }}
                </option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- <CHANGE> Added policy start date -->
    <div
      v-if="activeDriverIndex == 0"
      class="mb-6 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-200"
    >
      <h4 class="text-md font-semibold text-gray-800 mb-4 flex items-center">
        <svg
          class="w-4 h-4 mr-2 text-green-600"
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
        Policy Start Date
      </h4>
      <div>
        <label class="text-sm font-medium text-gray-700 mb-2 block"
          >When would you like your policy to start?</label
        >
        <input
          v-model="store.policyStartDate"
          type="date"
          class="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm sm:text-base"
        />
      </div>
    </div>

    <!-- Vehicle Assignment Card -->
    <div
      class="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200"
    >
      <h4 class="text-md font-semibold text-gray-800 mb-4 flex items-center">
        <svg
          class="w-4 h-4 mr-2 text-blue-600"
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
        Vehicle Assignment
      </h4>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="text-sm font-medium text-gray-700 mb-2 block"
            >Primary Vehicle Driven</label
          >
          <select
            v-model="store.drivers[activeDriverIndex].primaryVehicle"
            class="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm"
          >
            <option value="">Select vehicle...</option>
            <option
              v-for="(vehicle, index) in store.vehicles"
              :key="index"
              :value="index"
            >
              Vehicle {{ index + 1 }} - {{ vehicle.year }} {{ vehicle.make }}
              {{ vehicle.model }}
            </option>
          </select>
        </div>

        <div>
          <label class="text-sm font-medium text-gray-700 mb-2 block"
            >Driver Type</label
          >
          <select
            v-model="store.drivers[activeDriverIndex].link"
            class="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white shadow-sm text-sm"
          >
            <option value="">Select type...</option>
            <option value="Prn">Principal Driver</option>
            <option value="Occ">Occasional Driver</option>
          </select>
        </div>
      </div>
    </div>
    <Button />
  </div>
</template>
