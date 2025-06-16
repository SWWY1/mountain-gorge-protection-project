<template>
    <div class="container">
        <img src="../assets/images/网格.png" alt="">
        <div class="mask"></div>
        <div class="cesium" id="cesiumContainer" style="width: 100%;height: 100%;"></div>
    </div>
</template>

<script setup>
import {onMounted} from "vue";
import * as Cesium from "cesium";
import * as turf from '@turf/turf'

Cesium.Ion.defaultAccessToken = import.meta.env.VITE_CESIUM_ACCESS_TOKEN;
    
async function loadGeoJSON(url) {
    const response = await fetch(url);
    return await response.json();
}

async function initCesium() {
    const geojson = await loadGeoJSON('/xian.json');
    const locations = geojson.features

    // 使用turf计算范围
    const extent = turf.bbox(geojson); 

    // 设置相机默认视图范围,必须在创建Viewer前设置默认视图范围
    Cesium.Camera.DEFAULT_VIEW_RECTANGLE = Cesium.Rectangle.fromDegrees(
        extent[0], extent[1], extent[2], extent[3]
    );

    // 调整视角高度
    Cesium.Camera.DEFAULT_VIEW_FACTOR = 0.03
    
    // 创建Viewer实例
    const viewer = new Cesium.Viewer('cesiumContainer', {
        // 主页按钮
        homeButton: false,
        // 场景模式选择器
        sceneModePicker: false,
        // 全屏按钮
        fullscreenButton: false,
        // 是否显示点击要素之后显示的信息
        infoBox: false,
        // 要素选中框
        // selectionIndicator: false,
        // 影像切换
        baseLayerPicker: false,
        // 启用了阴影效果
        // shadows: true,
        // 启用动画
        // shouldAnimate: true,
        // 是否显示动画控件
        animation: false,
        // 是否显示时间线控件
        timeline: false,
        // 是否显示地名查找控件
        geocoder: false,
        // 是否显示帮助信息控件
        navigationHelpButton: false,
        contextOptions: {
            contextType: 2, // Webgl2:2 ; WebGPU:3
        },
        // 版权信息
        creditContainer: document.createElement('div'),
        baseLayerPicker: false,
        sceneBackgroundColor: Cesium.Color.BLACK // 设置黑色背景
    });

    // 加载GeoJSON数据
    const dataSource = await Cesium.GeoJsonDataSource.load(geojson);
    viewer.dataSources.add(dataSource);
    

    // 获取所有实体
    const entities = dataSource.entities.values;
    // // 创建遮罩多边形（全球范围减去高亮区域）
    
    // createInverseMask(entities);
    // function createInverseMask(entities) {
    //     // 创建全球范围的矩形
    //     const worldRectangle = Cesium.Rectangle.fromDegrees(-180, -90, 180, 90);
        
    //     // 创建遮罩实体
    //     viewer.entities.add({
    //         name: 'global_mask',
    //         rectangle: {
    //             coordinates: worldRectangle,
    //             material: new Cesium.ColorMaterialProperty(
    //                 Cesium.Color.BLACK.withAlpha(0.4)
    //             ),
    //             stRotation: 0,
    //             classificationType: Cesium.ClassificationType.TERRAIN
    //         }
    //     });

    //     // 在每个高亮区域创建"洞"
    //     entities.forEach(entity => {
    //         if (entity.polygon) {
    //             const positions = entity.polygon.hierarchy.getValue().positions;
    //             viewer.entities.add({
    //                 polygon: {
    //                     hierarchy: positions,
    //                     material: Cesium.Color.TRANSPARENT,
    //                     perPositionHeight: true,
    //                     classificationType: Cesium.ClassificationType.TERRAIN
    //                 }
    //             });
    //         }
    //     });
    // }

    // 为每个区域添加标签
    for (let i = 0; i < locations.length; i++) {
        const loc = locations[i];
        viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(loc.properties.centroid[0],loc.properties.centroid[1]),
            label: {
                text: loc.properties.name,
                font: '10pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10),
                fillColor : Cesium.Color.WHITESMOKE
            }
        });
    }

}

onMounted(() => {
    initCesium();
})
</script>

<style lang="less" scoped>
.container{
    width: 100%;
    height: 100%;
    .mask{
        position: absolute;
        pointer-events: none;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        z-index: 1;
        background-image: radial-gradient(farthest-corner at 50% 45%,rgba(139,138,138,.12) 50%,#13362D 75%,#0e2a23 85%,#0E2A21 95%);
    }
    img{
        position: absolute;
        z-index: 2;
        pointer-events: none;
    }
}
</style>