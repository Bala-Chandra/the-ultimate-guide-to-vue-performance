<script setup lang="ts">
import { computed, ref, watch } from 'vue'

const count = ref(0)
//const isEven = computed(() => count.value % 2 === 0);

// const isEven = computed(() => ({
//   data: count.value % 2 === 0
// }))

const isEven = computed<{ data: boolean }>((oldValue) => {
    const obj = {
        data: count.value % 2 === 0
    }

    if (oldValue && oldValue.data === obj.data) {
        return oldValue;
    }
    return obj;
})

watch(isEven, () => console.log("isEven Changed"))
</script>
<template>
    <h1 class="text-3xl mb-3">Computed Prop Stability Begin</h1>
    <div>{{ count }} is {{ isEven.data ? 'even' : 'odd' }}</div>
    <div class="flex gap-2">
        <button class="btn btn-sm" v-for="n in 5" :key="n" @click="count = n">
            {{ n }}
        </button>
    </div>
</template>
