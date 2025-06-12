<template>
    <!-- 头部导航栏  -->
    <Header class="header-top"/>
    <router-view></router-view>
</template>

<script setup lang='ts'>
import Header from '../components/Header.vue'
</script>

<style scoped lang='less'>
.header-top{   
    display: flex;
    margin: 30px 50px 0;
}
</style>