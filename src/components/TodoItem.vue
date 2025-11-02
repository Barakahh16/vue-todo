<template>
  <li class="flex justify-between items-center border-b py-2">
    <span
      :class="{ 'line-through text-gray-500': todo.completed }"
      @click="toggleTodo(todo)"
      class="cursor-pointer"
    >
      {{ todo.title }}
    </span>

    <button @click="deleteTodo(todo)" class="text-red-600">✖</button>
  </li>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'
import type { Todo } from '@/lib/supabase'

const props = defineProps<{
  todo: Todo
  toggleTodo: (todo: Todo) => void
  deleteTodo: (todo: Todo) => void
}>()

const { todo, toggleTodo, deleteTodo } = props
</script>
