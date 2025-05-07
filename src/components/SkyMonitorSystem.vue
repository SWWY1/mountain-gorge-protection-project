<template>
    <!-- 不同方式监测数量展示 -->
    <div class="monitor-total">
        <div class="monitor-num" v-for="(item,index) in TotalData" :key="index">
            <img :src="item.src">
            <div class="total">
                <div class="total-font">{{ item.name }}</div>
                <div class="num">
                    <div class="total-num">{{ item.num }}</div>
                    <div class="total-unit">{{ item.unit }}</div>
                </div>
            </div>
        </div>
    </div>
    <!-- 不同方式监测数据展示 -->
    <div class="monitor-data">
        <!-- 标题 -->
        <div class="data-title" v-for="item in monitorDataTitle" :key="item">
            <div class="title">
                <div class="title-font"><span>{{ item.title }}</span></div>
            </div>
            <!-- 副标题 -->
            <div class="subtitle">
                <img :src="item.pic" >
                <div class="font" >
                    <span class="subtitle-font">{{ item.subtitle }}</span>
                    <span class="subtitle-num">{{ item.num }}</span>
                    <span class="subtitle-unit">{{ item.unit }}</span>
                </div>
                <img class="font1-img" :src="item.pic1" >
                <div class="font1" >
                    <span class="subtitle-font">{{ item.subtitle1 }}</span>
                    <span class="subtitle-num">{{ item.num1 }}</span>
                    <span class="subtitle-unit">{{ item.unit1 }}</span>
                </div>
            </div>
            <!-- 数据 -->
            <div class="detail-data">
                <div class="detail-monitor-data" v-for="itemChild in item.dataCon" :key="itemChild">
                    <img src="../assets/images/左-小三角.png" >
                    <span class="monitor-data-title">{{ itemChild.name }}</span>
                    <span class="data-content">{{ itemChild.content }}</span>
                </div>
                <div class="detail-monitor-data" v-for="itemChild1 in item.dataCon1" :key="itemChild1">
                    <img src="../assets/images/左-小三角.png" >
                    <span class="monitor-data-title">{{ itemChild1.name }}</span>
                    <span class="data-content">{{ itemChild1.content }}</span>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import find from '../assets/images/卫星发现.png'
import walk from '../assets/images/无人机巡查.png'
import monitor from '../assets/images/地传监测.png'
import man from '../assets/images/网格员上报.png'

import bgimage from '../assets/images/资源监测.png'
import satellite from '../assets/images/卫星总数.png'
import uav from '../assets/images/无人机.png'
import floor from '../assets/images/地面传感器.png'
import worker from '../assets/images/网格员.png'
import check from '../assets/images/监督检查.png'
import triangle from '../assets/images/左-小三角.png'

