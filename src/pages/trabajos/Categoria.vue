<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <div>
    <h2 class="text-xl font-semibold">Categoría: {{ route.params.categoria }}</h2>
    <RouterView />
  </div>
</template>