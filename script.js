var map = L.map("map").setView([-7.795, 110.369], 13);

var osm = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "OpenStreetMap",
});

var satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
  attribution: "Esri",
});

osm.addTo(map);

var baseMaps = {
  OpenStreetMap: osm,
  Satellite: satellite,
};

L.control.layers(baseMaps).addTo(map);
Papa.parse("https://docs.google.com/spreadsheets/d/e/2PACX-1vQ_cIwS_Jonro4wjgkLKAJ-WU_Roc4Ibzk9E8wrXE3hKGHW6NYQaOgdzt4MZfwNpma7Yq4gz5OPAMna/pub?output=csv", {
  download: true,
  header: true,

  complete: function (results) {
    results.data.forEach(function (row) {
      L.marker([row.latitude, row.longitude])
        .addTo(map)
        .bindPopup("<b>" + row.nama + "</b><br>" + row.kategori);
    });
  },
});

var wmsLayer = L.tileLayer.wms("https://ahocevar.com/geoserver/wms", {
  layers: "topp:states",
  format: "image/png",
  transparent: true,
});

wmsLayer.addTo(map);
