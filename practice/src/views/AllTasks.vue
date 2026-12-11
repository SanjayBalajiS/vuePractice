<script setup>
import { ref, computed } from "vue";
import { useStore } from "vuex";

const store = useStore();
const newTask = ref("");

const tasks = computed(() => store.getters.allTasks);
async function addTask() {
  if (!newTask.value.trim()) return;

  await store.dispatch("addTask", {
    title: newTask.value.trim(),
    completed: false,
  });

  newTask.value = "";
}

function deleteTask(id) {
  store.dispatch("deleteTask", id);
}

function toggleTask(id) {
  store.dispatch("toggleTask", id);
}
</script>
<template>
  <div class="tasks-container">
    <h2>All Tasks</h2>
    <div class="task-form">
      <input v-model="newTask" placeholder="Enter a task" />

      <button class="add-button" @click="addTask">Add Task</button>
    </div>
    <ul class="task-section">
      <li v-for="task in tasks" :key="task.id" class="task-item"
        :class="{ completed: task.completed }">
        <input type="checkbox" :checked="task.completed" @change="toggleTask(task.id)"/>

        <span class="task-title">{{ task.title }}</span>

        <button class="delete-button" @click="deleteTask(task.id)">
          Delete
        </button>
      </li>
    </ul>
  </div>
</template>



<!-- <template>
  <div class="tasks-container">

    <h2>All Tasks</h2>

    <div class="task-form">
      <input
        v-model="newTask"
        placeholder="Enter a task"
      />

      <button class="add-button" @click="addTask">
        Add Task
      </button>
    </div>

    <ul class="task-section">
      <li
        v-for="task in tasks"
        :key="task.id"
        class="task-item"
        :class="{ completed: task.completed }"
      >
        <input
          type="checkbox"
          :checked="task.completed"
          @change="toggleTask(task.id)"
        />

        <span class="task-title">{{ task.title }}</span>

        <button
          class="delete-button"
          @click="deleteTask(task.id)"
        >
          Delete
        </button>
      </li>
    </ul>

  </div>
</template>
-->
