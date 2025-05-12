<template>
    <!-- 顶部事件 -->
    <div class="container-events">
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

<style  lang='less'>
.container-events{
    width: 1356px;
    display: flex;
    justify-content: center;
    @keyframes bounce {
        0%{opacity: 0.2; transform: translateY(0) scale(1); background-image: url('../assets/images/175乱搭乱建.png');}
        50% {opacity: 0.5; transform: translateY(-50px) scale(1.1); background-image: url('../assets/images/886乱采乱挖.png');}
        100%{opacity: 1; transform: translateY(0) scale(1); background-image: url('../assets/images/175乱搭乱建.png');}
    }
    .events{
        display: flex;
        width: 161px;
        height: 66px;
        transform: translate(0,0);
        align-items: center;
        justify-content: center;
        transition: background-image,transform 0.2s ease-in;
        background-image: url('../assets/images/175乱搭乱建.png');
        background-repeat: no-repeat;
        color: #fff;
        margin-top: 60px;
        margin-left: 18px;
        vertical-align: bottom;
        animation: bounce 2s ease 1;
        .events-num{
            color: #ffc144;
            font-size: 24px;
            font-weight: bold;
        }
        .events-unit{
            color: #ffc144;
            font-size: 15px;
            font-weight: 100;
            margin-left: 4px;
            margin-right: 10px;
        }
        .events-title{
            font-size: 15px;
            font-weight: 500;
        }
    }
    .events:hover{
        color: #FFB0B0;
        transform: translate(0,-10px);
        background-image: url('../assets/images/886乱采乱挖.png');
        background-repeat: no-repeat;
        .events-num{
            font-size: 24px;
            font-weight: bold;
            color: #FFB0B0;
        }
        .events-unit{
            font-size: 15px;
            font-weight: 100;
            color: #FFB0B0;
        }
        .events-title{
            font-size: 15px;
            font-weight: 500;
        }
    }
}
</style>