import LoginView from './components/LoginView.vue'
import BookingView from './components/BookingView.vue'
import ScheduleView from './components/ScheduleView.vue'
import RegisterView from './components/RegisterView.vue'
import {createRouter, createWebHistory} from 'vue-router'


const routes = [
    {path: '/', component: BookingView},
    {path: '/login', component: LoginView},
    {path: '/register', component: RegisterView},
    {path: '/booking', component: BookingView},
    {path: '/schedule', component: ScheduleView}
]

export default createRouter(
    {
        history: createWebHistory(),
        routes
    }
)