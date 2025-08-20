<template>
    <table class="change-head">
        <thead>
            <tr>
                <th>序号</th>
                <th>问题2类型</th>
                <th>同比</th>
                <th>环比</th>
            </tr>
        </thead>
    </table>
    <table style="border-collapse: collapse;">
        <tr class="change-body" v-for="item in changeData" :key="item.id">
            <td>{{ item.id }}</td>
            <td>{{ item.type }}</td>
            <td><img :src="item.src" alt="">{{ item.same }}</td>
            <td><img :src="item.src" alt="">{{ item.ring }}</td>
        </tr>
    </table>
</template>

<script>
import bgImg1 from '../assets/images/绿下.png'
import bgImg2 from '../assets/images/红上.png'
import sameImg from '../assets/images/同环比1.png'
import ringImg from '../assets/images/同环比2.png'
export default {
    data() {
        return {
            changeData: [
                {
                    id: '01',
                    type: '问题5',
                    same: '0.25',
                    ring: '0.13',
                    src: bgImg1,
                    pic: sameImg
                },
                {
                    id: '02',
                    type: '问题4',
                    same: '1.26',
                    ring: '0.26',
                    src: bgImg2,
                    pic: ringImg
                },
                {
                    id: '03',
                    type: '问题2',
                    same: '0.25',
                    ring: '0.13',
                    src: bgImg1,
                    pic: sameImg
                },
                {
                    id: '04',
                    type: '问题3',
                    same: '1.26',
                    ring: '0.26',
                    src: bgImg2,
                    pic: ringImg
                },
                {
                    id: '05',
                    type: '问题1',
                    same: '0.25',
                    ring: '0.13',
                    src: bgImg1,
                    pic: sameImg
                },
            ],
        }
    }
}
</script>

<style scoped lang='less'>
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

.container {
    .change-head {
        width: 258px;
        height: 37px;
        margin-bottom: 3px;
        font-size: 13px;
        vertical-align: middle;
        background-image: url('../assets/images/同环比.png');

        th:first-child {
            width: 58px;
        }

        th:nth-child(2) {
            width: 70px;
        }

        th:nth-child(3) {
            width: 70px;
        }

        th:nth-child(4) {
            width: 70px;
        }
    }

    .change-body {
        width: 258px;
        height: 37px;
        display: flex;
        text-align: center;
        align-items: center;
        margin-bottom: 3px;

        &:nth-child(odd) {
            td:nth-child(3) {
                color: #5CE680;
            }

            td:nth-child(4) {
                color: #5CE680;
            }

            background-image: url('../assets/images/同环比1.png');
        }

        &:nth-child(even) {
            td:nth-child(3) {
                color: #FF5858;
            }

            td:nth-child(4) {
                color: #FF5858;
            }

            background-image: url('../assets/images/同环比2.png');
        }

        img {
            margin-right: 4px;
        }

        td:first-child {
            width: 58px;
            font-size: 14px;
        }

        td:nth-child(2) {
            width: 70px;
            font-size: 14px;
        }

        td:nth-child(3) {
            width: 70px;
            font-size: 13px;
            animation: breathing 1s ease infinite;
        }

        td:nth-child(4) {
            width: 70px;
            font-size: 13px;
            animation: breathing 1s ease infinite;
        }
    }
}
</style>