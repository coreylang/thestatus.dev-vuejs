import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import Demo from '@/views/Demo.vue';
import Contact from '@/views/Contact.vue';
const routes = [
    { path: '/', name: 'Home', component: Home, },
    { path: '/Demo', name: 'Demo', component: Demo },
    { path: '/Contact', name: 'Contact', component: Contact, },
];
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes,
});
export default router;
