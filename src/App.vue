<script setup>
import ScaleBox from './components/ScaleBox.vue'
</script>

<template>     
    <ScaleBox>
        <!-- 路由出口 -->
        <router-view></router-view>
    </ScaleBox>
</template>

<style lang="less">
::-webkit-scrollbar{
    width: 0 !important;
}
::-webkit-scrollbar{
    width: 0 !important;height: 0;
}


</style>
