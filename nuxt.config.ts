export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  typescript: {
    typeCheck: true,
  },
  css: ["~/assets/css/main.css"],
  devtools: { enabled: true },
  runtimeConfig: {
    public: {
      apiBaseUrl: "http://localhost:3000/api", // Nuxt server API base URL
      thirdPartyApiUrl: "https://pokeapi.co/api/v2", // Pokemon API URL
    },
  },
});
