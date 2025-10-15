<template>
  <div class="max-w-4xl mx-auto p-6 bg-gray-100 min-h-screen">
    <!-- Main Form Container -->
    <div class="bg-white rounded-lg shadow-lg p-8 mb-6">
      <!-- Bundle Discount Question -->
      <div class="mb-8">
        <div class="flex items-start gap-3 mb-4">
          <div
            class="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
          >
            <span class="text-white text-sm font-bold">!</span>
          </div>
          <p class="text-gray-700 leading-relaxed">
            Get a 10-15% discount by bundling multiple policies (e.g. home,
            condo, tenant, insurance) with the same company. Do you own or rent
            and want to bundle your policies?
          </p>
        </div>

        <div class="flex flex-wrap gap-3">
          <label class="flex items-center">
            <input
              type="radio"
              v-model="store.discounts.bundlePolicesType"
              value="Homeowner"
              class="sr-only"
            />
            <span
              class="px-6 py-2 rounded-full border-2 cursor-pointer transition-colors"
              :class="
                store.discounts.bundlePolicesType === 'Homeowner'
                  ? 'bg-green-400 text-white border-green-400'
                  : 'bg-gray-200 text-gray-700 border-gray-300 hover:border-green-300'
              "
            >
              Homeowner
            </span>
          </label>

          <label class="flex items-center">
            <input
              type="radio"
              v-model="store.discounts.bundlePolicesType"
              value="condo"
              class="sr-only"
            />
            <span
              class="px-6 py-2 rounded-full border-2 cursor-pointer transition-colors"
              :class="
                store.discounts.bundlePolicesType === 'condo'
                  ? 'bg-green-400 text-white border-green-400'
                  : 'bg-gray-200 text-gray-700 border-gray-300 hover:border-green-300'
              "
            >
              Condo owner
            </span>
          </label>

          <label class="flex items-center">
            <input
              type="radio"
              v-model="store.discounts.bundlePolicesType"
              value="tenant"
              class="sr-only"
            />
            <span
              class="px-6 py-2 rounded-full border-2 cursor-pointer transition-colors"
              :class="
                store.discounts.bundlePolicesType === 'tenant'
                  ? 'bg-green-400 text-white border-green-400'
                  : 'bg-gray-200 text-gray-700 border-gray-300 hover:border-green-300'
              "
            >
              Tenant
            </span>
          </label>

          <label class="flex items-center">
            <input
              type="radio"
              v-model="store.discounts.bundlePolicesType"
              value="No"
              class="sr-only"
            />
            <span
              class="px-6 py-2 rounded-full border-2 cursor-pointer transition-colors"
              :class="
                store.discounts.bundlePolicesType === 'No'
                  ? 'bg-green-400 text-white border-green-400'
                  : 'bg-gray-200 text-gray-700 border-gray-300 hover:border-green-300'
              "
            >
              No, I don't want this discount
            </span>
          </label>
        </div>
      </div>

      <!-- Tenant Insurance Question -->
      <div class="mb-8">
        <p class="text-gray-700 mb-4">
          Do you currently have a tenant insurance policy?
        </p>
        <div class="flex gap-3">
          <label class="flex items-center">
            <input
              type="radio"
              v-model="hasTenantInsurance"
              value="yes"
              class="sr-only"
            />
            <span
              class="px-6 py-2 rounded-full border-2 cursor-pointer transition-colors"
              :class="
                hasTenantInsurance === 'yes'
                  ? 'bg-green-400 text-white border-green-400'
                  : 'bg-gray-200 text-gray-700 border-gray-300 hover:border-green-300'
              "
            >
              Yes
            </span>
          </label>

          <label class="flex items-center">
            <input
              type="radio"
              v-model="hasTenantInsurance"
              value="no"
              class="sr-only"
            />
            <span
              class="px-6 py-2 rounded-full border-2 cursor-pointer transition-colors"
              :class="
                hasTenantInsurance === 'no'
                  ? 'bg-green-400 text-white border-green-400'
                  : 'bg-gray-200 text-gray-700 border-gray-300 hover:border-green-300'
              "
            >
              No
            </span>
          </label>
        </div>
      </div>

      <!-- CAA Membership Question -->
      <div class="mb-8">
        <div class="flex items-start gap-3 mb-4">
          <div
            class="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
          >
            <span class="text-white text-sm font-bold">!</span>
          </div>
          <p class="text-gray-700">
            Save up to an additional 20%. Please indicate whether you are a
            member of CAA.
          </p>
        </div>

        <select
          v-model="store.discounts.isCAAMember"
          class="w-full max-w-md px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
        >
          <option value="">Select an option</option>
          <option value="yes">Yes, I am a CAA member</option>
          <option value="no">No, I am not a CAA member</option>
        </select>
      </div>

      <!-- Driving App Question -->
      <div class="mb-8">
        <div class="flex items-start gap-3 mb-4">
          <div
            class="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0 mt-1"
          >
            <span class="text-white text-sm font-bold">!</span>
          </div>
          <p class="text-gray-700">
            For a discount of up to 30%, please indicate whether you would
            install an app on your phone that scores your driving habits.
          </p>
        </div>

        <select
          v-model="store.discounts.willInstallAppOnPhone"
          class="w-full max-w-md px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
        >
          <option value="">Select an option</option>
          <option value="true">Yes, I would install the app</option>
          <option value="false">No, I would not install the app</option>
        </select>
      </div>

      <!-- Education Discount -->
      <div class="mb-8">
        <p class="text-gray-700 mb-4">
          Optional: Save up to an additional 10% if you are a graduate or
          student of a Canadian university or college. What Canadian university
          or college did you graduate from/are you attending?
        </p>
        <input
          type="text"
          v-model="store.discounts.universityName"
          placeholder="Enter university or college name"
          class="w-full max-w-2xl px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
        />
      </div>
    </div>

    <!-- Contact Information -->
    <div class="bg-white rounded-lg shadow-lg p-8 mb-6">
      <div class="mb-6">
        <label class="block text-gray-700 mb-2">
          Please provide your email address so we can send you a copy of your
          quotes
        </label>
        <input
          type="email"
          v-model="store.email"
          placeholder="Enter your email address"
          class="w-full max-w-2xl px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
        />
      </div>

      <div class="mb-6">
        <label class="block text-gray-700 mb-2">Phone number</label>
        <input
          type="tel"
          v-model="store.phone"
          placeholder="Enter your phone number"
          class="w-full max-w-2xl px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent"
        />
      </div>
    </div>

    <!-- Consent Section -->
    <div class="bg-white rounded-lg shadow-lg p-8">
      <label class="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          v-model="store.agreeTerms"
          class="mt-1 w-4 h-4 text-green-400 border-gray-300 rounded focus:ring-green-400"
        />
        <span class="text-sm text-gray-600 leading-relaxed">
          To get my quote, I consent to insurancerater.ca and Rates Insurance
          Services disclosing my contact details for post-quote follow up, and
          agree to receive my quote information by email, SMS or phone call, and
          to keep me informed about offers such as Ratesbot renewal service and
          newsletters from RATESDOTCA and its family of companies as further
          described in the Privacy Policy. I may unsubscribe at any time.
        </span>
      </label>
      <Button />
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Button from "./Button.vue";
import { useAutoQuoteStore } from "../../../store/auto-quote-form";

const store = useAutoQuoteStore();

// Form data
const hasTenantInsurance = ref("");
</script>
