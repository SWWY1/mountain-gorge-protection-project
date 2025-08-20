<template>
    <!-- 不同方式监测数量展示 -->
    <div class="monitor-total">
        <div class="monitor-num" v-for="(item, index) in TotalData" :key="index">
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
        <div class="title-font"><span>指标1监测</span></div>
        <!-- 副标题 -->
        <div class="subtitle">
            <img src="../assets/images/卫星总数.png">
            <div class="font">
                <span class="subtitle-font">指标1:</span>
                <span class="subtitle-num">111</span>
                <span class="subtitle-unit">起</span>
            </div>
        </div>
        <!-- 数据 -->
        <div class="find-detail-data">
            <div class="detail-monitor-data" v-for="item in findData" :key="item">
                <img :src=item.img>
                <span class="monitor-data-title">{{ item.name }}</span>
                <span class="data-content">{{ item.content }}</span>
            </div>
        </div>
        <!-- 2、无人机监测 -->
        <!-- 标题 -->
        <div class="title-font"><span>指标2监测</span></div>
        <!-- 副标题 -->
        <div class="subtitle">
            <img src="../assets/images/无人机.png">
            <div class="font">
                <span class="subtitle-font">指标2:</span>
                <span class="subtitle-num">222</span>
                <span class="subtitle-unit">起</span>
            </div>
        </div>
        <!-- 数据 -->
        <div class="detail-data">
            <div class="detail-monitor-data" v-for="item in uvaData" :key="item">
                <img src="../assets/images/左-小三角.png">
                <span class="monitor-data-title">{{ item.name }}</span>
                <span class="data-content">{{ item.content }}</span>
            </div>
        </div>
        <!-- 3、地面传感器监测 -->
        <!-- 标题 -->
        <div class="title-font"><span>指标3监测</span></div>
        <!-- 副标题 -->
        <div class="subtitle">
            <img src="../assets/images/地面传感器.png">
            <div class="font">
                <span class="subtitle-font">指标3:</span>
                <span class="subtitle-num">333</span>
                <span class="subtitle-unit">起</span>
            </div>
        </div>
        <!-- 数据 -->
        <div class="monitor-detail-data">
            <div class="detail-monitor-data" v-for="item in monitorData" :key="item">
                <img src="../assets/images/左-小三角.png">
                <span class="monitor-data-title">{{ item.name }}</span>
                <span class="data-content">{{ item.content }}</span>
            </div>
        </div>
        <!-- 4、网格员巡查监测 -->
        <!-- 标题 -->
        <div class="title-font"><span>指标4监测</span></div>
        <!-- 副标题 -->
        <div class="subtitle">
            <img src="../assets/images/网格员.png">
            <div class="font">
                <span class="subtitle-font">指标4:</span>
                <span class="subtitle-num">444</span>
                <span class="subtitle-unit">起</span>
            </div>
            <img src="../assets/images/监督检查.png" class="check-font-img">
            <div class="check-font">
                <span class="subtitle-font">指标5:</span>
                <span class="subtitle-num">555</span>
                <span class="subtitle-unit">起</span>
            </div>
        </div>
        <!-- 数据 -->
        <div class="detail-data">
            <div class="detail-monitor-data" v-for="item in workerData" :key="item">
                <img src="../assets/images/左-小三角.png">
                <span class="monitor-data-title">{{ item.name }}</span>
                <span class="data-content">{{ item.content }}</span>
            </div>
            <div class="detail-monitor-data" v-for="item1 in checkData" :key="item1">
                <img src="../assets/images/左-小三角.png">
                <span class="monitor-data-title">{{ item1.name }}</span>
                <span class="data-content">{{ item1.content }}</span>
            </div>
        </div>
    </div>
</template>

<script>
import find from '../assets/images/指标1.png'
import walk from '../assets/images/指标2.png'
import monitor from '../assets/images/指标3.png'
import man from '../assets/images/指标4.png'
import triangle from '../assets/images/小三角.png'

