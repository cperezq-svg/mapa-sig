var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_AREA_RIO_2008_1 = new ol.format.GeoJSON();
var features_AREA_RIO_2008_1 = format_AREA_RIO_2008_1.readFeatures(json_AREA_RIO_2008_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREA_RIO_2008_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREA_RIO_2008_1.addFeatures(features_AREA_RIO_2008_1);
var lyr_AREA_RIO_2008_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREA_RIO_2008_1, 
                style: style_AREA_RIO_2008_1,
                popuplayertitle: 'AREA_RIO_2008',
                interactive: true,
                title: '<img src="styles/legend/AREA_RIO_2008_1.png" /> AREA_RIO_2008'
            });
var format_AREA_RIO_2008_2 = new ol.format.GeoJSON();
var features_AREA_RIO_2008_2 = format_AREA_RIO_2008_2.readFeatures(json_AREA_RIO_2008_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREA_RIO_2008_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREA_RIO_2008_2.addFeatures(features_AREA_RIO_2008_2);
var lyr_AREA_RIO_2008_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREA_RIO_2008_2, 
                style: style_AREA_RIO_2008_2,
                popuplayertitle: 'AREA_RIO_2008',
                interactive: true,
                title: '<img src="styles/legend/AREA_RIO_2008_2.png" /> AREA_RIO_2008'
            });
var format_AREA_RIO_2008_3 = new ol.format.GeoJSON();
var features_AREA_RIO_2008_3 = format_AREA_RIO_2008_3.readFeatures(json_AREA_RIO_2008_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AREA_RIO_2008_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AREA_RIO_2008_3.addFeatures(features_AREA_RIO_2008_3);
var lyr_AREA_RIO_2008_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AREA_RIO_2008_3, 
                style: style_AREA_RIO_2008_3,
                popuplayertitle: 'AREA_RIO_2008',
                interactive: true,
                title: '<img src="styles/legend/AREA_RIO_2008_3.png" /> AREA_RIO_2008'
            });
var format_BORDE_RIO_2008_4 = new ol.format.GeoJSON();
var features_BORDE_RIO_2008_4 = format_BORDE_RIO_2008_4.readFeatures(json_BORDE_RIO_2008_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BORDE_RIO_2008_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BORDE_RIO_2008_4.addFeatures(features_BORDE_RIO_2008_4);
var lyr_BORDE_RIO_2008_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BORDE_RIO_2008_4, 
                style: style_BORDE_RIO_2008_4,
                popuplayertitle: 'BORDE_RIO_2008',
                interactive: true,
                title: '<img src="styles/legend/BORDE_RIO_2008_4.png" /> BORDE_RIO_2008'
            });
var format_BORDE_RIO_2008_5 = new ol.format.GeoJSON();
var features_BORDE_RIO_2008_5 = format_BORDE_RIO_2008_5.readFeatures(json_BORDE_RIO_2008_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BORDE_RIO_2008_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BORDE_RIO_2008_5.addFeatures(features_BORDE_RIO_2008_5);
var lyr_BORDE_RIO_2008_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BORDE_RIO_2008_5, 
                style: style_BORDE_RIO_2008_5,
                popuplayertitle: 'BORDE_RIO_2008',
                interactive: true,
                title: '<img src="styles/legend/BORDE_RIO_2008_5.png" /> BORDE_RIO_2008'
            });
var format_CUERPOS_AGUA_2008_6 = new ol.format.GeoJSON();
var features_CUERPOS_AGUA_2008_6 = format_CUERPOS_AGUA_2008_6.readFeatures(json_CUERPOS_AGUA_2008_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CUERPOS_AGUA_2008_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CUERPOS_AGUA_2008_6.addFeatures(features_CUERPOS_AGUA_2008_6);
var lyr_CUERPOS_AGUA_2008_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CUERPOS_AGUA_2008_6, 
                style: style_CUERPOS_AGUA_2008_6,
                popuplayertitle: 'CUERPOS_AGUA_2008',
                interactive: true,
                title: '<img src="styles/legend/CUERPOS_AGUA_2008_6.png" /> CUERPOS_AGUA_2008'
            });
