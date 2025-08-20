import { type RouteRecordRaw,createRouter,createWebHashHistory } from 'vue-router';
import Home from "../views/Home.vue";
import OverView from "../views/OverView.vue";
import Confusion5 from "../views/Confusion5.vue";
import WaterAir from "../views/WaterAir.vue";
import FireAlarm from '../views/FireAlarm.vue';

export const routes:RouteRecordRaw[] = [
    {path:"/",redirect:'/home'},
    {
        path:"/home",
        component:Home,
        redirect:"/home/overview",
        children:[
            // 综合展示
            {
                path:"overview",
                meta:{
                    id:"overview",
                    storeName:"overviewQuery"
                },
                component:OverView
            },
            // 问题2
            {
                path:"confusion5",
                meta:{
                    id:"confusion5",
                    storeName:"confusion5Query"
                },
                component: Confusion5
            },
            // 问题3
            {
                path:"water-air",
                meta:{
                    id:"water-air",
                    storeName:"waterAirQuery"
                },
                component:WaterAir
            },
            // 问题4
            {
                path:"fire-alarm",
                meta:{
                    id:"fire-alarm",
                    storeName:"fireAlarmQuery"
                },
                component: FireAlarm
            },
            
        ]
    }
]

const router = createRouter({
    history:createWebHashHistory(),
    routes
})