export default {
    data() {
        return {
            TotalData: [
                {
                    src: find,
                    name: '指标1',
                    num: '111',
                    unit: '起'
                },
                {
                    src: walk,
                    name: '指标2',
                    num: '222',
                    unit: '起'
                },
                {
                    src: monitor,
                    name: '指标3',
                    num: '333',
                    unit: '起'
                },
                {
                    src: man,
                    name: '指标4',
                    num: '444',
                    unit: '起'
                },
            ],
            findData: [
                {
                    name: '类型1：',
                    content: '值111',
                    img: triangle
                },
                {
                    name: '类型1：',
                    content: '值111',
                },
                {
                    name: '类型1：',
                    content: '值111',
                },
                {
                    name: '类型1：',
                    content: '值111',
                },
                {
                    name: '类型1：',
                    content: '值111',
                    img: triangle
                },
                {
                    name: '类型1：',
                    content: '值111',
                },
                {
                    name: '类型1：',
                    content: '值111',
                },
                {
                    name: '类型1：',
                    content: '值111',
                },
            ],
            uvaData: [
                {
                    name: '类型2：',
                    content: '值222',
                },
                {
                    name: '类型2：',
                    content: '值222',
                },
                {
                    name: '类型2：',
                    content: '值222',
                },
                {
                    name: '类型2：',
                    content: '值222',
                },
                {
                    name: '类型2：',
                    content: '值222',
                },
            ],
            monitorData: [
                {
                    name: '类型3：',
                    content: '值333',
                },
                {
                    name: '类型3：',
                    content: '值333',
                },
                {
                    name: '类型3：',
                    content: '值333',
                },
                {
                    name: '类型3：',
                    content: '值333',
                },
                {
                    name: '类型3：',
                    content: '值333',
                },
                {
                    name: '类型3：',
                    content: '值333',
                },
            ],
            workerData: [
                {
                    name: '类型4：',
                    content: '值444',
                },
                {
                    name: '类型4：',
                    content: '值444',
                },
            ],
            checkData: [
                {
                    name: '类型5：',
                    content: '值555',
                },
                {
                    name: '类型5：',
                    content: '值555',
                },
            ]
        }
    }
}
</script>

<style scoped lang='less'>
@keyframes popUp {
    0% {
        transform: scale(0.9);
    }

    50% {
        transform: scale(1.1);
    }

    100% {
        transform: scale(1);
    }
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }

    to {
        opacity: 1;
    }
}

@keyframes typing {
    from {
        opacity: 0;
        width: 0;
    }

    to {
        opacity: 1;
        width: 100%;
    }
}

@keyframes breath {

    0%,
    100% {
        opacity: 0.6;
    }

    50% {
        opacity: 1;
    }
}

@keyframes breathing {

    0%,
    100% {
        opacity: 0.6;
        transform: scale(1)
    }

    50% {
        opacity: 1;
        transform: scale(1.1)
    }
}

