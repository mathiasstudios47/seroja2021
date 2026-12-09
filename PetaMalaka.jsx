/* =========================================================
   PetaMalaka.jsx — Peta Interaktif Kabupaten Malaka, NTT
   React JSX + Leaflet dengan Pin Nama Desa & Info Panel
   ========================================================= */

const { useEffect, useMemo, useRef, useState } = React;

const TILE_LAYERS = {
  osm: {
    label: 'Peta Jalan',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attr: '&copy; OpenStreetMap contributors',
  },
  sat: {
    label: 'Satelit',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attr: '&copy; Esri World Imagery',
  },
  topo: {
    label: 'Topografi',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attr: '&copy; OpenTopoMap',
  },
};

function numVal(v) {
  if (typeof v === 'number') return Number.isFinite(v) ? v : 0;
  const cleaned = String(v ?? '').replace('*', '').trim();
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function resolveCoord(desaName, idx) {
  const coordsMap = typeof DESA_COORDS !== 'undefined' ? DESA_COORDS : {};
  const exact = coordsMap[desaName];
  if (exact) return { ...exact, estimated: false };

  const key = Object.keys(coordsMap).find(
    k => k.toLowerCase() === String(desaName || '').trim().toLowerCase()
  );
  if (key) return { ...coordsMap[key], estimated: false };

  // Fallback koordinat di sekitar Betun / Malaka Tengah untuk desa baru dari Spreadsheet
  const angle = (idx * 137.5 * Math.PI) / 180;
  const radius = 0.018 + (idx % 4) * 0.008;
  return {
    lat: -9.565 + Math.sin(angle) * radius,
    lng: 124.915 + Math.cos(angle) * radius,
    kecamatan: 'Kab. Malaka',
    kabupaten: 'Kab. Malaka, NTT',
    keterangan: 'Koordinat perkiraan (belum terdaftar di config.js)',
    estimated: true,
  };
}

function PetaMalaka({
  rows = [],
  selectedDesa = '',
  onSelectDesa,
  onOpenTable,
  onOpenVisual,
  theme = 'light',
}) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersRef = useRef([]);

  const [layerKey, setLayerKey] = useState('osm');
  const [activeDesa, setActiveDesa] = useState(selectedDesa || '');
  const [drawerOpen, setDrawerOpen] = useState(true);

  useEffect(() => {
    if (selectedDesa) setActiveDesa(selectedDesa);
  }, [selectedDesa]);

  // Agregasi data penerima manfaat per desa
  const villages = useMemo(() => {
    const map = new Map();
    const baseDesa = typeof DESA_SUGGESTIONS !== 'undefined' ? DESA_SUGGESTIONS : [];
    baseDesa.forEach(d => map.set(d, []));

    rows.forEach(r => {
      const desa = String(r['NAMA DESA'] || '').trim();
      if (!desa) return;
      if (!map.has(desa)) map.set(desa, []);
      map.get(desa).push(r);
    });

    return Array.from(map.entries()).map(([name, list], idx) => {
      const coord = resolveCoord(name, idx);
      let kk = 0;
      let jiwa = 0;
      let laki = 0;
      let perempuan = 0;
      let pertanian = 0;
      let peternakan = 0;
      let perikanan = 0;
      let belum = 0;
      let disabilitas = 0;
      let lansia = 0;
      let balita = 0;
      let ibuRentan = 0;
      const dusunMap = new Map();

      list.forEach(r => {
        const kkRow = numVal(r['JUMLAH KK']) || 1;
        kk += kkRow;
        jiwa += numVal(r['JUMLAH JIWA']);
        laki += numVal(r['JUMLAH LAKI-LAKI']);
        perempuan += numVal(r['JUMLAH PEREMPUAN']);
        pertanian += numVal(r['PAKET PERTANIAN']);
        peternakan += numVal(r['PAKET PETERNAKAN']);
        perikanan += numVal(r['PAKET PRIKANAN']);
        belum += numVal(r['YANG BELUM MENERIMA PAKET BANTUAN']);
        disabilitas +=
          numVal(r['DISABILITAS FISIK']) +
          numVal(r['DISABILITAS SENSORIK']) +
          numVal(r['DISABILITAS MENTAL']);
        lansia += numVal(r['LANSIA (>60 THN)']);
        balita += numVal(r['BALITA (0-5 THN)']);
        ibuRentan += numVal(r['IBU HAMIL']) + numVal(r['IBU MENYUSUI']);

        const du = String(r.DUSUN || '').trim() || 'Tanpa Dusun';
        dusunMap.set(du, (dusunMap.get(du) || 0) + kkRow);
      });

      const dusuns = Array.from(dusunMap.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([dusunName, count]) => ({ name: dusunName, count }));

      return {
        name,
        coord,
        kk,
        jiwa,
        laki,
        perempuan,
        pertanian,
        peternakan,
        perikanan,
        belum,
        disabilitas,
        lansia,
        balita,
        ibuRentan,
        dusuns,
      };
    });
  }, [rows]);

  const activeInfo = useMemo(
    () => villages.find(v => v.name === activeDesa) || null,
    [villages, activeDesa]
  );

  // Inisialisasi Leaflet Map sekali
  useEffect(() => {
    if (!mapContainerRef.current || typeof L === 'undefined') return;
    if (mapInstanceRef.current) return;

    const center = typeof MALAKA_MAP_CENTER !== 'undefined' ? MALAKA_MAP_CENTER : [-9.585, 124.945];
    const zoom = typeof MALAKA_MAP_ZOOM !== 'undefined' ? MALAKA_MAP_ZOOM : 12;

    const map = L.map(mapContainerRef.current, {
      center,
      zoom,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    const tile = TILE_LAYERS[layerKey] || TILE_LAYERS.osm;
    tileLayerRef.current = L.tileLayer(tile.url, {
      attribution: tile.attr,
      maxZoom: 18,
    }).addTo(map);

    // Garis batas indikatif wilayah Kabupaten Malaka (9°18'-9°47' LS, 124°38'-125°05' BT)
    L.rectangle(
      [
        [-9.302, 124.642],
        [-9.791, 125.089],
      ],
      {
        color: '#007aff',
        weight: 1.5,
        dashArray: '6 6',
        fillColor: '#007aff',
        fillOpacity: 0.03,
        interactive: false,
      }
    ).addTo(map);

    mapInstanceRef.current = map;

    setTimeout(() => {
      map.invalidateSize();
    }, 120);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      markersRef.current = [];
    };
  }, []);

  // Ganti layer peta (Jalan / Satelit / Topografi)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || typeof L === 'undefined') return;
    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const tile = TILE_LAYERS[layerKey] || TILE_LAYERS.osm;
    tileLayerRef.current = L.tileLayer(tile.url, {
      attribution: tile.attr,
      maxZoom: 18,
    }).addTo(map);
  }, [layerKey]);

  // Render pin nama-nama desa di peta
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || typeof L === 'undefined') return;

    markersRef.current.forEach(m => map.removeLayer(m));
    markersRef.current = [];

    villages.forEach(v => {
      const isSelected = v.name === activeDesa;
      const iconHtml = `
        <div class="malaka-pin ${isSelected ? 'is-selected' : ''}" title="${v.name} (${v.kk} KK)">
          <div class="malaka-pin-svg-wrap">
            <svg class="malaka-pin-svg" viewBox="0 0 36 46" width="36" height="46" aria-hidden="true">
              <path class="pin-body" d="M18 1.5C8.9 1.5 1.5 8.9 1.5 18c0 12.1 14.3 25.1 15.8 26.4.4.3 1 .3 1.4 0C20.2 43.1 34.5 30.1 34.5 18 34.5 8.9 27.1 1.5 18 1.5z"/>
              <circle class="pin-inner" cx="18" cy="17.5" r="6.8"/>
            </svg>
            <span class="malaka-pin-count">${v.kk}</span>
          </div>
          <div class="malaka-pin-label">
            <span class="malaka-pin-name">${v.name}</span>
          </div>
        </div>
      `;

      const icon = L.divIcon({
        className: 'malaka-div-icon',
        html: iconHtml,
        iconSize: [0, 0],
        iconAnchor: [0, 44],
      });

      const marker = L.marker([v.coord.lat, v.coord.lng], { icon }).addTo(map);
      marker.on('click', () => {
        setActiveDesa(v.name);
        if (onSelectDesa) onSelectDesa(v.name);
        map.flyTo([v.coord.lat, v.coord.lng], 13, { duration: 0.6 });
      });

      markersRef.current.push(marker);
    });
  }, [villages, activeDesa, onSelectDesa]);

  // Pastikan ukuran peta ter-update saat sidebar utama atau drawer berubah
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const t = setTimeout(() => map.invalidateSize(), 220);
    return () => clearTimeout(t);
  }, [drawerOpen, theme]);

  const handleResetView = () => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const center = typeof MALAKA_MAP_CENTER !== 'undefined' ? MALAKA_MAP_CENTER : [-9.585, 124.945];
    const zoom = typeof MALAKA_MAP_ZOOM !== 'undefined' ? MALAKA_MAP_ZOOM : 12;
    map.flyTo(center, zoom, { duration: 0.6 });
    setActiveDesa('');
  };

  const handleFocusVillage = v => {
    setActiveDesa(v.name);
    if (onSelectDesa) onSelectDesa(v.name);
    const map = mapInstanceRef.current;
    if (map) {
      map.flyTo([v.coord.lat, v.coord.lng], 13, { duration: 0.6 });
    }
  };

  return (
    <div className="peta-malaka-shell">
      {/* Toolbar Peta */}
      <div className="peta-toolbar">
        <div className="peta-toolbar-left">
          <button
            type="button"
            className="mac-btn xs subtle"
            onClick={() => setDrawerOpen(prev => !prev)}
            title={drawerOpen ? 'Tutup daftar desa di peta' : 'Buka daftar desa di peta'}
          >
            {drawerOpen ? 'Tutup Panel Desa' : 'Buka Panel Desa'}
          </button>
          <span className="peta-title-badge">
            Peta Wilayah Kab. Malaka, NTT ({villages.length} Desa)
          </span>
        </div>

        <div className="peta-toolbar-right">
          <div className="peta-layer-switch" role="group" aria-label="Mode peta">
            {Object.entries(TILE_LAYERS).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                className={`peta-layer-btn ${layerKey === key ? 'active' : ''}`}
                onClick={() => setLayerKey(key)}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <button type="button" className="mac-btn xs subtle" onClick={handleResetView}>
            Reset Peta
          </button>
        </div>
      </div>

      {/* Area Peta + Panel Kiri + Kartu Info Pin */}
      <div className="peta-stage">
        {drawerOpen && (
          <aside className="peta-drawer" aria-label="Daftar Pin Desa">
            <div className="peta-drawer-head">
              <strong>Pin Desa Kab. Malaka</strong>
              <button
                type="button"
                className="sheet-close"
                onClick={() => setDrawerOpen(false)}
                aria-label="Tutup panel desa"
              >
                &times;
              </button>
            </div>
            <div className="peta-drawer-list">
              {villages.map(v => (
                <button
                  key={v.name}
                  type="button"
                  className={`peta-village-item ${activeDesa === v.name ? 'active' : ''}`}
                  onClick={() => handleFocusVillage(v)}
                >
                  <div className="peta-village-top">
                    <span className="peta-village-name">{v.name}</span>
                    <span className="peta-village-kk">{v.kk} KK</span>
                  </div>
                  <div className="peta-village-meta">
                    <span>{v.jiwa} Jiwa</span>
                    <span>•</span>
                    <span>{v.dusuns.length} Dusun</span>
                  </div>
                </button>
              ))}
            </div>
          </aside>
        )}

        <div className="peta-map-wrap">
          <div ref={mapContainerRef} className="peta-leaflet-canvas" />

          {/* Info Card yang muncul saat pin desa diklik */}
          {activeInfo && (
            <div className="peta-info-card" role="dialog" aria-label={`Informasi ${activeInfo.name}`}>
              <div className="peta-info-head">
                <div>
                  <span className="peta-info-kicker">
                    Kec. {activeInfo.coord.kecamatan} • {activeInfo.coord.kabupaten}
                  </span>
                  <h3>Desa {activeInfo.name}</h3>
                  <small className="peta-info-coord">
                    Koordinat: {activeInfo.coord.lat.toFixed(4)}, {activeInfo.coord.lng.toFixed(4)}
                    {activeInfo.coord.estimated ? ' (Perkiraan)' : ''}
                  </small>
                </div>
                <button
                  type="button"
                  className="sheet-close"
                  onClick={() => setActiveDesa('')}
                  aria-label="Tutup informasi desa"
                >
                  &times;
                </button>
              </div>

              <div className="peta-info-kpis">
                <div className="peta-kpi">
                  <span>Total KK</span>
                  <strong>{activeInfo.kk.toLocaleString('id-ID')}</strong>
                </div>
                <div className="peta-kpi">
                  <span>Total Jiwa</span>
                  <strong>{activeInfo.jiwa.toLocaleString('id-ID')}</strong>
                </div>
                <div className="peta-kpi">
                  <span>L / P</span>
                  <strong>
                    {activeInfo.laki}/{activeInfo.perempuan}
                  </strong>
                </div>
              </div>

              <div className="peta-info-section">
                <div className="peta-info-label">Distribusi Paket Bantuan</div>
                <div className="peta-badges">
                  <span className="peta-badge green">Pertanian: {activeInfo.pertanian}</span>
                  <span className="peta-badge orange">Peternakan: {activeInfo.peternakan}</span>
                  <span className="peta-badge blue">Perikanan: {activeInfo.perikanan}</span>
                  <span className="peta-badge red">Belum Terima: {activeInfo.belum}</span>
                </div>
              </div>

              <div className="peta-info-section">
                <div className="peta-info-label">Kelompok Rentan &amp; Disabilitas</div>
                <div className="peta-badges">
                  <span className="peta-badge neutral">Balita: {activeInfo.balita}</span>
                  <span className="peta-badge neutral">Lansia: {activeInfo.lansia}</span>
                  <span className="peta-badge neutral">Ibu Hamil/Menyusui: {activeInfo.ibuRentan}</span>
                  <span className="peta-badge purple">Disabilitas: {activeInfo.disabilitas}</span>
                </div>
              </div>

              {activeInfo.dusuns.length > 0 && (
                <div className="peta-info-section">
                  <div className="peta-info-label">Dusun ({activeInfo.dusuns.length})</div>
                  <div className="peta-dusun-chips">
                    {activeInfo.dusuns.slice(0, 8).map(d => (
                      <span key={d.name} className="peta-dusun-chip">
                        {d.name} ({d.count})
                      </span>
                    ))}
                    {activeInfo.dusuns.length > 8 && (
                      <span className="peta-dusun-chip">
                        +{activeInfo.dusuns.length - 8} lainnya
                      </span>
                    )}
                  </div>
                </div>
              )}

              <div className="peta-info-actions">
                <button
                  type="button"
                  className="mac-btn xs subtle"
                  onClick={() => onOpenVisual && onOpenVisual(activeInfo.name)}
                >
                  Visual Data
                </button>
                <button
                  type="button"
                  className="mac-btn xs primary"
                  onClick={() => onOpenTable && onOpenTable(activeInfo.name)}
                >
                  Lihat Tabel Desa Ini
                </button>
              </div>
            </div>
          )}

          {!activeInfo && (
            <div className="peta-hint-pill">
              Klik salah satu pin desa di peta untuk melihat informasi penerima manfaat
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

window.renderPetaMalaka = function renderPetaMalaka(container, props) {
  if (!container) return;
  if (!window.__petaMalakaRoot) {
    window.__petaMalakaRoot = ReactDOM.createRoot(container);
  }
  window.__petaMalakaRoot.render(<PetaMalaka {...props} />);
};
