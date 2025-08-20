<template>
    <div class="container">
        <!-- 综合展示 -->
        <OverviewLeftCard class="overview-left" />
        <!-- 中间-底部 -->

        <Body class="body-center" />
        <!-- 问题2 -->
        <Confusion5Count class="confusion5-right" />
    </div>
</template>

<script setup lang='ts'>
import OverviewLeftCard from '../components/OverviewLeftCard.vue';
import Body from '../components/Body.vue';
import Confusion5Count from '../components/Confusion5Count.vue';

</script>

<style scoped lang='less'>
.container {
    pointer-events: none;
    display: flex;
    font-family: "Source Han Sans CN";

    .overview-left {
        width: 602px;
        height: 825px;
        margin-left: 40px;
    }

    .body-center {
        width: 1276px;
        height: 825px;
    }

    .confusion5-right {
        width: 602px;
        height: 825px;
        margin-right: 40px;
    }
}
</style>