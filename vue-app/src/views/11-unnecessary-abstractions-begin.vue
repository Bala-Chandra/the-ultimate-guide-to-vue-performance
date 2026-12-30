<script setup lang="ts">
import usersData from "@/users.json";
import UserListItem from "@/components/UserListItem.vue";
import { ref, onMounted } from 'vue';
console.time("unnecessary-abstractions-begin");

interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar: string
  birthdate: string
  registeredAt: string
}


const allUsers = ref<User[]>(usersData as User[]).value.slice(0, 1000);

onMounted(() => {
    console.timeEnd("unnecessary-abstractions-begin");
})
</script>

<template>
    <div>
        <h1 class="text-3xl mb-3">Unnecessary Abstractions Begin</h1>
        <h1 class="mb-4 text-3xl font-bold">
            User List ({{ allUsers.length }} users)
        </h1>
        <div>
            <ul>
                <UserListItem v-for="user in allUsers" :key="user.id" :user="user" />
            </ul>
        </div>
    </div>
</template>
