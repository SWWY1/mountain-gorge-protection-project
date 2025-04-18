<template>
    <div class="container">
        <!-- 警情通知 -->
        <WarningInform/>
        <!-- 顶部事件 -->
        <TopEvents/>
        <!-- 内容 -->
        <BodyContent/>
        <!-- 底部资源 -->
        <BottomResource/>

    </div>
</template>

<script setup>
import WarningInform from './WarningInform.vue';
import TopEvents from './TopEvents.vue';
import BodyContent from './BodyContent.vue';
import BottomResource from './BottomResource.vue';


</script>

<style scoped lang='scss'>
.container{
    display: flex;
    flex-wrap: wrap;
}
</style>