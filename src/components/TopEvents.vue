<template>
    <div class="container">
        <!-- 顶部事件 -->
        <div class="events" v-for="item in eventsData" :key="item">
            <div class="events-num">{{ item.num }}</div>
            <div class="events-unit">{{ item.unit }}</div>
            <div class="events-title">{{ item.title }}</div>
        </div>
    </div>
</template>

<script>
export default{
    data(){
        return{
            eventsData:[
                {
                    num:886,
                    unit:'件',
                    title:'乱采乱挖',
                },
                {
                    num:145,
                    unit:'件',
                    title:'乱搭乱建',
                },
                {
                    num:85,
                    unit:'件',
                    title:'乱排乱放',
                },
                {
                    num:125,
                    unit:'件',
                    title:'乱捕乱猎',
                },
                {
                    num:36,
                    unit:'件',
                    title:'乱砍乱伐',
                },
                {
                    num:25,
                    unit:'件',
                    title:'其他告警',
                },
            ]
        }
    }
}

</script>

<style scoped lang='scss'>
.container{
    width: 1356px;
    height: 130px;
    display: flex;

}
</style>