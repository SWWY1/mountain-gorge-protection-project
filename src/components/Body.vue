<template>
    <div class="container">
        <!-- 警情通知 -->
        <div class="alarm">
            <img src="../assets/images/铃铛.png" alt="">
            <span>今日接收问题线索5条：其中五乱4条、火情通告1条、水质空气1条...</span>
        </div>

        <!-- 底部资源 -->
         <div class="resource" v-for="item in resourceData" :key="item.name">
            <div class="resource-font"><span>{{ item }}</span></div>
            <div class="resource-img"></div>
         </div>
    </div>
</template>

<script>
export default{
    data(){
        return{
            resourceData:['地理时空','专项整治','清除',]
        }
    }
}

</script>

<style scoped lang='scss'>
.container{

    .alarm{
        width: 100%;
        background-image: url('../assets/images/top-警情通告.png');
        background-repeat: no-repeat;
        margin-top: 0;
        img{
            margin-top: 8px;
        }
        span{
            font-size: 16px;
            line-height: 34px;
            text-transform: uppercase;
            color: #ffe3ab;
            // text-align: center;
        }
    }
    .resource{
        display: inline-block;
        // margin-bottom: 10px;
        padding-right: 86px;
        .resource-font{
            width: 86px;
            height: 52px;
            margin: auto;
            background-image: url('../assets/images/地理时空.png');
            background-repeat: no-repeat;
            span{
                background: linear-gradient(
                180deg,
                #FFFBF3 16%,
                #36D59A 100%
                );
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                font-size: 18px;
                color: #36D59A;
                font-weight: 500;
                filter: drop-shadow(0.717px 1.867px 2.5px rgba(1,22,15,0.35));
            }
        }
    }
}
</style>