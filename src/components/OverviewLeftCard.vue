<template>
    <div class="left-card">
        <!-- 地址下拉框 -->
        <el-select-v2
        class="select"
        v-model="value"
        :options="options"
        placeholder="全市范围"
        suffix-icon="el-icon-triangle"
        multiple
        />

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

const initials = ['全市范围内', '高新区', '鄠邑区', '长安区', '灞桥区', '临潼区', '周至县', '蓝田县']

const value = ref([])
const options = ref(
  Array.from({ length: 1000 }).map((_, idx) => ({
    value: `Option ${idx + 1}`,
    label: `${initials[idx % 10]}`,
  }))
)


</script>

<style scoped lang='scss'>
// .el-icon-triangle{
//     background: url('../assets/images/倒三角.png') center center no-repeat;
//     background-size: 4px;
// }
.left-card{
    color: #B8FFE8;
    .select{
        width: 207px;
        height: 33px;
        margin-top: 32px;
        border-radius: 2px;
        border: 1px solid #0A8456;
        --el-fill-color-blank:rgba(0,0,0,0);
    }
    .nav{
        height: 36px;
        font-size: 18px;
        margin-top: 23px;
        display: flex;
        align-items: center;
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
    }
    .sky-monitor-system{
        background-image: url('../assets//images/天地网背景.png');
    }
}
</style>