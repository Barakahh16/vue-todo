<template>
  <form @submit.prevent="addTodo" class="flex gap-2 mb-4">
    <input
      v-model="newTodo"
      placeholder="Enter a new todo"
      class="border px-2 py-1 rounded w-full"
    />
    <button type="submit" class="bg-purple-600 text-white px-4 py-1 rounded">
      Add
    </button>
  </form>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps<{
  newTodo: string
  addTodo: () => void
}>()

let newTodo = props.newTodo
const addTodo = props.addTodo
</script>