var format_CUERPOS_AGUA_2008_7 = new ol.format.GeoJSON();
var features_CUERPOS_AGUA_2008_7 = format_CUERPOS_AGUA_2008_7.readFeatures(json_CUERPOS_AGUA_2008_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CUERPOS_AGUA_2008_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CUERPOS_AGUA_2008_7.addFeatures(features_CUERPOS_AGUA_2008_7);
var lyr_CUERPOS_AGUA_2008_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CUERPOS_AGUA_2008_7, 
                style: style_CUERPOS_AGUA_2008_7,
                popuplayertitle: 'CUERPOS_AGUA_2008',
                interactive: true,
                title: '<img src="styles/legend/CUERPOS_AGUA_2008_7.png" /> CUERPOS_AGUA_2008'
            });
var format_CUERPOS_AGUA_2008_8 = new ol.format.GeoJSON();
var features_CUERPOS_AGUA_2008_8 = format_CUERPOS_AGUA_2008_8.readFeatures(json_CUERPOS_AGUA_2008_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CUERPOS_AGUA_2008_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CUERPOS_AGUA_2008_8.addFeatures(features_CUERPOS_AGUA_2008_8);
var lyr_CUERPOS_AGUA_2008_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CUERPOS_AGUA_2008_8, 
                style: style_CUERPOS_AGUA_2008_8,
                popuplayertitle: 'CUERPOS_AGUA_2008',
                interactive: true,
                title: '<img src="styles/legend/CUERPOS_AGUA_2008_8.png" /> CUERPOS_AGUA_2008'
            });
var format_VEGETACIN_2008__9 = new ol.format.GeoJSON();
var features_VEGETACIN_2008__9 = format_VEGETACIN_2008__9.readFeatures(json_VEGETACIN_2008__9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VEGETACIN_2008__9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VEGETACIN_2008__9.addFeatures(features_VEGETACIN_2008__9);
var lyr_VEGETACIN_2008__9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VEGETACIN_2008__9, 
                style: style_VEGETACIN_2008__9,
                popuplayertitle: 'VEGETACIÓN_2008_',
                interactive: true,
                title: '<img src="styles/legend/VEGETACIN_2008__9.png" /> VEGETACIÓN_2008_'
            });
var format_VEGETACIN_2008__10 = new ol.format.GeoJSON();
var features_VEGETACIN_2008__10 = format_VEGETACIN_2008__10.readFeatures(json_VEGETACIN_2008__10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VEGETACIN_2008__10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VEGETACIN_2008__10.addFeatures(features_VEGETACIN_2008__10);
var lyr_VEGETACIN_2008__10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VEGETACIN_2008__10, 
                style: style_VEGETACIN_2008__10,
                popuplayertitle: 'VEGETACIÓN_2008_',
                interactive: true,
                title: '<img src="styles/legend/VEGETACIN_2008__10.png" /> VEGETACIÓN_2008_'
            });
var format_VEGETACIN_2008__11 = new ol.format.GeoJSON();
var features_VEGETACIN_2008__11 = format_VEGETACIN_2008__11.readFeatures(json_VEGETACIN_2008__11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VEGETACIN_2008__11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VEGETACIN_2008__11.addFeatures(features_VEGETACIN_2008__11);
var lyr_VEGETACIN_2008__11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VEGETACIN_2008__11, 
                style: style_VEGETACIN_2008__11,
                popuplayertitle: 'VEGETACIÓN_2008_',
                interactive: true,
                title: '<img src="styles/legend/VEGETACIN_2008__11.png" /> VEGETACIÓN_2008_'
            });
