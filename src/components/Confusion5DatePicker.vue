<template>
    <!-- 时间选择器 -->
    <div class="date-picker">
        <div class="phase-option" v-for="item in pharseData" :key="item">
            <div class="phase">{{ item }}</div>
        </div>
        <!-- v-model="value" -->
        <div class="date-option">
            <el-date-picker
            
            type="date"
            placeholder="自定义时间段"
            />
        </div>
    </div>
</template>

<script>
import { ref } from 'vue';

export default{
    data(){
        return{
            pharseData:['本周','本月','本季','本年']
        }
    }
}

const value = ref('')

</script>

<style scoped lang='scss'>
.date-picker{
    height: 34px;
    display: flex;
    // margin-top: 32px;
    // margin-bottom: -50px;
    .phase-option{
        width: 76px;
        height: 34px;
        line-height: 34px;
        text-align: center;
    }
    .phase-option:not(:first-child){
        background-image: url('../assets/images/本月.png');
        background-repeat: no-repeat;
    }
    .phase-option:first-child{
        background-image: url('../assets/images/本周.png');
        background-repeat: no-repeat;
    }
    .date-option{
        opacity: 0.3;
        margin-left: 23px;
        border: 1px solid #0A8457;
    }
}
</style>