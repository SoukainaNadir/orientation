import { AttributionControl, GeoJSONSource, LngLatBounds, Map as Carte, Marker, NavigationControl, setWorkerUrl } from 'maplibre-gl';
import adresseWorker from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useRef } from 'react';
import { t } from '../langue/langue.ts';
import { catalogue, types } from '../modele/catalogue.ts';
import { STYLE_CARTE } from '../modele/reglages.ts';
import type { Ecole } from '../modele/schemas.ts';

setWorkerUrl(new URL(adresseWorker, import.meta.url).href);

type Props = { ecoles: Ecole[]; choisie: string | null; choisir: (id: string | null) => void; enPanne: () => void };

/** Écarte de 90 m environ les écoles placées au même point : chacune reste facile à toucher. Leurs coordonnées ne changent pas. */
const decalages = new Map(
  catalogue.ecoles.flatMap((e) => {
    const c = e.coordonnees.valeur;
    const groupe = catalogue.ecoles.filter((x) => c && x.coordonnees.valeur?.lat === c.lat && x.coordonnees.valeur.lon === c.lon);
    if (groupe.length < 2) return [];
    const angle = (2 * Math.PI * groupe.indexOf(e)) / groupe.length;
    return [[e.id, { lat: 0.0008 * Math.sin(angle), lon: 0.00095 * Math.cos(angle) }] as const];
  }),
);

const enGeoJSON = (ecoles: Ecole[]) => ({
  type: 'FeatureCollection' as const,
  features: ecoles.flatMap((e) => {
    const c = e.coordonnees.valeur;
    if (!c) return [];
    const d = decalages.get(e.id) ?? { lat: 0, lon: 0 };
    return [{
      type: 'Feature' as const,
      geometry: { type: 'Point' as const, coordinates: [c.lon + d.lon, c.lat + d.lat] },
      properties: { id: e.id, // Le moteur de carte ne sait pas lier les lettres arabes : le nom français reste sur la carte.
      nom: (e.sigle ?? e.nom_fr ?? e.nom).replace('\u200f', ''), couleur: types.get(e.type)?.couleur ?? '#3338a8', approximative: Boolean(c.approximative) },
    }];
  }),
});

/** Noms de lieux en français quand OpenStreetMap les connaît. */
function nommerEnFrancais(carte: Carte) {
  for (const couche of carte.getStyle().layers) {
    if (couche.type === 'symbol' && JSON.stringify(couche.layout?.['text-field'] ?? '').includes('name'))
      carte.setLayoutProperty(couche.id, 'text-field', ['coalesce', ['get', 'name:fr'], ['get', 'name:latin'], ['get', 'name']]);
  }
}

function cadrer(carte: Carte, ecoles: Ecole[]) {
  const points = ecoles.flatMap((e) => e.coordonnees.valeur ?? []);
  if (points.length === 0) return;
  const bornes = new LngLatBounds();
  points.forEach((c) => bornes.extend([c.lon, c.lat]));
  carte.fitBounds(bornes, { padding: 56, maxZoom: 13, duration: 500 });
}

