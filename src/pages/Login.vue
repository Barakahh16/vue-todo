<template>
  <div class="max-w-sm mx-auto mt-10 p-4 border rounded">
    <h2 class="text-lg font-bold mb-4">Login</h2>
    <form @submit.prevent="login">
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="border px-2 py-1 rounded w-full mb-3"
      />
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="border px-2 py-1 rounded w-full mb-3"
      />
      <button type="submit" class="bg-purple-600 text-white px-4 py-2 rounded w-full">
        Login
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { supabase } from '@/lib/supabase'

const email = ref('')
const password = ref('')

const login = async () => {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value,
  })
  if (error) {
    alert(error.message)
  } else {
    alert('Logged in successfully!')
  }
}
</script>
