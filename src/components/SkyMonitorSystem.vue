<template>
    <!-- 不同方式监测数量展示 -->
    <div class="monitor-total">
        <div class="num" v-for="(item,index) in TotalData" :key="index">
            <img :src="item.src">
            <div class="total-font">{{ item.name }}</div>
            <div class="total-num">{{ item.num }}</div>
            <div class="total-unit">{{ item.unit }}</div>
        </div>
    </div>
    <!-- 不同方式监测数据展示 -->
    <div class="monitor-data">

    </div>
</template>

<script>
// import find from '@assets/images/卫星发现.png'
export default{
    data(){
        return{
            TotalData:[
                {
                    src:import('../assets/images/卫星发现.png'),
                    name:'卫星发现',
                    num:'102',
                    unit:'起'
                },
                {
                    src:import('../assets/images/无人机巡查.png'),
                    name:'无人机巡查',
                    num:'1002',
                    unit:'起'
                },
                {
                    src:import('../assets/images/地传监测.png'),
                    name:'地传监测',
                    num:'72',
                    unit:'起'
                },
                {
                    src:import('../assets/images/网格员上报.png'),
                    name:'网格员上报',
                    num:'62',
                    unit:'起'
                },
            ],
            monitorData:[
                {

                }
            ]
        }
    }
}

</script>

<style scoped lang='scss'>
</style>