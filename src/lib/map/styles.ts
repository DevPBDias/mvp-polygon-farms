import Style from 'ol/style/Style';
import Fill from 'ol/style/Fill';
import Stroke from 'ol/style/Stroke';

export const farmPolygonStyle = new Style({
  fill: new Fill({
    color: 'rgba(37,99,235,0.2)',
  }),

  stroke: new Stroke({
    color: '#2563eb',
    width: 3,
  }),
});