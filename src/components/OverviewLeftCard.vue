<template>
    <div class="left-card">
        <!-- 地址下拉框 -->
        <el-dropdown>
            <el-button class="elButton" type="primary">
                全市范围
                <el-icon class="el-icon--right"><img src="../assets/images/倒三角.png" alt=""></el-icon>
            </el-button>
            <template #dropdown>
                <el-dropdown-menu>
                <el-dropdown-item>全市范围内</el-dropdown-item>
                <el-dropdown-item>高新区</el-dropdown-item>
                <el-dropdown-item>鄠邑区</el-dropdown-item>
                <el-dropdown-item>长安区</el-dropdown-item>
                <el-dropdown-item>灞桥区</el-dropdown-item>
                <el-dropdown-item>临潼区</el-dropdown-item>
                <el-dropdown-item>周至县</el-dropdown-item>
                <el-dropdown-item>蓝田县</el-dropdown-item>
                </el-dropdown-menu>
            </template>
        </el-dropdown>

        <!-- 天地网检测体系 -->
        <div class="sky-monitor-system">
            <div class="nav"><span>天空地网监测体系</span></div>
            <!-- 不同方式监测数量展示 -->
            <SkyMonitorSystem/>
        </div>

    </div>

</template>

<script setup lang='ts'>
import { ref } from 'vue'
import SkyMonitorSystem from './SkyMonitorSystem.vue'

</script>

<style scoped lang='scss'>
.left-card{
    color: #B8FFE8;
    .elButton{
        width: 207px;
        height: 32px;
        display: flex;
        font-size: 15px;
        margin-top: 32px;
        justify-content: space-between;
        border: 1px solid #0A8456;
        background-color: rgba(0, 0, 0, 0);
        --el-color-primary: rgba(0, 0, 0, 0);
        --el-fill-color-blank: rgba(0, 0, 0, 0);
        --el-button-outline-color: rgba(0, 0, 0, 0);
        .el-icon--right{
            margin-left: 104px;
        }
    }
    .nav{
        height: 36px;
        font-size: 18px;
        margin-top: 23px;
        display: flex;
        align-items: center;
        overflow: hidden;
        background-image: url('../assets/images/左-天空地网.png');
        span{
            margin-left: 36px;
            background: linear-gradient(
            180deg,
            #EAF9F7 16%,
            #439479 100%
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        }
        animation: typing 2s steps(10,end);
        @keyframes typing {
            from{
                opacity: 0;
                width: 0;
            }
            to{
                opacity: 1;
                width: 100%;
            }
        }
    }
    .sky-monitor-system{
        background-image: url('../assets//images/天地网背景.png');
    }
}
</style>