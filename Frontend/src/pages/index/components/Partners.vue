<script setup>
import { ref, onMounted } from "vue";

//Canadian insurance companies — replace with actual logos
const companies = ref([
  {
    name: "Aviva Canada",
    logo: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Aviva_Logo.svg",
  },
  {
    name: "Intact Insurance",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCHfv806J-LY0zpo9YI46ny4p9d4IPLClt2w&s",
  },
  {
    name: "TD Insurance",
    logo: "https://cdn.ca.yapla.com/company/CPYAqmN6sA5dtX7Tfy3DpJ0b/image/images/tdinsurance_col-2018-05-25-Xsbuh1pW6i8vjfEejnor4Otu.jpg",
  },
  {
    name: "Allstate Canada",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROFwrgUFQgreCA9msSRIHTj3VPjOeR3MzwDg&s",
  },
  {
    name: "CAA Insurance",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/CAA_logo.svg/1200px-CAA_logo.svg.png",
  },
  {
    name: "Co-operators",
    logo: "https://logos-world.net/wp-content/uploads/2021/11/Co-operators-New-Logo.png",
  },
  {
    name: "Desjardins Insurance",
    logo: "https://upload.wikimedia.org/wikipedia/en/0/06/Desjardins_Insurance_logo.png",
  },
  {
    name: "Economical Insurance",
    logo: "https://upload.wikimedia.org/wikipedia/en/b/b1/Economical_Insurance_logo.png",
  },
  {
    name: "RSA Canada",
    logo: "https://www.rsagroup.ca/sites/rsagroup.ca/files/logo/logo-rsa_0.png",
  },
  {
    name: "Wawanesa Insurance",
    logo: "https://www.guidewire.com/_next/image?url=https%3A%2F%2Fedge.sitecorecloud.io%2Fguidewiresodb06-guidewire0f2e-productioncd91-5186%2Fmedia%2Fimages%2Fcustomers%2Faa-customer-logos---success-heros%2Fcustomer-hero-logo-the-wawanesa--500w.jpg%3Fh%3D200%26iar%3D0%26w%3D500&w=1080&q=75",
  },
]);

// Duplicate logos for infinite effect
const sliderLogos = ref([...companies.value, ...companies.value]);

onMounted(() => {
  // (Optional) add animation reset logic if needed
});
</script>

<template>
  <section class="bg-white py-12 relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6">
      <!-- Title -->
      <h2
        class="text-2xl md:text-3xl font-bold text-center text-emerald-600 mb-8"
      >
        We Compare Quotes From Canada’s Top Insurance Companies
      </h2>

      <!-- Slider wrapper -->
      <div class="relative w-full overflow-hidden">
        <div class="flex gap-6 animate-slide whitespace-nowrap">
          <div
            v-for="(company, idx) in sliderLogos"
            :key="idx"
            class="min-w-[180px] flex-shrink-0 bg-emerald-50 border border-emerald-100 rounded-xl shadow-md flex items-center justify-center p-4 hover:scale-105 transition-transform duration-300"
          >
            <img
              :src="company.logo"
              :alt="company.name"
              class="h-12 object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style>
@keyframes slide {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.animate-slide {
  display: flex;
  animation: slide 25s linear infinite;
  width: max-content;
}
</style>
