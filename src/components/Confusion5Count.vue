<template>
    <div class="container">
        <!-- 地址下拉框 -->
        <el-select-v2
        class="select"
        v-model="value"
        :options="options"
        placeholder="请选择"
        style="width: 240px"
        multiple
        />
        <Confusion5CountArea/>
        <Confusion5CountAnalysis/>
    </div>
</template>

<script setup lang='ts'>
import { ref } from 'vue'
import Confusion5CountArea from './Confusion5CountArea.vue';
import Confusion5CountAnalysis from './Confusion5CountAnalysis.vue';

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
    width: 601px;
    display: flex;
    flex-wrap: wrap;
    margin: 0;
    color: #F1F3F3;
    .select{
        height: 24px;
        margin-top: 32px;
        margin-bottom: -50px;
        opacity: 0.3;
    }
}
</style>