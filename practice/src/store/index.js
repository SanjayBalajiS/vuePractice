import { createStore } from "vuex";
import axios from "axios";

const API = "https://supreme-garbanzo-wwqvxpvp74vh5x76-3000.app.github.dev/tasks";

const store = createStore({
    state: {
        tasks: []
    },
    getters: {
        allTasks(state) {
            return state.tasks;
        },
        completedTasks(state) {
            return state.tasks.filter((task) => task.completed);
        },

        pendingTasks(state) {
            return state.tasks.filter((task) => !task.completed);
        }
    },
    mutations: {
        SET_TASKS(state, tasks) {
            state.tasks = tasks;
        },

        ADD_TASK(state, task) {
            state.tasks.push(task);
        },

        DELETE_TASK(state, taskId) {
            state.tasks = state.tasks.filter(
                (task) => task.id !== taskId
            );
        },

        TOGGLE_TASK(state, updatedTask) {
            const task = state.tasks.find(
                (task) => task.id === updatedTask.id
            );

            if (task) {
                task.completed = updatedTask.completed;
            }
        }
    },

    actions: {
        async fetchTasks({ commit }) {
            try {
                const response = await axios.get(API);
                commit("SET_TASKS", response.data);
            } catch (error) {
                console.log("Error fetching tasks:", error);
            }
        },
        async addTask({ commit }, task) {
            try {
                const response = await axios.post(API, task);
                commit("ADD_TASK", response.data);
            } catch (error) {
                console.log("Error adding task:", error);
            }
        },

        async deleteTask({ commit }, taskId) {
            try {
                await axios.delete(`${API}/${taskId}`);
                commit("DELETE_TASK", taskId);
            } catch (error) {
                console.log("Error deleting task:", error);
            }
        },

        async toggleTask({ commit, state }, taskId) {
            try {
                const task = state.tasks.find(
                    (task) => task.id === taskId
                );

                if (!task) return;

                const response = await axios.patch(
                    `${API}/${taskId}`,
                    {
                        completed: !task.completed
                    }
                );

                commit("TOGGLE_TASK", response.data);
            } catch (error) {
                console.log("Error updating task:", error);
            }
        }
    }
});

export default store;