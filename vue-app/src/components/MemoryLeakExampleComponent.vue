<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

const handleKeyDown = (e: KeyboardEvent) => {
    console.log(e.key)
}
onMounted(() => {
    window.addEventListener("keydown", handleKeyDown)
})
onUnmounted(
  () => {
    window.removeEventListener("keydown", handleKeyDown)
  })
</script>
<template>
    <div>
        <p>A little too obvious memory leak</p>
    </div>
</template>
