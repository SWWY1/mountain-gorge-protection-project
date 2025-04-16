<template>
    <div class="container">
        <!-- 头部导航栏  -->
        <Header/>

        <!-- 综合展示 -->
        <OverView/>
        
        <!-- 底部 -->
        <Body/>
    </div>
</template>

<script setup lang='ts'>
import Header from '../components/Header.vue'
import Body from '../components/Body.vue'
import OverView from './OverView.vue'
</script>

<style scoped lang='scss'>
.contanier{
    display: flex;
}

</style>