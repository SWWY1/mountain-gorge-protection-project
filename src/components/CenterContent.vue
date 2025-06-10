<template>
    <div class="container">
        <div class="cesium" id="cesiumContainer" style="width: 100%;height: 96%;"></div>
    </div>
</template>

<script setup>
    import {onMounted} from "vue";
    import * as Cesium from "cesium";
    import * as regionData from "../../public/xian.json"
    let viewer;

    Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJiYzBhMGU5Mi1lZTcwLTQ3OGUtODcxNy04NTc3NDg3MDE4YTAiLCJpZCI6MzA5Mzc2LCJpYXQiOjE3NDkwOTA3NjN9.IEDTl1ImynzJ5UGL5LXPLixSrZqZs4E9VtbJBBRdkwA';
    const cesiumConfig = {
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
        creditContainer: document.createElement('div')
    }
    const initMap = () => {
        viewer = new Cesium.Viewer('cesiumContainer',cesiumConfig)

        
        // 添加第1个标签
        viewer.entities.add({
            name: '新城区',
            position: Cesium.Cartesian3.fromDegrees(108.959903, 34.26927, 0),
            label: {
                text: '新城区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })

        // 添加第2个标签
        viewer.entities.add({
            name: '碑林区',
            position: Cesium.Cartesian3.fromDegrees(108.946994, 34.251061, 0),
            label: {
                text: '碑林区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })
        
        // 添加第3个标签
        viewer.entities.add({
            name: '莲湖区',
            position: Cesium.Cartesian3.fromDegrees(108.933194, 34.2656, 0),
            label: {
                text: '莲湖区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })

        // 添加第4个标签
        viewer.entities.add({
            name: '灞桥区',
            position: Cesium.Cartesian3.fromDegrees(109.067261, 34.267453, 0),
            label: {
                text: '灞桥区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })
        
        // 添加第5个标签
        viewer.entities.add({
            name: '未央区',
            position: Cesium.Cartesian3.fromDegrees(108.946022, 34.30823, 0),
            label: {
                text: '未央区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })

        // 添加第6个标签
        viewer.entities.add({
            name: '雁塔区',
            position: Cesium.Cartesian3.fromDegrees(108.926593, 34.213389, 0),
            label: {
                text: '雁塔区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })
        
        // 添加第7个标签
        viewer.entities.add({
            name: '阎良区',
            position: Cesium.Cartesian3.fromDegrees(109.22802, 34.662141, 0),
            label: {
                text: '阎良区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })

        // 添加第8个标签
        viewer.entities.add({
            name: '临潼区',
            position: Cesium.Cartesian3.fromDegrees(109.213986, 34.372065, 0),
            label: {
                text: '临潼区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })
        
        // 添加第9个标签
        viewer.entities.add({
            name: '长安区',
            position: Cesium.Cartesian3.fromDegrees(108.941579, 34.157097, 0),
            label: {
                text: '长安区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })
        
        // 添加第10个标签
        viewer.entities.add({
            name: '高陵区',
            position: Cesium.Cartesian3.fromDegrees(109.088896, 34.535065, 0),
            label: {
                text: '高陵区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })

        // 添加第11个标签
        viewer.entities.add({
            name: '鄠邑区',
            position: Cesium.Cartesian3.fromDegrees(108.607385, 34.108668, 0),
            label: {
                text: '鄠邑区',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })
        
        // 添加第12个标签
        viewer.entities.add({
            name: '蓝田县',
            position: Cesium.Cartesian3.fromDegrees(109.317634, 34.156189, 0),
            label: {
                text: '蓝田县',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })

        // 添加第13个标签
        viewer.entities.add({
            name: '周至县',
            position: Cesium.Cartesian3.fromDegrees(108.216465, 34.161532, 0),
            label: {
                text: '周至县',
                font: '8pt sans-serif',
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                outlineWidth: 2,
                verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
                pixelOffset: new Cesium.Cartesian2(0, -10)
            }
        })
        
        
        /*let labels = viewer.entities.add(new Cesium.LabelCollection());
        labels.add({
            position : new Cesium.Cartesian3(108.995801, 34.294005, 3.0),
            text : 'A label'
        });
        labels.add({
            position : new Cesium.Cartesian3(4.0, 5.0, 6.0),
            text : 'Another label'
        });*/

        /*const label = viewer.entities.add({
            position: Cesium.Cartesian3.fromDegrees(108.953361, 34.292663), // 经纬度坐标
            label: {
            text: 'Hello 新城区', // 标签文本
            font: '14px monospace', // 字体样式
            style: Cesium.LabelStyle.FILL_AND_OUTLINE, // 标签样式
            outlineColor: Cesium.Color.BLACK, // 轮廓颜色
            outlineWidth: 2, // 轮廓宽度
            showBackground: true, // 是否显示背景
            backgroundColor: new Cesium.Color(0.165, 0.165, 0.165, 0.8), // 背景颜色和透明度
            },
        })*/

        // 加载GeoJSON数据源
        Cesium.GeoJsonDataSource.load('../../public/xian.json', {
            stroke: Cesium.Color.SKYBLUE.withAlpha(0.7),
            strokeWidth: 3000,
            fill: Cesium.Color.SKYBLUE.withAlpha(0),
             // 添加发光边缘效果
            outline: true,
            outlineColor: Cesium.Color.SKYBLUE,
            material: new Cesium.PolylineGlowMaterialProperty({
                glowPower: 0.2,
                color: Cesium.Color.SKYBLUE
            }),
            // 增加外轮廓线宽以增强发光效果
            outlineWidth: 5
            })
        .then(dataSource => {
            // 添加数据源到Viewer
            viewer.dataSources.add(dataSource);

            // 获取所有实体
            const entities = dataSource.entities.values;
            // 创建遮罩多边形（全球范围减去高亮区域）
            createInverseMask(entities);
            function createInverseMask(entities) {
                // 创建全球范围的矩形
                const worldRectangle = Cesium.Rectangle.fromDegrees(-180, -90, 180, 90);
                
                // 创建遮罩实体
                viewer.entities.add({
                    name: 'global_mask',
                    rectangle: {
                        coordinates: worldRectangle,
                        material: new Cesium.ColorMaterialProperty(
                            Cesium.Color.BLACK.withAlpha(0.7)
                        ),
                        stRotation: 0,
                        classificationType: Cesium.ClassificationType.TERRAIN
                    }
                });

                // 在每个高亮区域创建"洞"
                entities.forEach(entity => {
                    if (entity.polygon) {
                        const positions = entity.polygon.hierarchy.getValue().positions;
                        viewer.entities.add({
                            polygon: {
                            hierarchy: positions,
                            material: Cesium.Color.TRANSPARENT,
                            perPositionHeight: true,
                            classificationType: Cesium.ClassificationType.TERRAIN
                            }
                        });
                    }
                });
            }
            
            // 第一步：使用zoomTo()自动聚焦到GeoJSON区域
            return viewer.zoomTo(dataSource);
        })
        .then(() => {
            // 第二步：获取当前相机位置和方向
            const currentPosition = viewer.camera.position.clone();
            const currentOrientation = viewer.camera.orientation.clone();
            
            // 第三步：使用setView()微调视角（例如，增加高度并调整俯仰角）
            const newPosition = Cesium.Cartesian3.fromRadians(
                viewer.camera.positionCartographic.longitude,
                viewer.camera.positionCartographic.latitude,
                viewer.camera.positionCartographic.height * 1.2  // 增加20%高度
            );
            
            const newOrientation = new Cesium.HeadingPitchRoll(
                currentOrientation.heading,
                currentOrientation.pitch * 1.1,  // 微调俯仰角
                currentOrientation.roll
            );
            
            // 使用setView()应用新视角（添加2秒动画）
            viewer.camera.setView({
                destination: newPosition,
                orientation: newOrientation,
                duration: 2.0,  // 动画持续时间（秒）
                easingFunction: Cesium.EasingFunction.CUBIC_IN_OUT  // 缓动函数
            });
        })
        .catch(error => {
            console.error('加载GeoJSON失败:', error);
        });
    }
    onMounted(() => {
        initMap();
    })
</script>

<style lang="less" scoped>
.container{
    width: 1356px;
    height: 566px;
}
</style>