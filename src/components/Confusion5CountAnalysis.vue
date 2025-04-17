<template>
    <div class="container">        
        <div class="nav"><span>五乱事件统计统计分析</span></div>
        <div class="total-left">
            <div class="title-left">
                <span>五乱事件变化同环比</span>
            </div>
            <div ref="chartBar" class="bar-chart">
                <Confusion5AnalysisChange/>
            </div>
        </div>
        <div class="total-rigth">
            <div class="title-right">
                <span>五乱事件变化趋势图</span>
            </div>
            <div ref="chartLine" class="chart-right">
                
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

// const chartBar = ref()
// let barChart;
// const initBarChart=() => {
//     barChart = echarts.init(chartBar.value)
//     barChart.setOption(
//         {
//             grid: {
//                 left: '4%',
//                 right: '4%',
//                 bottom: '3%',
//                 containLabel: true
//             },
//             xAxis: {
//             type: 'category',
//             data: ['长安', '临潼', '鄠邑', '周至', '灞桥', '蓝田']
//         },
//             yAxis: {
//                 type: 'value',
//             },
//             series: [
//                 {
//                 data: [360, 50, 240, 38, 92, 160],
//                 type: 'bar',
//                 showBackground: true,
//                 backgroundStyle: {
//                     color: 'rgba(180, 180, 180, 0.2)'
//                 }
//                 }
//             ]
//         }
//     )
//     const obs =new ResizeObserver(()=>{
//         barChart.resize()
//         })

//         obs.observe(chartBar.value)
//         onBeforeUnmount( ()=>{
//             obs.disconnect()
//         })
// }

const chartLine = ref()
let linetChart;
const initRightChart=() => {
    linetChart = echarts.init(chartLine.value)
    linetChart.setOption(
        {
            title: {
            // text: 'Stacked Line'
            },
            tooltip: {
                trigger: 'axis'
            },
            legend: {
                data: [
                    {
                        name:'乱采乱挖',
                        textStyle:{
                            color:'#EFF2F1'
                        },
                        icon:'../assets/images/line图例-4.png'
                    },
                    {
                        name:'乱搭乱建',
                        textStyle:{
                            color:'#EFF2F1'
                        },
                        icon:'../assets/images/line图例-4.png'
                    },
                    {
                        name:'乱排乱放',
                        textStyle:{
                            color:'#EFF2F1'
                        },
                        icon:'../assets/images/line图例-4.png'
                    },
                    {
                        name:'乱捕乱猎',
                        textStyle:{
                            color:'#EFF2F1'
                        },
                        icon:'../assets/images/line图例-4.png'
                    },
                    {
                        name:'乱砍乱伐',
                        textStyle:{
                            color:'#EFF2F1'
                        },
                        icon:'../assets/images/line图例-4.png'
                    }
                ],
                
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            toolbox: {
                feature: {
                saveAsImage: {}
                }
            },
            xAxis: {
                type: 'category',
                boundaryGap: true,
                data: ['2月', '4月', '6月', '8月', '10月', '12月']
            },
            yAxis: {
                type: 'value',
                min:0,
                max:30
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
        linetChart.resize()
        })

        obs2.observe(chartLine.value)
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
        margin-bottom: -20px;
        text-align: left;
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