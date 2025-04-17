<template>
    <div class="container">        
        <div class="nav"><span>各区县五乱事件统计</span></div>
        <div class="total-left">
            <div class="title-left">
                <span>各区县五乱事件统计</span>
            </div>
            <div ref="chartBar" class="bar-chart">

            </div>
        </div>
        <div class="total-rigth">
            <div class="title-right">
                <span>各区县五乱事件处置率</span>
            </div>
            <div ref="chartRight" class="chart-right">
                
            </div>
        </div>
    </div>
</template>

<script setup lang='ts'>
import { ref,onMounted,onBeforeUnmount } from 'vue';
import * as echarts from 'echarts'; 
 

onMounted(()=>{
    initBarChart()
    initRightChart()
})

const chartBar = ref()
let barChart;
const initBarChart=() => {
    barChart = echarts.init(chartBar.value)
    barChart.setOption(
        {
            grid: {
                left: '4%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
            type: 'category',
            data: ['长安', '临潼', '鄠邑', '周至', '灞桥', '蓝田']
        },
            yAxis: {
                type: 'value',
            },
            series: [
                {
                data: [360, 50, 240, 38, 92, 160],
                type: 'bar',
                color:'#E74A4A',
                showBackground: true,
                backgroundStyle: {
                    color: 'rgba(180, 180, 180, 0.2)'
                }
                }
            ]
        }
    )
    const obs =new ResizeObserver(()=>{
        barChart.resize()
        })

        obs.observe(chartBar.value)
        onBeforeUnmount( ()=>{
            obs.disconnect()
        })
}

const chartRight = ref()
let rightChart;
const initRightChart=() => {
    rightChart = echarts.init(chartRight.value)
    rightChart.setOption(
        {
            tooltip: {
            trigger: 'axis',
            axisPointer: {
            type: 'shadow' 
            }
            },
            legend: {},
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'value',
            },
            yAxis: {
                type: 'category',
                data: ['长安', '临潼', '鄠邑', '周至', '灞桥', '蓝田']
            },
            series: [
                {
                name: '已处置',
                type: 'bar',
                color:'#46DAE9',
                stack: 'total',
                label: {
                    show: true
                },
                emphasis: {
                    focus: 'series'
                },
                data: [93, 103, 42, 93, 23, 103]
                },
                {
                name: '未处置',
                type: 'bar',
                color:'#FFC144',
                stack: 'total',
                label: {
                    show: true
                },
                emphasis: {
                    focus: 'series'
                },
                data: [163, 183, 173, 163, 183, 156]
                },

            ]
        }
    )
    const obs2 =new ResizeObserver(()=>{
        rightChart.resize()
        })

        obs2.observe(chartRight.value)
        onBeforeUnmount( ()=>{
            obs2.disconnect()
        })
}



</script>

<style scoped lang='scss'>
.container{
    .nav{
        width: 100%;
        display: flex;
        align-items: center;
        height: 34px;
        margin-top: 23px;
        text-align: left;
        margin-bottom: -20px;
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
    .title-left{
        width: 264px;
        height: 19px;
        line-height: 16px;
        text-align: left;
        margin-left: 35px;
        background-image: url('../assets/images/资源监测.png');
        background-repeat: no-repeat;
        span{
            margin-left: 20px;
            font-size: 12px;
            color: #fff;
            top: 5px;
            background: linear-gradient(    
                180deg,
                #EAF9F7 16%,
                #439479 100%
            );
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    }
    .title-right{
        width: 264px;
        height: 19px;
        line-height: 16px;
        text-align: left;
        margin-left: 35px;
        background-image: url('../assets/images/资源监测.png');
        background-repeat: no-repeat;
        span{
            margin-left: 20px;
            font-size: 12px;
            color: #fff;
            top: 5px;
            background: linear-gradient(
                180deg,
                #EAF9F7 16%,
                #439479 100%
            );
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    }
    .bar-chart{
        width: 264px;
        height: 250px;
        margin-left: 35px;
        font-size: 15px;
    }
    .chart-right{
        width: 264px;
        height: 250px;
        margin-left: 35px;
        font-size: 15px;
    }

}
</style>