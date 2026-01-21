import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Crear la aplicación Vue
const app = createApp(App)

// Registrar el router
app.use(router)

// Montar en el elemento #app del index.html
app.mount('#app')