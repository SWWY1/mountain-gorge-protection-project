<template>
    <div class="container">        
        <div class="nav"><span>五乱事件统计统计分析</span></div>
        <!-- 左侧环比图 -->
        <div class="total-left">
            <div class="title-left">
                <span>五乱事件变化同环比</span>
            </div>
            <div ref="chartBar" class="bar-chart">
                <Confusion5AnalysisChange/>
            </div>
        </div>
        <!-- 右侧趋势图 -->
        <div class="total-right">
            <div class="title-line">
                <span>五乱事件变化趋势图</span>
            </div>
            <div ref="chartLine" class="chart-line">
                
            </div>
        </div>
    </div>
</template>

<script setup lang='ts'>
import { ref,onMounted,onBeforeUnmount } from 'vue';
import * as echarts from 'echarts';  
import Confusion5AnalysisChange from './Confusion5AnalysisChange.vue';

onMounted(()=>{
    initRightChart()
})


const chartLine = ref()
let lineChart;
const initRightChart=() => {
    lineChart = echarts.init(chartLine.value)
    lineChart.setOption(
        {
            tooltip: {
                trigger: 'axis'
            },
            legend: {
                data: [
                    {
                        name:'乱采乱挖',
                        textStyle:{
                            color:'#fff',
                            fontSize:8
                        },
                        icon:'../assets/images/line图例-4.png'
                    },
                    {
                        name:'乱搭乱建',
                        textStyle:{
                            color:'#EFF2F1',
                            fontSize:8
                        },
                        icon:'../assets/images/line图例-4.png'
                    },
                    {
                        name:'乱排乱放',
                        textStyle:{
                            color:'#EFF2F1',
                            fontSize:8
                        },
                        icon:'../assets/images/line图例-4.png'
                    },
                    {
                        name:'乱捕乱猎',
                        textStyle:{
                            color:'#EFF2F1',
                            fontSize:8
                        },
                        icon:'../assets/images/line图例-4.png'
                    },
                    {
                        name:'乱砍乱伐',
                        textStyle:{
                            color:'#EFF2F1',
                            fontSize:8,
                        },
                        icon:'../assets/images/line图例-4.png'
                    }
                ],
                itemWidth:4,
                itemHeight: 11
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            toolbox: {
                feature: {
                }
            },
            xAxis: {
                type: 'category',
                boundaryGap: true,
                data: ['2月', '4月', '6月', '8月', '10月', '12月'],
                axisLabel:{
                    color:'white'
                }
            },
            yAxis: {
                type: 'value',
                min:0,
                max:30,
                splitLine:{
                    lineStyle:{
                        type:'dashed',
                        color:'#38554E'
                    }
                }
            },
            series: [
                {
                name: '乱采乱挖',
                type: 'line',
                color:'#DE2DEE',
                data: [27, 29, 21, 18, 21, 22],
                },
                {
                name: '乱搭乱建',
                type: 'line',
                color:'#FFC144',
                smooth: true,
                data: [24, 18, 9, 10, 14, 18]
                },
                {
                name: '乱排乱放',
                type: 'line',
                color:'#00FFC0',
                data: [22, 15, 16, 13, 16, 20]
                },
                {
                name: '乱捕乱猎',
                type: 'line',
                color:'#04B4F6',
                smooth: true,
                data: [20, 21, 12, 10, 11, 15]
                },
                {
                name: '乱砍乱伐',
                type: 'line',
                color:'#FF5858',
                data: [18, 14, 19, 15, 10, 12]
                }
            ]
        }
    )
    const obs2 =new ResizeObserver(()=>{
        lineChart.resize()
        })

        obs2.observe(chartLine.value)
        onBeforeUnmount( ()=>{
            obs2.disconnect()
        })
}



</script>

<style scoped lang='less'>
@keyframes fadeIn {
    from{
        opacity: 0;
    }
    to{
        opacity: 1;
    }
}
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
@keyframes spinner {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}
.container{
    background-image: url('../assets/images/五乱背景.png');
    .nav{
        width: 100%;
        height: 36px;
        display: flex;
        font-size: 18px;
        text-align: left;
        align-items: center;
        background-image: url('../assets/images/左-天空地网.png');
        animation: fadeIn 1.5s ease,sideInRight 1.5s ease;
        span{
            margin-left: 36px;
            background: linear-gradient(
            180deg,
            #EAF9F7 16%,
            #61CDA7 100%
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        }
    }
    .total-left{
        .title-left{
            animation: sideInRight 1.5s ease;
            width: 264px;
            height: 19px;
            line-height: 16px;
            text-align: left;
            margin-top: 20px;
            margin-left: 35px;
            background-image: url('../assets/images/资源监测.png');
            background-repeat: no-repeat;
            span{
                margin-left: 20px;
                font-size: 15px;
                color: #fff;
            }
        }
        .bar-chart{
            width: 258px;
            height: 300px;
            font-size: 12px;
            margin-top: 18px;
            margin-left: 35px;
            animation: spinner 1.5s linear 1;
        }
    }
    .total-right{
        .title-line{
            animation: sideInRight 1.5s ease;
            width: 264px;
            height: 19px;
            line-height: 16px;
            text-align: left;
            margin-top: 20px;
            margin-left: 35px;
            background-image: url('../assets/images/资源监测.png');
            background-repeat: no-repeat;
            span{
                margin-left: 20px;
                font-size: 15px;
                color: #fff;
            }
        }
        .chart-line{
            width: 264px;
            height: 250px;
            font-size: 12px;
            margin-top: 18px;
            margin-left: 35px;
            animation: spinner 1.5s linear 1;
        }
    }
}
</style>