<template>
    <!-- 底部资源 -->
    <div class="resource" v-for="item in resourceData" :key="item.name">
        <div class="resource-font"><span>{{ item }}</span></div>
        <div class="resource-img"></div>
    </div>
</template>

<script>
export default{
    data(){
        return{
            resourceData:['地理时空','专项整治','清除',]
        }
    }
}
</script>

<style scoped lang='scss'>
.resource{
    padding-right: 86px;
    .resource-font{
        width: 86px;
        height: 52px;
        margin: auto;
        background-image: url('../assets/images/地理时空.png');
        background-repeat: no-repeat;
        span{
            background: linear-gradient(
            180deg,
            #FFFBF3 16%,
            #36D59A 100%
            );
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-size: 18px;
            color: #36D59A;
            font-weight: 500;
            filter: drop-shadow(0.717px 1.867px 2.5px rgba(1,22,15,0.35));
        }
    }
}
</style>