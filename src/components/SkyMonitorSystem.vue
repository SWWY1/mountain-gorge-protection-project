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
                    <span class="subtitle-font">{{ item.subtitle }}</span> <span class="subtitle-num">{{ item.num }}</span><span class="subtitle-unit">{{ item.unit }}</span>
                </div>
            </div>
            <!-- 数据 -->
            <div class="monitor-data">
                <span class="monitor-data-title">{{ item.dataCon.name1 }}</span><span class="data-content">{{ item.dataCon.content1 }}</span>
                <span class="monitor-data-title">{{ item.dataCon.name2 }}</span><span class="data-content">{{ item.dataCon.content2 }}</span>
                <span class="monitor-data-title">{{ item.dataCon.name3 }}</span><span class="data-content">{{ item.dataCon.content3 }}</span>
                <span class="monitor-data-title">{{ item.dataCon.name4 }}</span><span class="data-content">{{ item.dataCon.content4 }}</span>
                <span class="monitor-data-title">{{ item.dataCon.name5 }}</span><span class="data-content">{{ item.dataCon.content5 }}</span>
                <span class="monitor-data-title">{{ item.dataCon.name6 }}</span><span class="data-content">{{ item.dataCon.content6 }}</span>
                <span class="monitor-data-title">{{ item.dataCon.name7 }}</span><span class="data-content">{{ item.dataCon.content7 }}</span>
                <span class="monitor-data-title">{{ item.dataCon.name8 }}</span><span class="data-content">{{ item.dataCon.content8 }}</span>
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
                    dataCon:{
                        name1:'监测类型:',
                        content1:'五乱、火情',
                        name2:'可用卫星:',
                        content2:'3颗',
                        name3:'影像类型:',
                        content3:'可见光',
                        name4:'监测周期:',
                        content4:'逐月',
                        name5:'监测类型:',
                        content5:'水质',
                        name6:'可用卫星:',
                        content6:'3颗',
                        name7:'影像类型:',
                        content7:'高谱光',
                        name8:'监测周期:',
                        content8:'逐月',}
                },
                {
                    title:'无人机监测',
                    src:bgimage,
                    subtitle:'无人机:',
                    pic:uav,
                    num:52,
                    unit:'架',
                    dataCon:{
                        name1:'飞行架次:',
                        content1:'70次',
                        name2:'飞行里程:',
                        content2:'220km',
                        name3:'飞行时长:',
                        content3:'5h',
                        name4:'巡查面积:',
                        content4:'500km²',
                        name5:'重点区域覆盖范围:',
                        content5:'120%',
                        name6:'',
                        content6:'',
                        name7:'',
                        content7:'',
                        name8:'',
                        content8:'',}
                },
                {
                    title:'地面传感器监测',
                    src:bgimage,
                    subtitle:'地面传感器:',
                    pic:floor,
                    num:1005,
                    unit:'处',
                    dataCon:{
                        name1:'省行业部门:',
                        content1:'120/125',
                        name2:'市行业部门:',
                        content2:'120/125',
                        name3:'区县:',
                        content3:'120/125',
                        name4:'一般保护区覆盖率:',
                        content4:'88%',
                        name5:'建设控制地带覆盖率:',
                        content5:'88%',
                        name6:'水源覆盖率:',
                        content6:'100%',
                        name7:'',
                        content7:'',
                        name8:'',
                        content8:'',}
                },
                {
                    title:'网格员巡查监测',
                    src:bgimage,
                    subtitle:'网格员:',
                    pic:worker,
                    num:88,
                    unit:'人',
                    dataCon:{
                        name1:'巡查网格',
                        content1:'70个',
                        name2:'巡查里程',
                        content2:'220km ',
                        name3:'',
                        content3:'',
                        name4:'',
                        content4:'',
                        name5:'',
                        content5:'',
                        name6:'',
                        content6:'',
                        name7:'',
                        content7:'',
                        name8:'',
                        content8:'',},
            },
            ],

        }
    }
}

</script>

<style scoped lang='scss'>
.monitor-total{
    display: flex;
    .monitor-num{
        width: 146px;
        display: flex;
        flex-wrap: wrap;
        img{
            margin: 7px 9px 9px 5px;
        }
        .total{
            padding-top: 25px;
        .total-font{
            height: 14px;
            font-size: 14px;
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
            margin: 18px 0 18px 22px;
            // margin-left: 22px;
            // margin-bottom: 18px;
            font-size: 15px;
            background-image: url('../assets/images/资源监测.png');
            background-repeat: no-repeat;
            span{
                margin-left: 20px;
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
    }
    
    .subtitle{
        color: #FFFFFF;
        display: flex;
        margin-left: 20px;
        position: relative;
        .font{
            position: absolute;
            top: 8px;
            left: 84px;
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

    .monitor-data{
        text-align: left;
        margin-left: 20px;
        // margin-bottom: 18px;
        .data-content{
            color: #F0D8A3;
            margin-right: 10px;
        }
    }
}
</style>