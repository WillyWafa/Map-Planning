ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32750").setExtent([216447.011288, 9021030.047960, 358326.005756, 9108618.547413]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_BaliPlanningRecommendationArea_1 = new ol.format.GeoJSON();
var features_BaliPlanningRecommendationArea_1 = format_BaliPlanningRecommendationArea_1.readFeatures(json_BaliPlanningRecommendationArea_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32750'});
var jsonSource_BaliPlanningRecommendationArea_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BaliPlanningRecommendationArea_1.addFeatures(features_BaliPlanningRecommendationArea_1);
var lyr_BaliPlanningRecommendationArea_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BaliPlanningRecommendationArea_1, 
                style: style_BaliPlanningRecommendationArea_1,
                popuplayertitle: 'Bali Planning Recommendation Area',
                interactive: true,
    title: 'Bali Planning Recommendation Area<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_0.png" /> Excellent<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_1.png" /> Very High Recommendation<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_2.png" /> High Recommendation<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_3.png" /> Moderate Recommendation<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_4.png" /> Low Recommendation<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_5.png" /> Very Low Recommendation<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_6.png" /> Poor Area<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_7.png" /> Very Poor Area<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_8.png" /> Unacceptable Area<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_9.png" /> Unreachable Area<br />\
    <img src="styles/legend/BaliPlanningRecommendationArea_1_10.png" /> <br />' });
var format_KlasifikasiJalan_2 = new ol.format.GeoJSON();
var features_KlasifikasiJalan_2 = format_KlasifikasiJalan_2.readFeatures(json_KlasifikasiJalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32750'});
var jsonSource_KlasifikasiJalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_KlasifikasiJalan_2.addFeatures(features_KlasifikasiJalan_2);
var lyr_KlasifikasiJalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_KlasifikasiJalan_2, 
                style: style_KlasifikasiJalan_2,
                popuplayertitle: 'Klasifikasi Jalan',
                interactive: true,
    title: 'Klasifikasi Jalan<br />\
    <img src="styles/legend/KlasifikasiJalan_2_0.png" /> Local Roads<br />\
    <img src="styles/legend/KlasifikasiJalan_2_1.png" /> Primary<br />\
    <img src="styles/legend/KlasifikasiJalan_2_2.png" /> <br />' });

lyr_OpenStreetMap_0.setVisible(true);lyr_BaliPlanningRecommendationArea_1.setVisible(true);lyr_KlasifikasiJalan_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_BaliPlanningRecommendationArea_1,lyr_KlasifikasiJalan_2];
lyr_BaliPlanningRecommendationArea_1.set('fieldAliases', {'Kategori': 'Kategori', });
lyr_KlasifikasiJalan_2.set('fieldAliases', {'Hierarki': 'Hierarki', });
lyr_BaliPlanningRecommendationArea_1.set('fieldImages', {'Kategori': 'TextEdit', });
lyr_KlasifikasiJalan_2.set('fieldImages', {'Hierarki': 'TextEdit', });
lyr_BaliPlanningRecommendationArea_1.set('fieldLabels', {'Kategori': 'inline label - visible with data', });
lyr_KlasifikasiJalan_2.set('fieldLabels', {'Hierarki': 'no label', });
lyr_KlasifikasiJalan_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});