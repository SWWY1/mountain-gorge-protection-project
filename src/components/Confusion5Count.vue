<template>
    <div class="container">
        <!-- 日期选择 -->
        <Confusion5DatePicker class="date-picker"/>
        <!-- 各区县五乱事件分析 -->
        <Confusion5CountArea class="area"/>
        <!-- 五乱事件统计分析 -->
        <Confusion5CountAnalysis class="analysis"/>
    </div>
</template>

<script setup lang='ts'>
import { ref } from 'vue'
import Confusion5DatePicker from './Confusion5DatePicker.vue';
import Confusion5CountArea from './Confusion5CountArea.vue';
import Confusion5CountAnalysis from './Confusion5CountAnalysis.vue';

const value1 = ref('')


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
.container{
    width: 602px;
    display: flex;
    flex-wrap: wrap;
    margin: 0;
    color: #F1F3F3;
    position: relative;
    // margin-top: 45px;
    .date-picker{
        position: absolute;
        top: 34px;
    }
    .area{
        position: absolute;
        top: 87px;
    }
    .analysis{
        position: absolute;
        top: 471px;
    }
    .select{
        opacity: 0.3;
    }
}
</style>