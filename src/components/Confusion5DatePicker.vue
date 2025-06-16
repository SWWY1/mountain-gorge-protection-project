<template>
    <!-- 时间选择器 -->
    <div class="date-picker">
        <div class="phase-option">
            <div class="phase">本周</div>
            <div class="phase">本月</div>
            <div class="phase">本季</div>
            <div class="phase">本年</div>
        </div>
        <div class="date-option">
            <el-date-picker
            class="el-date-picker"
            v-model="value"
            type="daterange"
            start-placeholder="自定义时间段"
            :default-time="defaultTime"
            prefix-icon="none"
            />
            <img src="../assets/images/倒三角.png" alt="">
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const value = ref('')
const defaultTime = ref<[Date,Date]>([
    new Date(2000, 1, 1, 0, 0, 0),
    new Date(2000, 2, 1, 23, 59, 59),
])
</script>

<style scoped lang='less'>
@keyframes sideInRight {
    from{
        opacity: 0;
        transform: translateX(100%);
    }
    to{
        opacity: 1;
        transform: translateX(0);
    }
}
.date-picker{
    height: 34px;
    display: flex;
    pointer-events: auto;
    animation: sideInRight 1.5s ease;
    .phase-option{
        display: flex;
        line-height: 34px;
        .phase{
        width: 76px;
        height: 34px;
        text-align: center;
        background-repeat: no-repeat;
        background-image: url('../assets/images/本月.png');
        transition: background-image 0.3s ease-out;
        }
    }
    .phase:hover{
        background-image: url('../assets/images/本周.png');
        background-repeat: no-repeat;
    }
    .date-option{
        width: 279px;
        display: flex;
        color: #fff;
        margin-left: 23px;
        align-items: center;
        border: 1px solid #0A8456;
        --el-border-color: rgba(0,0,0,0);
        --el-color-primary: rgba(0,0,0,0);
        --el-fill-color-blank:rgba(0,0,0,0);
        --el-border-color-hover:rgba(0,0,0,0);
        :deep(.el-date-editor){
            padding: 0;
            --el-date-editor-daterange-width:279px;
        }   
        img{
            width: 16px;
            height: 9px;
            margin-right: 16px;
        }                                                    
    }
    
}
</style>