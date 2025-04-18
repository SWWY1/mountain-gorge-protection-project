<template>
    <table class="change-head">
        <th>
            <td>序号</td>
            <td>五乱类型</td>
            <td>同比</td>
            <td>环比</td>
        </th>
    </table>
    <table class="change-body" v-for="item in changeData" :key="item.id">
        <tr>
            <td>{{item.id}}</td>
            <td>{{item.type}}</td>
            <td><img :src="item.src" alt="">{{item.same}}</td>
            <td><img :src="item.src" alt="">{{item.ring}}</td>
        </tr>
    </table>
</template>

<script>
import bgImg2 from '../assets/images/红上.png'
import bgImg1 from '../assets/images/绿下.png'
import sameImg from '../assets/images/同环比1.png'
import ringImg from '../assets/images/同环比2.png'
export default{
    data(){
        return{
            changeData:[
                {
                    id:'01',
                    type:'乱砍乱伐',
                    same:'0.25',
                    ring:'0.13',
                    src:bgImg1,
                    pic:sameImg
                },
                {
                    id:'02',
                    type:'乱捕乱猎',
                    same:'1.26',
                    ring:'0.26',
                    src:bgImg2,
                    pic:ringImg
                },
                {
                    id:'03',
                    type:'乱搭乱建',
                    same:'0.25',
                    ring:'0.13',
                    src:bgImg1,
                    pic:sameImg
                },
                {
                    id:'04',
                    type:'乱排乱放',
                    same:'1.26',
                    ring:'0.26',
                    src:bgImg2,
                    pic:ringImg
                },
                {
                    id:'05',
                    type:'乱采乱挖',
                    same:'0.25',
                    ring:'0.13',
                    src:bgImg1,
                    pic:sameImg
                },
            ],
        }
    }
}

</script>

<style scoped lang='less'>
.container{
    
    .change-head{
        width: 258px;
        height: 37px;
        margin-bottom: 2px;
        font-size: 13px;
        text-align: center;
        vertical-align: middle;
        background-image: url('../assets/images/同环比.png');
        th{
            // width: 258px;
            // height: 37px;
        }
        td:first-child{
            width: 52px;
        }
        td:nth-child(2){
            width: 72px;
        }
        td:nth-child(3){
            width: 72px;
        }
        td:nth-child(3){
            width: 72px;
        }
    }
    .change-body{
        width: 258px;
        height: 37px;
        font-size: 14px;
        margin-bottom: 2px;
        text-align: center;
        vertical-align: middle;
        border-collapse:collapse;
        background-image: url('../assets/images/同环比1.png');
        img{
            margin-right: 4px;
        }
        td:first-child{
            width: 58px;
        }
        td:nth-child(2){
            width: 70px;
        }
        td:nth-child(3){
            width: 70px;
        }
        td:nth-child(3){
            width: 70px;
        }
        tr:nth-child(odd){
            background-image: url('../assets//images/同环比1.png');
            td:nth-child(3){
                color: #5CE680;
            }
            td:nth-child(4){
                color: #5CE680;
            }
        }
        tr:nth-child(even){
            background-image: url('../assets//images/同环比2.png');
            td:nth-child(3){
                color: #FF5858;
            }
            td:nth-child(4){
                color: #FF5858;
            }
        }
    }
}

</style>