export default function MoteurCarte({ ecoles, choisie, choisir, enPanne }: Props) {
  const cadre = useRef<HTMLDivElement>(null);
  const carteRef = useRef<Carte | null>(null);
  const actuel = useRef({ ecoles, choisie, choisir, enPanne });
  actuel.current = { ecoles, choisie, choisir, enPanne };

  useEffect(() => {
    let carte: Carte;
    try {
      carte = new Carte({
        container: cadre.current!,
        style: STYLE_CARTE,
        center: [-7, 32.5],
        zoom: 4.8,
        attributionControl: false,
        dragRotate: false,
        pitchWithRotate: false,
      });
    } catch {
      // WebGL indisponible sur ce téléphone.
      actuel.current.enPanne();
      return;
    }
    carteRef.current = carte;
    carte.touchZoomRotate.disableRotation();
    carte.addControl(new AttributionControl({ compact: false }));
    carte.addControl(new NavigationControl({ showCompass: false }), 'top-right');

    let pret = false;
    carte.on('error', () => {
      if (!pret) actuel.current.enPanne();
    });
    carte.on('load', () => {
      pret = true;
      nommerEnFrancais(carte);
      carte.addSource('ecoles', { type: 'geojson', data: enGeoJSON(actuel.current.ecoles), cluster: true, clusterRadius: 42, clusterMaxZoom: 13 });
      carte.addLayer({
        id: 'groupes', type: 'circle', source: 'ecoles', filter: ['has', 'point_count'],
        paint: { 'circle-color': '#1d2145', 'circle-radius': 20, 'circle-stroke-width': 3, 'circle-stroke-color': '#ffffff' },
      });
      carte.addLayer({
        id: 'groupes-nombre', type: 'symbol', source: 'ecoles', filter: ['has', 'point_count'],
        layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-font': ['Noto Sans Bold'], 'text-size': 15, 'text-allow-overlap': true },
        paint: { 'text-color': '#ffffff' },
      });
      carte.addLayer({
        id: 'ecoles', type: 'circle', source: 'ecoles', filter: ['!', ['has', 'point_count']],
        paint: { 'circle-color': ['get', 'couleur'], 'circle-opacity': ['case', ['get', 'approximative'], 0.55, 1], 'circle-radius': 11, 'circle-stroke-width': 3, 'circle-stroke-color': '#ffffff' },
      });
      carte.addLayer({
        id: 'ecole-choisie', type: 'circle', source: 'ecoles', filter: ['==', ['get', 'id'], actuel.current.choisie ?? ''],
        paint: { 'circle-color': ['get', 'couleur'], 'circle-radius': 15, 'circle-stroke-width': 4, 'circle-stroke-color': '#f4b942' },
      });
      carte.addLayer({
        id: 'ecoles-noms', type: 'symbol', source: 'ecoles', filter: ['!', ['has', 'point_count']],
        layout: { 'text-field': ['get', 'nom'], 'text-font': ['Noto Sans Bold'], 'text-size': 13, 'text-offset': [0, 1.3], 'text-anchor': 'top' },
        paint: { 'text-color': '#1d2145', 'text-halo-color': '#ffffff', 'text-halo-width': 2 },
      });
      const depart = actuel.current.ecoles.find((e) => e.id === actuel.current.choisie)?.coordonnees.valeur;
      if (depart) carte.jumpTo({ center: [depart.lon, depart.lat], zoom: 14.5 });
      else cadrer(carte, actuel.current.ecoles);
      cadre.current?.setAttribute('data-prete', '');
    });

    carte.on('click', async (e) => {
      // Zone élargie : un doigt est moins précis qu'une souris.
      const { x, y } = e.point;
      const touche = carte.getLayer('ecoles')
        ? carte.queryRenderedFeatures([[x - 12, y - 12], [x + 12, y + 12]], { layers: ['groupes', 'ecoles'] })[0]
        : undefined;
      if (!touche) return actuel.current.choisir(null);
      if (touche.layer.id === 'ecoles') return actuel.current.choisir(String(touche.properties.id));
      const zoom = await carte.getSource<GeoJSONSource>('ecoles')!.getClusterExpansionZoom(touche.properties.cluster_id);
      const centre = (touche.geometry as { coordinates: [number, number] }).coordinates;
      carte.easeTo({ center: centre, zoom: zoom + 0.3 });
    });

    return () => {
      carteRef.current = null;
      carte.remove();
    };
  }, []);

  const cle = ecoles.map((e) => e.id).join();
  useEffect(() => {
    const carte = carteRef.current;
    const source = carte?.getSource<GeoJSONSource>('ecoles');
    if (!carte || !source) return;
    source.setData(enGeoJSON(actuel.current.ecoles));
    if (!actuel.current.choisie) cadrer(carte, actuel.current.ecoles);
  }, [cle]);

  useEffect(() => {
    const carte = carteRef.current;
    if (carte?.getLayer('ecole-choisie')) carte.setFilter('ecole-choisie', ['==', ['get', 'id'], choisie ?? '']);
  }, [choisie]);

  return <div ref={cadre} dir="ltr" className="size-full" />;
}

/** Petite carte d'une fiche école. Un seul doigt fait défiler la page, pas la carte. */
export function MiniCarte({ lat, lon, approximative, couleur, enPanne }: { lat: number; lon: number; approximative?: boolean; couleur: string; enPanne: () => void }) {
  const cadre = useRef<HTMLDivElement>(null);
  const panne = useRef(enPanne);
  panne.current = enPanne;

  useEffect(() => {
    let carte: Carte;
    try {
      carte = new Carte({
        container: cadre.current!,
        style: STYLE_CARTE,
        center: [lon, lat],
        zoom: approximative ? 12.5 : 14.5,
        attributionControl: false,
        dragRotate: false,
        pitchWithRotate: false,
        cooperativeGestures: true,
        locale: {
          'CooperativeGesturesHandler.WindowsHelpText': t('Ctrl et molette pour zoomer'),
          'CooperativeGesturesHandler.MacHelpText': t('⌘ et molette pour zoomer'),
          'CooperativeGesturesHandler.MobileHelpText': t('Deux doigts pour déplacer la carte'),
          'NavigationControl.ZoomIn': t('Zoomer'),
          'NavigationControl.ZoomOut': t('Dézoomer'),
        },
      });
    } catch {
      // WebGL indisponible sur ce téléphone.
      panne.current();
      return;
    }
    carte.touchZoomRotate.disableRotation();
    carte.addControl(new AttributionControl({ compact: false }));
    carte.addControl(new NavigationControl({ showCompass: false }), 'top-right');
    new Marker({ color: couleur, opacity: approximative ? '0.55' : '1' }).setLngLat([lon, lat]).addTo(carte);

    let pret = false;
    carte.on('error', () => {
      if (!pret) panne.current();
    });
    carte.on('load', () => {
      pret = true;
      nommerEnFrancais(carte);
      cadre.current?.setAttribute('data-prete', '');
    });
    return () => carte.remove();
  }, [lat, lon, approximative, couleur]);

  return <div ref={cadre} dir="ltr" className="size-full" />;
}
