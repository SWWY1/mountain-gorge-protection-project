<template>
    <div class="container">        
        <div class="nav"><span>各区县五乱事件统计</span></div>
        <AreaConfusion5Count/>
    </div>
</template>

<script setup lang='ts'>
import AreaConfusion5Count from './AreaConfusion5Count.vue';

</script>

<style scoped lang='scss'>
.container{
    display: flex;
    flex-wrap: wrap;
    // background-color: red;
    .nav{
        width: 100%;
        display: flex;
        align-items: center;
        height: 34px;
        margin-top: 23px;
        text-align: left;
        background-image: url('../assets/images/左-天空地网.png');
        span{
            margin-left: 36px;
            background: linear-gradient(
            180deg,
            #EAF9F7 16%,
            #439479 100%
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        }
    }
}
</style>