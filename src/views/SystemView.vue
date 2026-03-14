<script setup lang="ts">
import SystemMap from "@/components/SystemMap.vue";
</script>

<template>
    <main class="wrapper">
        <h1 class="heading">The Cosmere</h1>
        <SystemMap />
    </main>
</template>

<style scoped>
.wrapper {
    box-sizing: content-box;
    max-width: 800px;
    padding: 0 32px;
    margin: auto;
}

.heading {
    font-family: var(--font-cursive);
    color: var(--color-accent);
    font-size: clamp(2rem, 12vw, 5rem);
    text-align: right;
    margin-bottom: -0.5ex;
}
</style>