@keyframes sideInLeft {
    from {
        opacity: 0;
        transform: translateX(-100%);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

@keyframes spinner {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

.monitor-total {
    display: flex;
    margin-left: 23px;
    animation: sideInLeft 1.5s ease;

    .monitor-num {
        width: 146px;
        height: 43px;
        display: flex;
        align-items: flex-end;
        padding: 25px 0 23px 0;
        animation: fadeIn 1s ease;

        img {
            width: 43px;
            height: 43px;
            margin: 7px 9px 9px 5px;
            animation: popUp 1s ease, spinner 1s linear 1, ;

            &:hover {
                transform: scale(1.2);
                transition: transform 1s ease;
                filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.5));
            }
        }

        .total {
            .total-font {
                height: 14px;
                font-size: 15px;
                color: #fff;
                margin-bottom: 8px;
            }

            .num {
                display: flex;

                .total-num {
                    font-size: 20px;
                    color: #ffc144;
                    font-weight: bold;
                    margin-right: 11px;
                    font-style: italic;
                    font-synthesis: style;
                    animation: breathing 1s ease infinite;
                }

                .total-unit {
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

.monitor-data {
    .title-font {
        height: 19px;
        line-height: 16px;
        text-align: left;
        margin-left: 23px;
        font-size: 15px;
        background-image: url('../assets/images/资源监测.png');
        background-repeat: no-repeat;
        animation: typing 1s steps(10, end);

        span {
            margin-left: 20px;
            color: #fff;
        }
    }

    .subtitle {
        color: #FFFFFF;
        display: flex;
        margin: 10px 0 0 7px;
        position: relative;
        animation: fadeIn 1.5s ease;

        .font {
            position: absolute;
            top: 8px;
            left: 84px;
            align-items: flex-end;

            .subtitle-font {
                font-size: 16px;
                font-weight: bold;
                font-style: italic;
                font-synthesis: style;
                background: linear-gradient(180deg,
                        #FFFBF3 16%,
                        #C1F9FD 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .subtitle-num {
                font-size: 24px;
                font-weight: bold;
                margin: 0 7px;
                font-style: italic;
                font-synthesis: style;
                animation: breath 1s ease infinite;
            }

            .subtitle-unit {
                font-size: 14px;
            }
        }

        .check-font-img {
            margin-left: 42px;
        }

        .check-font {
            top: 8px;
            left: 366px;
            position: absolute;
            align-items: flex-end;

            .subtitle-font {
                font-size: 16px;
                font-weight: bold;
                font-style: italic;
                font-synthesis: style;
                background: linear-gradient(180deg,
                        #FFFBF3 16%,
                        #C1F9FD 100%);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }

            .subtitle-num {
                font-size: 24px;
                font-weight: bold;
                margin: 0 7px;
                font-style: italic;
                font-synthesis: style;
                animation: breath 1s ease infinite;
            }

            .subtitle-unit {
                font-size: 14px;
            }
        }
    }

    .find-detail-data {
        display: grid;
        font-size: 15px;
        flex-wrap: wrap;
        margin-left: 23px;
        margin-right: 33px;
        margin-bottom: 10px;
        justify-content: space-between;
        grid-template-columns: 176px 1fr 1.2fr 1fr;

        .detail-monitor-data {
            margin-bottom: 17px;
            align-items: baseline;
            animation: sideInLeft 1.5s ease;

            .data-content {
                color: #FFE3AB;
            }

            &:hover {
                transform: scale(1.1);
                transition: transform 0.5s ease, text-shadow 0.5s ease;
                text-shadow: 0 0 5px #dcfef150, 0 0 10px #dcfef150, 0 0 15px #dcfef150, 0 0 20px #dcfef150;
            }
        }
    }

    .monitor-detail-data {
        display: grid;
        font-size: 15px;
        flex-wrap: wrap;
        margin-left: 23px;
        margin-right: 33px;
        margin-bottom: 10px;
        justify-content: space-between;
        grid-template-columns: 190px 1.4fr 1fr;

        .detail-monitor-data {
            margin-bottom: 17px;
            align-items: baseline;
            animation: sideInLeft 1.5s ease;

            .data-content {
                color: #FFE3AB;
            }

            &:hover {
                transform: scale(1.1);
                transition: transform 1s ease, text-shadow 1s ease;
                text-shadow: 0 0 5px #dcfef150, 0 0 10px #dcfef150, 0 0 15px #dcfef150, 0 0 20px #dcfef150;
            }
        }
    }

    .detail-data {
        display: flex;
        font-size: 15px;
        flex-wrap: wrap;
        margin-left: 23px;
        margin-right: 33px;
        margin-bottom: 10px;
        justify-content: space-between;

        .detail-monitor-data {
            margin-bottom: 17px;
            align-items: baseline;
            animation: sideInLeft 1.5s ease;

            .data-content {
                color: #FFE3AB;
            }

            &:hover {
                transform: scale(1.1);
                transition: transform 1s ease, text-shadow 1s ease;
                text-shadow: 0 0 5px #dcfef150, 0 0 10px #dcfef150, 0 0 15px #dcfef150, 0 0 20px #dcfef150;
            }
        }
    }
}

.monitor-data-title {
    margin-left: 7px;
}
</style>