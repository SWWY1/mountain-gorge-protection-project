<template>
    <!-- 警情通知 -->
    <div class="alarm">
        <img src="../assets/images/铃铛.png" alt="">
        <span>今日接收问题线索5条：其中五乱4条、火情通告1条、水质空气1条...</span>
    </div>
</template>

<script setup lang='ts'>

</script>

<style scoped lang='scss'>
.alarm{
    width: 1356px;
    height: 50px;
    background-image: url('../assets/images/top-警情通告.png');
    background-repeat: no-repeat;
    img{
        margin-top: 8px;
    }
    span{
        font-size: 16px;
        line-height: 34px;
        text-transform: uppercase;
        color: #ffe3ab;
    }
}
</style>