<template>
    <div class="container">
        <!-- 警情通知 -->
        <div class="alarm">
            <img src="../assets/images/铃铛.png" alt="">
            <span>今日接收问题线索5条：其中五乱4条、火情通告1条、水质空气1条...</span>
        </div>
    </div>
</template>

<script setup lang='ts'>

</script>

<style scoped lang='scss'>
.container{
    width: 1356px;
    height: 50px;
    margin: 72px auto 0;
    display: flex;
    align-items: center;
    justify-content: center;
    .alarm{
        width: 800px;
        height: 43px;
        display: flex;
        align-items: center;
        justify-content: center;
        background-image: url('../assets/images/top-警情通告.png');
        background-repeat: no-repeat;
        animation: breathing 1.5s ease 2s infinite;
        @keyframes breathing {
            0% { opacity: 0.8; transform: scale(1); }
            50% { opacity: 1; transform: scale(1.1); }
            100% { opacity: 0.8; transform: scale(1); }
        }
        img{
            width: 19px;
            height: 23px;
            margin-right: 7px;
        }
        span{
            font-size: 16px;
            line-height: 34px;
            text-transform: uppercase; 
            color: #ffe3ab;
        }
    }
}
</style>