<script setup>
import Header from './components/Header.vue'
import Body from './components/Body.vue'
import OverviewLeftCard from './components/OverviewLeftCard.vue'
import Confudion5Count from './components/Confusion5Count.vue'
import ScaleBox from './components/ScaleBox.vue'

</script>

<template>     
    <ScaleBox>
        <!-- 头部导航栏  -->
        <Header class="header-top"/>
        <div class="container">
            <!-- 综合展示 -->
            <OverviewLeftCard class="overview-left"/>        

            <!-- 中间-底部 -->
            <Body class="body-center"/>

            <!-- 五乱 -->
            <Confudion5Count class="confusion5-right"/>
        </div>
    </ScaleBox>
</template>

<style lang="less">
.header-top{
    margin-top: 30px;
    margin-left: 50px;
}
.container{
    margin-top: 40px;
    display: flex;
    .overview-left{
        width: 602px;
        height: 825px;
        margin-left: 50px;
    }
    .body-center{
        width: 1356px;
        height: 825px;
        display: flex;
    }
    .confusion5-right{
        width: 602px;
        height: 825px;
        margin-right: 50px;
    }
}
</style>
