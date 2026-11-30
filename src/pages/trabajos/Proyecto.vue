<script setup lang="ts">
import { useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <p>Proyecto: {{ route.params.proyecto }}</p>
</template>
