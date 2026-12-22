// importar bibliotecas
import { createRouter, createWebHistory } from 'vue-router';
import PersonasView from '../components/PersonasView.vue';
import NotasView from '../components/NotasView.vue';

// importar vistas

// rutas 
const routes = [
    {
        path: '/',
        redirect: '/personas'
    },
    {
        path:'/personas',
        component: PersonasView
    },
    {
        path: '/notas',
        component: NotasView
    }

];

const router = createRouter({
    history: createWebHistory(),
    routes
}); 

export default router

