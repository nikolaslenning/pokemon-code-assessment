<script setup lang="ts">
import navBar from './components/nav.vue';
</script>

<template>
  <navBar />
  <div id='app-vue'>
    <NuxtRouteAnnouncer />
    <NuxtPage id='nuxt-page' />
  </div>
</template>

<style>
#nuxt-page {
  align-items: center;
  display: flex;
  justify-content: center;
  margin: auto;
  max-width: 1300px;
  text-align: center;
}
</style>