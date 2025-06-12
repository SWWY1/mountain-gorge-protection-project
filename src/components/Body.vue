<template>
    <div class="container">
        <!-- 警情通知 -->
        <WarningInform class="warning"/>
        <!-- 顶部事件 -->
        <TopEvents class="events"/>
        <!-- 底部资源 -->
        <BottomResource class="resource"/>
    </div>
</template>

<script setup>
import WarningInform from './WarningInform.vue';
import TopEvents from './TopEvents.vue';
import BottomResource from './BottomResource.vue';
</script>

<style scoped lang='less'>
.container{
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    .events{
        position: absolute;
        top: 190px;
    }
}
</style>