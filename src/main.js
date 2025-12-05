// imports function from vue and pinia libraries
import { createApp } from 'vue'

import { createPinia } from 'pinia'

import './style.css'
// Imports default from App.vue. Tells main.js to us App.vue as top level component
import App from './App.vue'

// Calls the createApp function to create an instance of Vue and passes App.vue's import as the argument
const app = createApp(App)

// Initiates an instance of Pinia
const pinia = createPinia()

// Tells the Vue instance to use pinia
app.use(pinia)

// mounts the Vue app to the #app div in index.html
app.mount('#app')
