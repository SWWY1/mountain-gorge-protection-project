<template>
    <!-- 顶部事件 -->
    <div class="container-events">
        <div class="events" v-for="item in eventsData" :key="item">
            <div class="events-num">{{ item.num }}</div>
            <div class="events-unit">{{ item.unit }}</div>
            <div class="events-title">{{ item.title }}</div>
        </div>
    </div>
</template>

<script>
export default {
    data() {
        return {
            eventsData: [
                {
                    num: 101,
                    unit: '件',
                    title: '问题1',
                },
                {
                    num: 202,
                    unit: '件',
                    title: '问题2',
                },
                {
                    num: 303,
                    unit: '件',
                    title: '问题3',
                },
                {
                    num: 404,
                    unit: '件',
                    title: '问题4',
                },
                {
                    num: 505,
                    unit: '件',
                    title: '问题5',
                },
                {
                    num: 606,
                    unit: '件',
                    title: '其他问题',
                },
            ]
        }
    }
}
</script>

<style lang='less'>
@keyframes bounce {
    0% {
        opacity: 0.2;
        transform: translateY(0) scale(1);
        background-image: url('../assets/images/175问题2.png');
    }

    50% {
        opacity: 0.5;
        transform: translateY(-50px) scale(1.1);
        background-image: url('../assets/images/886问题1.png');
    }

    100% {
        opacity: 1;
        transform: translateY(0) scale(1);
        background-image: url('../assets/images/175问题2.png');
    }
}

.container-events {
    width: 1356px;
    display: flex;
    justify-content: center;
    pointer-events: auto;

    .events {
        display: flex;
        width: 161px;
        height: 66px;
        transform: translate(0, 0) scale(1);
        align-items: center;
        justify-content: center;
        transition: background-image, transform 0.2s ease-in;
        background-image: url('../assets/images/175问题2.png');
        background-repeat: no-repeat;
        color: #fff;
        margin: 30px 9px;
        vertical-align: bottom;
        animation: bounce 1s ease;

        .events-num {
            color: #ffc144;
            font-size: 24px;
            font-weight: bold;
        }

        .events-unit {
            color: #ffc144;
            font-size: 15px;
            font-weight: 100;
            margin-left: 4px;
            margin-right: 10px;
        }

        .events-title {
            font-size: 15px;
            font-weight: 500;
        }
    }

    .events:hover {
        color: #FFB0B0;
        transform: translate(0, -10px) scale(1.1);
        background-image: url('../assets/images/886问题1.png');
        background-repeat: no-repeat;

        .events-num {
            font-size: 24px;
            font-weight: bold;
            color: #FFB0B0;
        }

        .events-unit {
            font-size: 15px;
            font-weight: 100;
            color: #FFB0B0;
        }

        .events-title {
            font-size: 15px;
            font-weight: 500;
        }
    }
}
</style>