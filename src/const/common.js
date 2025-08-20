import component from 'element-plus/es/components/tree-select/src/tree-select-option.mjs'
import OverView from '../views/OverView.vue'
import Confusion5 from '../views/Confusion5.vue'
import WaterAir from '../views/WaterAir.vue'
import FireAlarm from '../views/FireAlarm.vue'

//顶部菜单
export const MENULISTLEFT = [
    {
        name: '综合展示',
        path: '/',
        component: OverView,
    },
    {
        name: '专题2',
        path: '/Confusion5',
        component: Confusion5,

    },
]
export const MENULISTRIGHT = [
    {
        name: '专题3',
        path: '/WaterAir',
        component: WaterAir,

    },
    {
        name: '专题4',
        path: '/FireAlarm',
        component: FireAlarm,
    }
]