import { createRouter, createWebHashHistory } from "vue-router";
import { jwtDecode } from "jwt-decode";
import Index from "../pages/index/Index.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Index,
  },
  {
    path: "/auto",
    name: "Vehicle",
    component: () => import("../pages/auto/Index.vue"),
  },
  {
    path: "/home",
    name: "HomePage",
    component: () => import("../pages/home/Index.vue"),
  },
  {
    path: "/login",
    name: "Login",
    component: () => import("../pages/login/Index.vue"),
  },

  // -------- ADMIN ROUTES --------
  {
    path: "/admin",
    component: () => import("../pages/admin/Layout.vue"),
    meta: { requiresAuth: true, role: "admin" },
    children: [
      {
        path: "dashboard",
        name: "Admin Dashboard",
        component: () => import("../pages/admin/dashboard/Index.vue"),
      },
      {
        path: "all-users",
        name: "All Users",
        component: () => import("../pages/admin/all-users/Index.vue"),
      },
      {
        path: "user/:userId",
        name: "User Details",
        component: () => import("../pages/admin/user-details/Index.vue"),
      },
      {
        path: "quote/:quoteId",
        name: "Quote Details",
        component: () => import("../pages/admin/quote-details/Index.vue"),
      },
    ],
  },

  // -------- USER ROUTES --------
  {
    path: "/user",
    component: () => import("../pages/user/Layout.vue"),
    meta: { requiresAuth: true, role: "user" },
    children: [
      {
        path: "dashboard",
        name: "User Dashboard",
        component: () => import("../pages/user/dashboard/Index.vue"),
      },
      {
        path: "profile",
        name: "Profile",
        component: () => import("../pages/user/profile/Index.vue"),
      },
      {
        path: "quote/:quoteId",
        name: "User Quote",
        component: () => import("../pages/user/quote-details/Index.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

// ---- NAVIGATION GUARD ----
router.beforeEach((to, _, next) => {
  const token = localStorage.getItem("token");
  let userRole = null;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      userRole = decoded.role; // make sure your JWT has a "role" claim
    } catch (err) {
      console.error("Invalid token:", err);
      localStorage.removeItem("token");
    }
  }

  if (to.meta.requiresAuth) {
    if (!token) {
      return next("/login");
    }

    if (to.meta.role && to.meta.role !== userRole) {
      // Prevent unauthorized role access
      return next("/");
    }
  }

  next();
});

export default router;
