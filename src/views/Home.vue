<template> 
    <ScaleBox>
        <!-- 头部导航栏  -->
        <Header class="header-top"/>
        <router-view></router-view>
        <CenterContent class="bg-image"/>
    </ScaleBox>
</template>

<script setup lang='ts'>
import Header from '../components/Header.vue'
import ScaleBox from '../components/ScaleBox.vue'
import CenterContent from '../components/CenterContent.vue'
</script>

<style scoped lang='less'>
.header-top{   
    display: flex;
    margin: 30px 50px 0;
}
.bg-image{
    position: fixed;
    z-index: -1;
}
</style>