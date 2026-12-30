<script setup lang="ts">
defineProps<{
  user: {
    firstName: string
    lastName: string
    email: string
    avatar: string
  }
}>()
</script>

<template>
  <li class="flex h-[112px] items-center gap-4 border-b px-4">
    <img :src="user.avatar" alt="" loading="lazy" class="h-16 w-16 rounded-full" />
    <div class="min-w-0">
      <p class="truncate font-semibold">{{ user.firstName }} {{ user.lastName }}</p>
      <p class="truncate text-sm">{{ user.email }}</p>
    </div>
  </li>
</template>
