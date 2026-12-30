<script setup lang="ts">
import { ref, defineAsyncComponent } from 'vue';

const loadComponent = () => import('@/components/CodeSplitExampleComponent.vue')
const CodeSplitExampleComponent = defineAsyncComponent(loadComponent);


const loadHomePageComponent = () => import('@/views/HomeView.vue')

console.time('load')
loadComponent();
loadHomePageComponent();
const show = ref(false);
</script>
<template>
    <h1 class="text-3xl mb-3">Prefetching Begin</h1>
    <button
    class="btn mb-3"
    @click="show = !show">
    Toggle Code Splitting Example
  </button>
    <CodeSplitExampleComponent v-if="show" />
    <br>
    <router-link to="/" class="link">Go Home</router-link>
    {{ console.timeEnd('load') }}
</template>
