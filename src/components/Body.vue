<template>
    <div class="container">
        <!-- 警情通知 -->
        <WarningInform class="warning"/>
        <!-- 顶部事件 -->
        <TopEvents class="events"/>
        <!-- 内容 -->
        <CenterContent class="content"/>
        <!-- 底部资源 -->
        <BottomResource class="resource"/>
    </div>
</template>

<script setup>
import WarningInform from './WarningInform.vue';
import TopEvents from './TopEvents.vue';
import CenterContent from './CenterContent.vue';
import BottomResource from './BottomResource.vue';


</script>

<style scoped lang='scss'>
.container{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}
</style>