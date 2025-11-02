<template>
  <main class="min-h-screen bg-gray-50 p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Vue Todos</h1>
    </div>

    <div class="flex gap-2 mb-6">
      <input
        v-model="newTodo"
        @keyup.enter="addTodo"
        placeholder="Add a new task"
        class="border border-gray-400 rounded p-2 flex-1 focus:outline-none focus:ring-2 focus:ring-black"
      />
      <button
        @click="addTodo"
        class="bg-black text-white font-bold px-4 rounded hover:bg-gray-800"
      >
        Add
      </button>
    </div>

    <ul class="space-y-2">
      <li
        v-for="todo in todos"
        :key="todo.id"
        class="flex items-center gap-2 p-2 border border-gray-300 rounded hover:bg-gray-50"
      >
        <input type="checkbox" v-model="todo.completed" @change="toggleTodo(todo)" class="h-5 w-5 cursor-pointer"/>
        <span :class="{ 'line-through text-gray-500': todo.completed }" class="flex-1">
          {{ todo.title }}
        </span>
        <button @click="deleteTodo(todo)" class="text-red-600 hover:text-red-800 text-sm px-2">
          Delete
        </button>
      </li>
    </ul>
  </main>
</template>

<script setup lang="ts">
import { useTodos } from '@/composables/useTodos';

const { todos, newTodo, addTodo, toggleTodo, deleteTodo } = useTodos();
</script>