<template>
    <div class="container">
        <!-- 左侧导航栏 -->
        <div class="left-nav">
            <!-- 时间日期 -->
            <div class="time">
                {{ currentTime }}
            </div>    
            <div class="date">
                <span>
                    {{ dateFormat?.split(' ')[0]  }}
                    {{ dateFormat?.split(' ')[2]  }}
                </span> 
            </div>
            <!-- 导航按钮 -->
            <router-link v-for="menu in MENULISTLEFT" :to="menu.path" :key="menu.name">
                <div class="overview">
                    <span>{{ menu.name }}</span>
                </div>
            </router-link>
        </div>
        <!-- 主题 -->
        <div class="center-nav">
            <span>山地生态保护项目</span>
        </div>
        <!-- 右侧导航栏 -->
        <div class="right-nav">
            <!-- 导航按钮 -->
            <router-link v-for="menu in MENULISTRIGHT" :to="menu.path" :key="menu.name">
                <div class="fire-alarm">
                    <span>{{ menu.name }}</span>
                </div>
            </router-link>
            <!-- 空气质量 -->
            <div class="weather">
                <img src="../assets/images/天气.png" alt="">
                <span class="temp">16~20℃</span>
                <span class="air">空气质量：<span class="type">优</span></span>
            </div>
        </div>
    </div>
</template>

<script setup lang='ts'>
import {ref,reactive,computed, onMounted,onBeforeUnmount} from 'vue';
import { MENULISTLEFT,MENULISTRIGHT } from '../const/common.js';
import {useRoute} from "vue-router";

const route = useRoute();


const state = reactive({
    date: new Date(),
    weather: {
        quality: '',
        temp: 0,
        icon: '',
    },
});

const dateFormat = computed(() => {
    var y = state.date.getFullYear();
    var m = state.date.getMonth() + 1;
    m = m < 10 ? '0' + m : m;
    var d = state.date.getDate();
    d = d < 10 ? '0' + d : d;
    var h = state.date.getHours();
    h = h < 10 ? '0' + h : h;
    var minute = state.date.getMinutes();
    minute = minute < 10 ? '0' + minute : minute;
    var second = state.date.getSeconds();
    second = second < 10 ? '0' + second : second;
    let week = state.date.getDay();
    return (
        y +
        '-' +
        m +
        '-' +
        d +
        ' ' +
        h +
        ':' +
        minute +
        ':' +
        second +
        ' ' +
        '星期' +
        ['日', '一', '二', '三', '四', '五', '六'][week]
    );
});

const currentTime = ref(new Date().toLocaleTimeString());
let timer;

const updateTime = () => {
    currentTime.value = new Date().toLocaleTimeString();
};

onMounted(() => {
    timer = setInterval(updateTime, 1000);
});

onBeforeUnmount(() => {
    clearInterval(timer);
});
</script>

<style scoped lang='less'>
@keyframes sideInTop {
    0%{
        opacity: 0;
        transform: translateY(-30px) scale(1);
    }
    50%{
        opacity: 0.5;
        transform: translateY(-15px) scale(1.1);
    }
    100%{
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}
.container{
    animation: sideInTop 1s ease;
    .left-nav{
        display: flex;  
        text-align: center;
        align-items: center;
        .time{
            width: 122px;
            height: 25px;
            font-size: 31px;
            line-height: 25px;
            margin-right: 12px;
            color: #E1E5E4;
            letter-spacing: 1px;
        }
        .date{
            width: 61px;
            height: 40px;
            font-size: 10px;
            text-align: left;
            line-height: 20px;
            color: #E1E5E4;
            letter-spacing: 0px;
            margin-right: 102px;
        }
        /*.overview{
            width: 177px;
            height: 42px;
            font-size: 22px;
            line-height: 42px;
            font-weight: bold;
            transition: background-image 0.3s ease-out;
            background-image: url('../assets/images/五乱专题-绿.png');
            filter: drop-shadow(0.717px 1.867px 2.5px rgba(25,17,0,0.35));
            span{
                background: linear-gradient(
                180deg,
                #FFFBF3 16%,
                #15CE89 100%
                );
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            &:hover{
                background-image: url('../assets/images/综合展示.png');
                span{
                    background: linear-gradient(
                    180deg,
                    #FFFBF3 16%,
                    #FFC44E 100%
                    );
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            }
        }*/
        a{
            width: 177px;
            height: 42px;
            font-size: 22px;
            font-weight: bold;
            line-height: 42px;
            margin-left: 21px;
            background: url('../assets/images/五乱专题-绿.png') no-repeat;
            filter: drop-shadow(0.717px 1.867px 2.5px rgba(25,17,0,0.35));
            transition: background 0.3s ease-out;
            span{
                background: linear-gradient(
                180deg,
                #FFFBF3 16%,
                #15CE89 100%
                );
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            &:hover,&.router-link-exact-active{
                background-image: url('../assets/images/综合展示.png');
                span{
                    background: linear-gradient(
                    180deg,
                    #FFFBF3 16%,
                    #FFC44E 100%
                );
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                }
            }
        }
    }
    .center-nav{
        width: 371px;
        height: 20px;
        font-size: 36px;
        line-height: 37px;
        margin-top: -10px;
        margin: -10px auto 0 auto;
        font-weight: bold;
        letter-spacing: 4px;
        font-family: Arial, Helvetica, sans-serif;
        filter: drop-shadow(0.927px 2.853px 0px rgba(9,65,44,0.57));
        span{           
            padding-left: 35px;
            background: linear-gradient(
            180deg,
            #FFFBF3 16%,
            #15CE89 100%
            );
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    }
    .right-nav{
        display: flex;  
        text-align: center;
        align-items: center;
        a{
            width: 177px;
            height: 42px;
            font-size: 22px;
            font-weight: bold;
            line-height: 42px;
            margin-right: 21px;
            text-align: center;
            background: url('../assets/images/五乱专题-绿.png') no-repeat;
            filter: drop-shadow(0.717px 1.867px 2.5px rgba(25,17,0,0.35));
            transition: background 0.3s ease-out;
            span{
                background: linear-gradient(
                180deg,
                #FFFBF3 16%,
                #15CE89 100%
                );
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            &:hover,&.router-link-exact-active{
                background-image: url('../assets/images/综合展示.png');
                span{
                    background: linear-gradient(
                    180deg,
                    #FFFBF3 16%,
                    #FFC44E 100%
                    );
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            }
        }
        /*.fire-alarm{
            width: 177px;
            height: 42px;
            font-size: 22px;
            line-height: 42px;
            font-weight: bold;
            filter: drop-shadow(0.717px 1.867px 2.5px rgba(25,17,0,0.35));
            background-image: url('../assets/images/五乱专题-绿.png');
            transition: background-image 0.3s ease-out;
            span{
                padding-left: 45px;
                background: linear-gradient(
                180deg,
                #FFFBF3 16%,
                #15CE89 100%
                );
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            &:hover{
                background-image: url('../assets/images/综合展示.png');
                span{
                    background: linear-gradient(
                    180deg,
                    #FFFBF3 16%,
                    #FFC44E 100%
                    );
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
            }
        }*/
        .weather{
            color: #E1E5E4;
            width: 92px;
            height: 35px;
            margin-left: 216px;
            font-size: 14px;
            img{
                width: 22px;
                height: 16px;
                margin-right: 13px;
            }
            .temp{
                color: #1BD78A;
                width: 55px;
                height: 13px;
                font-size: 13px;
            }
            .air{
                color: #E1E5E4;
                display: block;
            }
            .type{
                color: #1BD78A;
            }
        }
    }
}
</style>