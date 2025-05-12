<template>
    <!-- 底部资源 -->
    <div class="resource" v-for="item in resourceData" :key="item.name">
        <div class="resource-font"><span>{{ item }}</span></div>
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
@keyframes bounce {
    0%{opacity: 0.2; transform: translateY(0) scale(1); text-shadow: none;}
    50% {opacity: 0.5; transform: translateY(-50px) scale(1.1); text-shadow: 0 0 5px #dcfef150,0 0 10px #dcfef150,0 0 15px #dcfef150,0 0 20px #dcfef150;}
    100%{opacity: 1; transform: translateY(0) scale(1); text-shadow: none;}
}
.resource{
    width: 86px;
    height: 76px;
    display: flex;
    margin: -20px 43px 0;
    justify-content: center;
    transform: scale(1);
    transition: transform 0.2s ease-in;
    background-image: url('../assets/images/地理时空.png');
    background-repeat: no-repeat;
    animation: bounce 1s ease 1;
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
.resource:hover{
    transform: scale(1.1);
    span{
        background: linear-gradient(
        180deg,
        #FFFBF3 16%,
        #36D59A 100%
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        text-shadow: 0 0 5px #dcfef150,0 0 10px #dcfef150,0 0 15px #dcfef150,0 0 20px #dcfef150;
        font-size: 18px;
        color: #36D59A;
        font-weight: 500;
        filter: drop-shadow(0.717px 1.867px 2.5px rgba(1,22,15,0.35));
    }
}

</style>