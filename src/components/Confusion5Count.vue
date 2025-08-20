<template>
    <div class="container">
        <!-- 日期选择 -->
        <Confusion5DatePicker class="date-picker" />
        <!-- 各区县事件2分析 -->
        <Confusion5CountArea class="area" />
        <!-- 事件2统计分析 -->
        <Confusion5CountAnalysis class="analysis" />
    </div>
</template>

<script setup lang='ts'>
import { ref } from 'vue'
import Confusion5DatePicker from './Confusion5DatePicker.vue';
import Confusion5CountArea from './Confusion5CountArea.vue';
import Confusion5CountAnalysis from './Confusion5CountAnalysis.vue';
</script>

<style scoped lang='less'>
.container {
    display: flex;
    flex-wrap: wrap;
    color: #F1F3F3;

    .date-picker {
        margin-top: 34px;
    }

    .area {
        margin-top: 19px;
    }

    .analysis {
        margin-top: 17px;
    }

    .select {
        opacity: 0.3;
    }
}
</style>