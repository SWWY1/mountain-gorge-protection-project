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
        <!-- 1、卫星资源监测 -->
        <!-- 标题 -->
        <div class="title-font"><span>卫星资源监测</span></div>
        <!-- 副标题 -->
        <div class="subtitle">
            <img src="../assets/images/卫星总数.png" >
            <div class="font" >
                <span class="subtitle-font">卫星数量:</span>
                <span class="subtitle-num">5</span>
                <span class="subtitle-unit">颗</span>
            </div>
        </div>
        <!-- 数据 -->
        <div class="find-detail-data">
            <div class="detail-monitor-data" v-for="item in findData" :key="item">
                <img :src=item.img >
                <span class="monitor-data-title">{{ item.name }}</span>
                <span class="data-content">{{ item.content }}</span>
            </div>
        </div>

        <!-- 2、无人机监测 -->
        <!-- 标题 -->
        <div class="title-font"><span>无人机监测</span></div>
        <!-- 副标题 -->
        <div class="subtitle">
            <img src="../assets/images/无人机.png" >
            <div class="font" >
                <span class="subtitle-font">无人机:</span>
                <span class="subtitle-num">52</span>
                <span class="subtitle-unit">架</span>
            </div>
        </div>
        <!-- 数据 -->
        <div class="detail-data">
            <div class="detail-monitor-data" v-for="item in uvaData" :key="item">
                <img src="../assets/images/左-小三角.png" >
                <span class="monitor-data-title">{{ item.name }}</span>
                <span class="data-content">{{ item.content }}</span>
            </div>
        </div>

        <!-- 3、地面传感器监测 -->
        <!-- 标题 -->
        <div class="title-font"><span>地面传感器监测</span></div>
        <!-- 副标题 -->
        <div class="subtitle">
            <img src="../assets/images/地面传感器.png" >
            <div class="font" >
                <span class="subtitle-font">地面传感器:</span>
                <span class="subtitle-num">1005</span>
                <span class="subtitle-unit">处</span>
            </div>
        </div>
        <!-- 数据 -->
        <div class="monitor-detail-data">
            <div class="detail-monitor-data" v-for="item in monitorData" :key="item">
                <img src="../assets/images/左-小三角.png" >
                <span class="monitor-data-title">{{ item.name }}</span>
                <span class="data-content">{{ item.content }}</span>
            </div>
        </div>

        <!-- 4、网格员巡查监测 -->
        <!-- 标题 -->
        <div class="title-font"><span>网格员巡查监测</span></div>
        <!-- 副标题 -->
        <div class="subtitle">
            <img src="../assets/images/网格员.png" >
            <div class="font" >
                <span class="subtitle-font">网格员:</span>
                <span class="subtitle-num">88</span>
                <span class="subtitle-unit">人</span>
            </div>
            <img src="../assets/images/监督检查.png" class="check-font-img">
            <div class="check-font" >
                <span class="subtitle-font">监督检查:</span>
                <span class="subtitle-num">8</span>
                <span class="subtitle-unit">人</span>
            </div>
        </div>
        <!-- 数据 -->
        <div class="detail-data">
            <div class="detail-monitor-data" v-for="item in workerData" :key="item">
                <img src="../assets/images/左-小三角.png" >
                <span class="monitor-data-title">{{ item.name }}</span>
                <span class="data-content">{{ item.content }}</span>
            </div>
            <div class="detail-monitor-data" v-for="item1 in checkData" :key="item1">
                    <img src="../assets/images/左-小三角.png" >
                    <span class="monitor-data-title">{{ item1.name }}</span>
                    <span class="data-content">{{ item1.content }}</span>
                </div>
        </div>
    </div>
</template>

<script>
import find from '../assets/images/卫星发现.png'
import walk from '../assets/images/无人机巡查.png'
import monitor from '../assets/images/地传监测.png'
import man from '../assets/images/网格员上报.png'