export default{
    data(){
        return{
            TotalData:[
                {
                    src:find,
                    name:'卫星发现',
                    num:'102',
                    unit:'起'
                },
                {
                    src:walk,
                    name:'无人机巡查',
                    num:'1002',
                    unit:'起'
                },
                {
                    src:monitor,
                    name:'地传监测',
                    num:'72',
                    unit:'起'
                },
                {
                    src:man,
                    name:'网格员上报',
                    num:'62',
                    unit:'起'
                },
            ],
            monitorDataTitle:[
                {
                    title:'卫星资源监测',
                    src:bgimage,
                    subtitle:'卫星总数:',
                    pic:satellite,
                    num:5,
                    unit:'颗',
                    dataCon:[
                        {
                            name:'监测类型：',
                            content:'五乱、火情',
                        },
                        {
                            name:'可用卫星：',
                            content:'3颗',
                        },
                        {
                            name:'影像类型：',
                            content:'可见光',
                        },
                        {
                            name:'监测周期：',
                            content:'逐月',
                        },
                        {
                            name:'监测类型：',
                            content:'水质',
                        },
                        {
                            name:'可用卫星：',
                            content:'2颗',
                        },
                        {
                            name:'影像类型：',
                            content:'高谱光',
                        },
                        {
                            name:'监测周期：',
                            content:'逐月',
                        },
                    ]
                },
                {
                    title:'无人机监测',
                    src:bgimage,
                    subtitle:'无人机:',
                    pic:uav,
                    num:52,
                    unit:'架',
                    dataCon:[
                        {
                            name:'飞行架次：',
                            content:'70次',
                        },
                        {
                            name:'飞行里程：',
                            content:'220km',
                        },
                        {
                            name:'飞行时长：',
                            content:'5h',
                        },
                        {
                            name:'巡查面积：',
                            content:'500km²',
                        },
                        {
                            name:'重点区域覆盖范围：',
                            content:'120%',
                        },
                        
                    ]
                },
                {
                    title:'地面传感器监测',
                    src:bgimage,
                    subtitle:'地面传感器:',
                    pic:floor,
                    num:1005,
                    unit:'处',
                    dataCon:[
                        {
                            name:'省行业部门：',
                            content:'120/125',
                        },
                        {
                            name:'市行业部门：',
                            content:'120/125',
                        },
                        {
                            name:'区县：',
                            content:'120/125',
                        },
                        {
                            name:'一般保护区覆盖率：',
                            content:'88%',
                        },
                        {
                            name:'建设控制地带覆盖率：',
                            content:'88%',
                        },
                        {
                            name:'水源覆盖率：',
                            content:'100%',
                        },
                        
                    ]
                },
                {
                    title:'网格员巡查监测',
                    src:bgimage,
                    subtitle:'网格员:',
                    subtitle1:'监督检查:',
                    pic:worker,
                    pic1:check,
                    num:88,
                    num1:8,
                    unit:'人',
                    unit1:'人',
                    dataCon:[
                        {
                            name:'巡查网格：',
                            content:'70个',
                        },
                        {
                            name:'巡查里程：',
                            content:'220km ',
                        },
                    ],
                    dataCon1:[
                        {
                            name:'人均在线时长：',
                            content:'5h',
                        },
                        {
                            name:'网格覆盖率：',
                            content:'99%',
                        },
                    ]
                },
            ],

        }
    }
}

</script>

<style scoped lang='scss'>
.monitor-total{
    display: flex;
    margin-left: 23px;
    .monitor-num{
        width: 146px;
        height: 43px;
        display: flex;
        align-items: flex-end;
        flex-wrap: wrap;
        padding: 25px 0 23px 0;
        img{
            width: 43px;
            height: 43px;
            margin: 7px 9px 9px 5px;
        }
        .total{
        .total-font{
            height: 14px;
            font-size: 15px;
            margin-bottom: 8px;
        }
        .num{
            display: flex;
            .total-num{
                font-size: 20px;
                color: #ffc144;
                font-weight: bold;
                margin-right: 6px;
            }
            .total-unit{
                width: 12px;
                height: 12px;
                font-size: 12px;
                margin-top: 8px;
            }
        }
        
    
        }
    }
}
.monitor-data{
    .title{
        .title-font{
            height: 19px;
            line-height: 16px;
            text-align: left;
            margin-left: 23px;
            font-size: 15px;
            background-image: url('../assets/images/资源监测.png');
            background-repeat: no-repeat;
            span{
                margin-left: 20px;
                color: #fff;
            }
        }
    }
    .subtitle{
        color: #FFFFFF;
        display: flex;
        margin: 10px 0 0 7px;
        position: relative;
        .font{
            position: absolute;
            top: 8px;
            left: 84px;
            align-items: flex-end;
            .subtitle-font{
                font-size: 16px;
                font-weight: bold;
                background: linear-gradient(
                180deg,
                #FFFBF3 16%,
                #C1F9FD 100%
                );
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            .subtitle-num{
                font-size: 24px;
                font-weight: bold;
                margin: 0 7px;
            }
            .subtitle-unit{
                font-size: 14px;
            }
        }
        .font1-img{
            margin-left: 42px;
        }
        .font1{
            position: absolute;
            top: 8px;
            left: 366px;
            align-items: flex-end;
            .subtitle-font{
                font-size: 16px;
                font-weight: bold;
            }
            .subtitle-num{
                font-size: 24px;
                font-weight: bold;
                margin: 0 7px;
            }
            .subtitle-unit{
                font-size: 14px;
            }
        }
    }
    .detail-data{
        display: flex;
        font-size: 15px;
        flex-wrap: wrap;
        margin-left: 23px;
        margin-right: 33px;
        margin-bottom: 7px;
        justify-content: space-between;
        .detail-monitor-data{
            margin-bottom: 17px;
            align-items: baseline;
            .data-content{
                color: #FFE3AB;
            }
        }
    }
}
.monitor-data:nth-child(1){
    color: red;
}
</style>