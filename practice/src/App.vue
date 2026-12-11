<script setup>
import { onMounted } from 'vue'
import { useStore } from 'vuex'

const store = useStore()

onMounted(() => {
  store.dispatch('fetchTasks')
})
</script>

<template>
  <main class="app-container">

    <header class="header-card app-header">
      <h1>Task Management</h1>
    </header>

    <nav class="navigation">
      <router-link to="/">Dashboard</router-link>
      <router-link to="/tasks">All Tasks</router-link>
      <router-link to="/completed">Completed Tasks</router-link>
      <router-link to="/pending">Pending Tasks</router-link>
    </nav>

    <router-view />

  </main>
</template>