import component from 'element-plus/es/components/tree-select/src/tree-select-option.mjs'
import OverView from '../views/OverView.vue'
import Confusion5 from '../views/Confusion5.vue'
import WaterAir from '../views/WaterAir.vue'
import FireAlarm from '../views/FireAlarm.vue'

//顶部菜单
export const MENULISTLEFT = [
    {
        name: '综合展示',
        path: '/OverView',
        component: OverView,
    },
    {
        name: '五乱专题',
        path: '/Confusion5',
        component: Confusion5,

    },
]
export const MENULISTRIGHT = [
    {
        name: '水质空气专题',
        path: '/WaterAir',
        component: WaterAir,

    },
    {
        name: '防火专题',
        path: '/FireAlarm',
        component: FireAlarm,
    }
]