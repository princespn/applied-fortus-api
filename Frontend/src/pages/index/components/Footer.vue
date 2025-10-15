<template>
  <footer class="relative bg-green-800 text-green-50 py-16 overflow-hidden">
    <!-- Top Curve -->
    <div
      class="absolute -top-16 left-0 w-full h-32 bg-green-50 rounded-b-full"
    ></div>

    <div
      class="max-w-6xl mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8"
    >
      <!-- About / Quote -->
      <div class="space-y-4">
        <h3 class="text-2xl font-bold text-green-100">Insurance Canada</h3>
        <p class="italic text-green-200">
          "Protect what matters most. Your safety, our priority."
        </p>
      </div>

      <!-- Quick Links -->
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-green-100">Quick Links</h4>
        <ul class="space-y-2">
          <li>
            <a
              href="#hero"
              class="hover:underline hover:text-green-200 transition"
              >Home</a
            >
          </li>
          <li>
            <a
              href="#faq"
              class="hover:underline hover:text-green-200 transition"
              >FAQ</a
            >
          </li>
          <li>
            <a
              href="#testimonials"
              class="hover:underline hover:text-green-200 transition"
              >Testimonials</a
            >
          </li>
          <li>
            <a
              href="#contact"
              class="hover:underline hover:text-green-200 transition"
              >Contact</a
            >
          </li>
        </ul>
      </div>

      <!-- Contact Info -->
      <div class="space-y-4">
        <h4 class="text-lg font-semibold text-green-100">Contact Us</h4>
        <p>
          Email:
          <a
            href="mailto:info@insurancecanada.com"
            class="hover:underline text-green-200"
            >info@insurancecanada.com</a
          >
        </p>
        <p>
          Phone:
          <a href="tel:+1234567890" class="hover:underline text-green-200"
            >+1 234 567 890</a
          >
        </p>
        <p>Address: 123 Insurance St, Toronto, ON</p>
      </div>
    </div>

    <!-- Bottom -->
    <div class="mt-12 text-center text-green-200 text-sm">
      &copy; 2025 Insurance Canada. All rights reserved.
    </div>
  </footer>
</template>

<script setup>
// No script needed for static footer
</script>

<style>
/* Optional: Fade-in animation */
footer {
  animation: fade-slide 1s ease-out forwards;
}

@keyframes fade-slide {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
