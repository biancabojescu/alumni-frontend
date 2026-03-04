import { useAuthStore } from "~/store/auth.store";

export default defineNuxtRouteMiddleware(async () => {
  const authStore = useAuthStore();
  console.log(authStore.isLoggedIn);
  if (!authStore.isLoggedIn) {
    return navigateTo("/login");
  }
});
