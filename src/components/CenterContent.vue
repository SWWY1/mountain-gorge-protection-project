<template>
    <!-- 中间的地图 -->
    <div></div>
</template>

<script setup lang='ts'>
</script>

<style scoped lang='scss'>
@keyframes sideInTop {
    0%{
        opacity: 0;
        transform: translateY(-30px) scale(1);
    }
    50%{
        opacity: 0.5;
        transform: translateY(-15px) scale(1.1);
    }
    100%{
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}
div{
    width: 1356px;
    height: 566px;
    animation: sideInTop 1s ease;
    background: url('../assets/images/ditu.png') no-repeat;
}
</style>