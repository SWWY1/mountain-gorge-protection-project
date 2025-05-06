<template>
    <div class="container">        
        <div class="nav"><span>各区县五乱事件统计</span></div>
        <!-- 左侧柱状图 -->
        <div class="total-left">
            <div class="title-left">
                <span>各区县五乱事件统计</span>
            </div>
            <div ref="chartBar" class="bar-chart">
            </div>
        </div>
        <!-- 右侧条形图 -->
        <div class="total-right">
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
import func from '../../vue-temp/vue-editor-bridge';
import { min } from 'moment';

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
                top:'10%',
                left: '4%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
            type: 'category',
            data: ['长安', '临潼', '鄠邑', '周至', '灞桥', '蓝田'],
                axisLabel:{
                    color:'white'
                },
                axisTick:{
                    show:false
                },
                
        },
            yAxis: {
                type: 'value',
                min:0,
                max:400,
                interval:50,
                axisLabel:{
                    color:'#4F7971'
                },
                splitLine:{
                    show:true,
                    lineStyle:{
                        opacity:0.1,
                        width:15,
                        color:'#fff'
                    }
                }
            },
            series: [
                {
                data: [
                    {
                        value:360,
                        itemStyle:{
                            color:'#ef533e'
                        },
                    },
                    {
                        value:50,
                        itemStyle:{
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: '#F65C5C'
                                    },
                                    {
                                        offset: 1,
                                        color: '#D83636'
                                    }
                                ],
                            },
                        }
                    },
                    {
                        value:240,
                        itemStyle:{
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: '#F65C5C'
                                    },
                                    {
                                        offset: 1,
                                        color: '#D83636'
                                    }
                                ],
                            },
                        }
                    },
                    {
                        value:38,
                        itemStyle:{
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: '#F65C5C'
                                    },
                                    {
                                        offset: 1,
                                        color: '#D83636'
                                    }
                                ],
                            },
                        }
                    },
                    {
                        value:92,
                        itemStyle:{
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: '#F65C5C'
                                    },
                                    {
                                        offset: 1,
                                        color: '#D83636'
                                    }
                                ],
                            },
                        }
                    },
                    {
                        value:160,
                        itemStyle:{
                            color: {
                                type: 'linear',
                                x: 0,
                                y: 0,
                                x2: 0,
                                y2: 1,
                                colorStops: [
                                    {
                                        offset: 0,
                                        color: '#F65C5C'
                                    },
                                    {
                                        offset: 1,
                                        color: '#D83636'
                                    }
                                ],
                            },
                        }
                    }
                ],
                type: 'bar',
                color:'#E74A4A',
                barWidth:13,
                label:{
                    show:true,
                    position:'top',
                    textStyle:{
                        color:'#fff',
                        fontSize:14
                    }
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
            legend: {
                data:[
                    {
                        name:'已处置',
                        textStyle:{
                            color:'#fff',
                            fontSize:10
                        }
                    },
                    {
                        name:'未处置',
                        textStyle:{
                            color:'#fff',
                            fontSize:10
                        }
                    }
                ],
                itemWidth:15,
                itemHeight: 11,
                top:'5%',
                itemGap:47,
            },
            grid: {
                top:'10%',
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'value',
                min:0,
                max:200,
                interval:40,
                axisLabel:{
                    formatter:function(value,index){
                        return value * 0.5 +'%'
                    },
                    color:'#4F7971'
                },
                splitLine:{
                    show:true,
                    lineStyle:{
                        opacity:0.1,
                        width:15,
                        color:'#fff'
                    }
                }
            },
            yAxis: {
                type: 'category',
                data: ['长安', '临潼', '鄠邑', '周至', '灞桥', '蓝田'],
                axisLabel:{
                    color:'white'
                },
                axisTick:{
                    show:false
                }
            },
            series: [
                {
                name: '已处置',
                type: 'bar',
                clip: true,
                color:'#46DAE9',
                stack: 'total',
                label: {
                    show: true
                },
                emphasis: {
                    focus: 'series'
                },
                data: [163, 183, 173, 163, 183, 156],           
                },
                {
                name: '未处置',
                type: 'bar',
                clip: true,
                color:'#FFC144',
                stack: 'total',
                label: {
                    show: true
                },
                emphasis: {
                    focus: 'series'
                },
                data: [93, 103, 42, 93, 23, 103],
                barWidth:11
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

<style scoped lang='less'>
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
            margin-left: 35px;
        }
    }
    .total-right{
        .title-right{
            width: 264px;
            height: 19px;
            line-height: 16px;
            text-align: left;
                color: #fff;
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
        .chart-right{
            width: 258px;
            height: 300px;
            font-size: 12px;
            margin-left: 35px;
        }
    }

}
</style>