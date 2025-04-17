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
            <td>{{item.same}}</td>
            <td>{{item.ring}}</td>
        </tr>
    </table>
</template>

<script>
export default{
    data(){
        return{
            changeData:[
                {
                    id:'01',
                    type:'乱砍乱伐',
                    same:'0.25',
                    ring:'0.13',
                },
                {
                    id:'02',
                    type:'乱捕乱猎',
                    same:'1.26',
                    ring:'0.26',
                },
                {
                    id:'03',
                    type:'乱搭乱建',
                    same:'0.25',
                    ring:'0.13',
                },
                {
                    id:'04',
                    type:'乱排乱放',
                    same:'1.26',
                    ring:'0.26',
                },
                {
                    id:'05',
                    type:'乱采乱挖',
                    same:'0.25',
                    ring:'0.13',
                },
            ]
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
        text-align: center;
        vertical-align: middle;
        background-image: url('../assets/images/');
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
    }
    .change-body{
        width: 258px;
        height: 37px;
        margin-bottom: 2px;
        text-align: center;
        vertical-align: middle;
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
    }
}

</style>