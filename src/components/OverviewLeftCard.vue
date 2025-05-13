<template>
    <div class="left-card">
        <!-- 地址下拉框 -->
        <div class="address">
            <el-select
            v-model="value"
            filterable
            placeholder="全市范围"
            style="width: 240px"
            class="elSelect"
            suffix-icon="none"
            >
                <el-option
                v-for="item in options"
                :key="item.value"
                :label="item.label"
                :value="item.value"
                />
            </el-select>
            <img src="../assets/images/倒三角.png" alt="">
        </div>


        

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

const value = ref('')
const options = [
    {
        value: '全市范围内',
        label: '全市范围内',
    },
    {
        value: '高新区',
        label: '高新区',
    },
    {
        value: '鄠邑区',
        label: '鄠邑区',
    },
    {
        value: '长安区',
        label: '长安区',
    },
    {
        value: '灞桥区',
        label: '灞桥区',
    },
    {
        value: '临潼区',
        label: '临潼区',
    },
    {
        value: '周至县',
        label: '周至县',
    },
    {
        value: '蓝田县',
        label: '蓝田县',
    },
]

</script>

<style scoped lang='less'>
@keyframes sideInLeft {
    from{
        opacity: 0;
        transform: translateX(-100%);
    }
    to{
        opacity: 1;
        transform: translateX(0);
    }
}
.left-card{
    color: #B8FFE8;
    .address{
        display: flex;
        align-items: center;
        animation: sideInLeft 1.5s ease;
        .elSelect{
            width: 207px;
            height: 32px;
            display: flex;
            font-size: 15px;
            margin-top: 32px;
            justify-content: space-between;
            border: 1px solid #0A8456;
            background-color: rgba(0, 0, 0, 0);
            --el-border-color: rgba(0,0,0,0);
            --el-color-primary: rgba(0, 0, 0, 0);
            --el-border-color-hover: rgba(0,0,0,0);
            --el-fill-color-blank: rgba(0, 0, 0, 0);
            --el-button-outline-color: rgba(0, 0, 0, 0);
        }
        img{
            width: 16px;
            height: 9px;
            margin-left: -30px;
            margin-top: 30px;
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
        animation: sideInLeft 1s ease;
    }
    .sky-monitor-system{
        background-image: url('../assets//images/天地网背景.png');
    }
}
</style>