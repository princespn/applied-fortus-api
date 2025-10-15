<script setup>
import { ref } from "vue";
import quoteImg from "/src/assets/images/mainrobo2.png";
import { axiosPublic } from "../../utils/axiosInstances";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const errorMessage = ref("");
const router = useRouter();

async function login() {
  if (!email.value || !password.value) {
    errorMessage.value = "Please enter email and password";
    return;
  }

  try {
    const { data } = await axiosPublic.post("/auth/login", { email, password });

    //save token to local storeage
    localStorage.setItem("token", data.token);

    //base on the role push it to admin or user routes
    const jwtClaims = jwtDecode(data.token);
    if (jwtClaims.role === "admin") router.push("/admin");
    else router.push("/user");
  } catch (err) {
    errorMessage.value = err.message;
  }
}
</script>

<template>
  <div
    class="relative min-h-screen bg-green-50 flex items-center justify-center overflow-hidden"
  >
    <!-- Background Curves -->
    <div
      class="absolute -top-40 -left-40 w-[700px] h-[700px] bg-green-200 rounded-full opacity-40 animate-pulse-slow"
    ></div>
    <div
      class="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-green-300 rounded-full opacity-30 animate-pulse-slow"
    ></div>

    <!-- Quote Image -->
    <img
      :src="quoteImg"
      alt="quote"
      class="absolute top-10 right-10 w-64 h-64 opacity-40 animate-float"
    />

    <!-- Login Form Container -->
    <div
      class="relative bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md z-10 transform transition duration-700 hover:scale-105"
    >
      <h2 class="text-3xl font-extrabold text-green-700 mb-6 text-center">
        Login to Get Your Quote
      </h2>

      <form class="flex flex-col gap-4" @submit.prevent="login">
        <!-- Email -->
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-green-500">
            <i class="fas fa-envelope"></i>
          </span>
          <input
            type="email"
            v-model="email"
            placeholder="Email Address"
            class="w-full pl-10 rounded-xl border-2 border-green-400 px-4 py-3 shadow focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          />
        </div>

        <!-- Password -->
        <div class="relative">
          <span class="absolute left-4 top-1/2 -translate-y-1/2 text-green-500">
            <i class="fas fa-lock"></i>
          </span>
          <input
            type="password"
            v-model="password"
            placeholder="Password"
            class="w-full pl-10 rounded-xl border-2 border-green-400 px-4 py-3 shadow focus:outline-none focus:ring-2 focus:ring-green-500 transition"
          />
        </div>

        <p v-if="errorMessage" class="text-red-500 text-sm">
          {{ errorMessage }}
        </p>

        <button
          type="submit"
          class="bg-green-500 text-white rounded-xl py-3 font-bold mt-2 hover:bg-green-600 transition transform hover:scale-105"
        >
          Login
        </button>
      </form>

      <p class="mt-4 text-center text-gray-500 text-sm">
        Don't have an account?
        <a href="/register" class="text-green-500 font-medium hover:underline"
          >Sign Up</a
        >
      </p>
    </div>
  </div>
</template>

<style scoped>
/* Background floating animation */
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

/* Floating quote image */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}
.animate-float {
  animation: float 6s ease-in-out infinite;
}
</style>