var format_ZONA_ESTUDIO_DISSOLVE_12 = new ol.format.GeoJSON();
var features_ZONA_ESTUDIO_DISSOLVE_12 = format_ZONA_ESTUDIO_DISSOLVE_12.readFeatures(json_ZONA_ESTUDIO_DISSOLVE_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZONA_ESTUDIO_DISSOLVE_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZONA_ESTUDIO_DISSOLVE_12.addFeatures(features_ZONA_ESTUDIO_DISSOLVE_12);
var lyr_ZONA_ESTUDIO_DISSOLVE_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZONA_ESTUDIO_DISSOLVE_12, 
                style: style_ZONA_ESTUDIO_DISSOLVE_12,
                popuplayertitle: 'ZONA_ESTUDIO_DISSOLVE',
                interactive: true,
                title: '<img src="styles/legend/ZONA_ESTUDIO_DISSOLVE_12.png" /> ZONA_ESTUDIO_DISSOLVE'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_AREA_RIO_2008_1.setVisible(true);lyr_AREA_RIO_2008_2.setVisible(true);lyr_AREA_RIO_2008_3.setVisible(true);lyr_BORDE_RIO_2008_4.setVisible(true);lyr_BORDE_RIO_2008_5.setVisible(true);lyr_CUERPOS_AGUA_2008_6.setVisible(true);lyr_CUERPOS_AGUA_2008_7.setVisible(true);lyr_CUERPOS_AGUA_2008_8.setVisible(true);lyr_VEGETACIN_2008__9.setVisible(true);lyr_VEGETACIN_2008__10.setVisible(true);lyr_VEGETACIN_2008__11.setVisible(true);lyr_ZONA_ESTUDIO_DISSOLVE_12.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_AREA_RIO_2008_1,lyr_AREA_RIO_2008_2,lyr_AREA_RIO_2008_3,lyr_BORDE_RIO_2008_4,lyr_BORDE_RIO_2008_5,lyr_CUERPOS_AGUA_2008_6,lyr_CUERPOS_AGUA_2008_7,lyr_CUERPOS_AGUA_2008_8,lyr_VEGETACIN_2008__9,lyr_VEGETACIN_2008__10,lyr_VEGETACIN_2008__11,lyr_ZONA_ESTUDIO_DISSOLVE_12];
lyr_AREA_RIO_2008_1.set('fieldAliases', {'Id': 'Id', });
lyr_AREA_RIO_2008_2.set('fieldAliases', {'Id': 'Id', });
lyr_AREA_RIO_2008_3.set('fieldAliases', {'Id': 'Id', });
lyr_BORDE_RIO_2008_4.set('fieldAliases', {'Id': 'Id', });
lyr_BORDE_RIO_2008_5.set('fieldAliases', {'Id': 'Id', });
lyr_CUERPOS_AGUA_2008_6.set('fieldAliases', {'Id': 'Id', });
lyr_CUERPOS_AGUA_2008_7.set('fieldAliases', {'Id': 'Id', });
lyr_CUERPOS_AGUA_2008_8.set('fieldAliases', {'Id': 'Id', });
lyr_VEGETACIN_2008__9.set('fieldAliases', {'Id': 'Id', });
lyr_VEGETACIN_2008__10.set('fieldAliases', {'Id': 'Id', });
lyr_VEGETACIN_2008__11.set('fieldAliases', {'Id': 'Id', });
lyr_ZONA_ESTUDIO_DISSOLVE_12.set('fieldAliases', {'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_AREA_RIO_2008_1.set('fieldImages', {'Id': '', });
lyr_AREA_RIO_2008_2.set('fieldImages', {'Id': '', });
lyr_AREA_RIO_2008_3.set('fieldImages', {'Id': '', });
lyr_BORDE_RIO_2008_4.set('fieldImages', {'Id': '', });
lyr_BORDE_RIO_2008_5.set('fieldImages', {'Id': '', });
lyr_CUERPOS_AGUA_2008_6.set('fieldImages', {'Id': '', });
lyr_CUERPOS_AGUA_2008_7.set('fieldImages', {'Id': '', });
lyr_CUERPOS_AGUA_2008_8.set('fieldImages', {'Id': '', });
lyr_VEGETACIN_2008__9.set('fieldImages', {'Id': '', });
lyr_VEGETACIN_2008__10.set('fieldImages', {'Id': '', });
lyr_VEGETACIN_2008__11.set('fieldImages', {'Id': '', });
lyr_ZONA_ESTUDIO_DISSOLVE_12.set('fieldImages', {'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', });
lyr_AREA_RIO_2008_1.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_AREA_RIO_2008_2.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_AREA_RIO_2008_3.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_BORDE_RIO_2008_4.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_BORDE_RIO_2008_5.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_CUERPOS_AGUA_2008_6.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_CUERPOS_AGUA_2008_7.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_CUERPOS_AGUA_2008_8.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_VEGETACIN_2008__9.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_VEGETACIN_2008__10.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_VEGETACIN_2008__11.set('fieldLabels', {'Id': 'inline label - always visible', });
lyr_ZONA_ESTUDIO_DISSOLVE_12.set('fieldLabels', {'Shape_Leng': 'inline label - always visible', 'Shape_Area': 'inline label - always visible', });
lyr_ZONA_ESTUDIO_DISSOLVE_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});