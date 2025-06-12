import { createRouter, createWebHashHistory } from 'vue-router';
import Home from '../views/Home.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component:Home,
        children:[
            {
                path: '/OverView',
                component: () =>import("../views/OverView.vue/") /*综合展示*/
            },

            {
                path:"/Confusion5",
                component: ()=>import("../views/Confusion5.vue")/*五乱展示*/
            },

            {
                path: '/WaterAir',
                component: () =>import("../views/WaterAir.vue/") /*水质空气专题*/
            },

            {
                path:"/FireAlarm",
                component: ()=>import("../views/FireAlarm.vue")/*火情预警*/
            },

        ]
    },
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

export default router;
