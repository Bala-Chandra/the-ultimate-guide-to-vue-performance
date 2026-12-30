<script setup lang="ts">
import { ref } from 'vue'

const user = ref({
  name: 'John Doe',
  age: 30,
  email: 'john.doe@example.com',
  address: {
    street: '123 Main St',
    city: 'Anytown',
    state: 'CA',
    zip: '12345',
  },
  hobbies: ['reading', 'traveling', 'cooking'],
  bio: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
})
</script>


<template>
  <input :value="user.name" placeholder="Name" class="border p-2 mb-2 w-full rounded" />
  />
  <pre>{{ user }}</pre>
</template>
