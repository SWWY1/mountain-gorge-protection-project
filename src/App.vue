<script setup>
// import Home from './views/Home.vue';
import Header from './components/Header.vue'
import Body from './components/Body.vue'
// import OverView from './OverView.vue'
import OverviewLeftCard from './components/OverviewLeftCard.vue'
// import Confusion5 from './Confusion5.vue'
import Confudion5Count from './components/Confusion5Count.vue'

</script>

<template>
    <!-- <Home class="home"/> -->
     
        <!-- 头部导航栏  -->
        <Header class="header-top"/>
    <div class="container">
        <!-- 综合展示 -->
        <!-- <OverView/> -->
         <OverviewLeftCard class="overview-left"/>        

        <!-- 中间-底部 -->
        <Body class="body-center"/>

        <!-- 五乱 -->
         <!-- <Confusion5/> -->
          <Confudion5Count class="confusion5-right"/>

    </div>
</template>

<style lang="less">
#app{
    max-width: 2560px;
    background-image: url('./assets/images/背景.png');
    }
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