import triangle from '../assets/images/小三角.png'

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
            findData:[
                {
                    name:'监测类型：',
                    content:'五乱、火情',
                    img:triangle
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
                    img:triangle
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
            ],
            uvaData:[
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
            ],
            monitorData:[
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
            ],
            workerData:[
                {
                    name:'巡查网格：',
                    content:'70个',
                },
                {
                    name:'巡查里程：',
                    content:'220km ',
                },
            ],
            checkData:[
                {
                    name:'人均在线时长：',
                    content:'5h',
                },
                {
                    name:'网格覆盖率：',
                    content:'99%',
                },
            ]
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
            animation: fadeIn 2s ease;
            @keyframes fadeIn {
                from{
                    opacity: 0;
                }
                to{
                    opacity: 1;
                }
            }
        img{
            width: 43px;
            height: 43px;
            margin: 7px 9px 9px 5px;
        }
        .total{
            .total-font{
                height: 14px;
                font-size: 15px;
                color: #fff;
                margin-bottom: 8px;
            }
            .num{
                display: flex;
                .total-num{
                    font-size: 20px;
                    color: #ffc144;
                    font-weight: bold;
                    margin-right: 11px;
                    font-style: italic;
                    font-synthesis: style;
                    animation: breathing 2s ease infinite;
                    @keyframes breathing {
                        0%,100%{
                            opacity: 0.6;
                            transform: scale(1)
                        }
                        50%{
                            opacity: 1;
                            transform: scale(1.1)
                        }
                    }
                }
                .total-unit{
                    width: 12px;
                    height: 12px;
                    font-size: 12px;
                    margin-top: 8px;
                    color: #fff;
                }
            }
        }
    }
}
.monitor-data{
    .title-font{
        height: 19px;
        line-height: 16px;
        text-align: left;
        margin-left: 23px;
        font-size: 15px;
        background-image: url('../assets/images/资源监测.png');
        background-repeat: no-repeat;animation: typing 2s steps(10,end);
        @keyframes typing {
            from{
                opacity: 0;
                width: 0;
            }
            to{
                opacity: 1;
                width: 100%;
            }
        }
        span{
            margin-left: 20px;
            color: #fff;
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
                font-style: italic;
                font-synthesis: style;
                animation: typing 2s steps(10,end);
                @keyframes typing {
                    from{
                        opacity: 0;
                        width: 0;
                    }
                    to{
                        opacity: 1;
                        width: 100%;
                    }
                }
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
                font-style: italic;
                font-synthesis: style;
                animation: breath 2s ease infinite;
                @keyframes breath {
                    0%,100%{
                        opacity: 0.6;
                    }
                    50%{
                        opacity: 1;
                    }
                }
            }
            .subtitle-unit{
                font-size: 14px;
            }
        }
        .check-font-img{
            margin-left: 42px;
        }
        .check-font{
            top: 8px;
            left: 366px;
            position: absolute;
            align-items: flex-end;
            .subtitle-font{
                font-size: 16px;
                font-weight: bold;
                font-style: italic;
                font-synthesis: style;
                animation: typing 2s steps(10,end);
                @keyframes typing {
                    from{
                        opacity: 0;
                        width: 0;
                    }
                    to{
                        opacity: 1;
                        width: 100%;
                    }
                }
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
                font-style: italic;
                font-synthesis: style;
            }
            .subtitle-unit{
                font-size: 14px;
            }
        }
    }
    .find-detail-data{
        display: grid;
        font-size: 15px;
        flex-wrap: wrap;
        margin-left: 23px;
        margin-right: 33px;
        margin-bottom: 10px;
        justify-content: space-between;
        grid-template-columns: 176px 1fr 1.2fr 1fr;
        .detail-monitor-data{
            margin-bottom: 17px;
            align-items: baseline;
            animation: sideInLeft 2s ease;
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
            .data-content{
                color: #FFE3AB;
            }
        }
    }
    .monitor-detail-data{
        display: grid;
        font-size: 15px;
        flex-wrap: wrap;
        margin-left: 23px;
        margin-right: 33px;
        margin-bottom: 10px;
        justify-content: space-between;
        grid-template-columns: 190px 1.5fr 1fr;
        .detail-monitor-data{
            margin-bottom: 17px;
            align-items: baseline;
            animation: sideInLeft 2s ease;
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
            .data-content{
                color: #FFE3AB;
            }
        }
    }
    .detail-data{
        display: flex;
        font-size: 15px;
        flex-wrap: wrap;
        margin-left: 23px;
        margin-right: 33px;
        margin-bottom: 10px;
        justify-content: space-between;
        .detail-monitor-data{
            margin-bottom: 17px;
            align-items: baseline;
            animation: sideInLeft 2s ease;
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
            .data-content{
                color: #FFE3AB;
            }
        }
    }
}

</style>