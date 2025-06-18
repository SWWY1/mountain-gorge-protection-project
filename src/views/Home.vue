<template> 
    <ScaleBox v-loading="isLoading" element-loading-background="rgba(0, 0, 0, 0.4)">
        <!-- 头部导航栏  -->
        <Header class="header-top"/>
        <router-view v-if="!isLoading"></router-view>
        <CenterContent class="bg-image"/>
    </ScaleBox>
</template>

<script setup lang='ts'>
import Header from '../components/Header.vue'
import ScaleBox from '../components/ScaleBox.vue'
import CenterContent from '../components/CenterContent.vue'

import { ref } from 'vue'
const isLoading = ref(true)
setTimeout(() => isLoading.value = false, 3400)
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