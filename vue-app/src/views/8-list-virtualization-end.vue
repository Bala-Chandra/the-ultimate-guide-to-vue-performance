<script setup lang="ts">
import UserListItem from "@/components/UserListItem.vue";
import usersData from "@/users.json";
import { ref } from 'vue';
import { useVirtualList } from '@vueuse/core';

interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar: string
  birthdate: string
  registeredAt: string
}


const users = ref<User[]>(usersData as User[])
const {
    list: userList,
    containerProps,
    wrapperProps,
} = useVirtualList(users, {
    // Keep `itemHeight` in sync with the item's row.
    itemHeight: 112,
});
</script>

<template>
    <div>
        <h1 class="text-3xl mb-3">List Virtualization End</h1>
        <h1 class="mb-4 text-3xl font-bold">
            User List ({{ users.length }} users)
        </h1>
        <div v-bind="containerProps" style="height: calc(100vh - 300px)">
            <ul v-bind="wrapperProps">
                <UserListItem v-for="user in userList" :key="user.data.id" :user="user.data" />
            </ul>
        </div>
    </div>
</template>
