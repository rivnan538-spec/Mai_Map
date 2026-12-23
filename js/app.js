(function () {
  "use strict";

  /* Símbolos por oficio (SVG simple, trazo dorado sobre morado) */
  var SIMBOLOS = {
    "Plomería": '<path d="M6 3v7a4 4 0 0 0 4 4h8"/><path d="M14 10h4l-1 4h-2z"/><path d="M6 3h4"/>',
    "Electricidad": '<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
    "Tablaroca": '<rect x="3" y="4" width="18" height="16"/><path d="M9 4v16M15 4v16M3 12h18"/>',
    "Pintura": '<rect x="3" y="3" width="13" height="6"/><path d="M16 6h4v5h-8v3"/><rect x="10" y="14" width="4" height="7"/>',
    "Cerrajería": '<circle cx="8" cy="14" r="5"/><path d="M11.5 10.5 21 1M17 5l3 3M14 8l2.5 2.5"/>',
    "Albañilería": '<path d="M3 21h18"/><path d="M5 21v-6h14v6"/><path d="M5 15l7-8 7 8"/><path d="M12 15v6"/>',
    "Pisos": '<rect x="3" y="3" width="18" height="18"/><path d="M3 9h18M3 15h18M9 3v6M15 9v6M9 15v6"/>',
    "Carpintería": '<path d="M4 20 14 10"/><path d="M13 4l7 7-4 4-7-7z"/><path d="M13 4l3-1 4 4-1 3"/>',
    "Herrería": '<path d="M4 4h7l9 9-7 7-9-9z"/><circle cx="8" cy="8" r="1.6"/><path d="M13 13l7 7"/>',
    "Limpieza": '<path d="M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
    "Vidriería y aluminio": '<rect x="4" y="3" width="16" height="18"/><path d="M12 3v18M4 12h16"/><path d="M7 18l4-5"/>'
  };
  function simbolo(oficio) {
    var trazo = SIMBOLOS[oficio] || '<circle cx="12" cy="12" r="8"/>';
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + trazo + "</svg>";
  }

  /* Solo área metropolitana de Puebla */
  var LIMITES = L.latLngBounds([18.85, -98.45], [19.25, -98.02]);
  var mapa = L.map("mapa", { maxBounds: LIMITES, maxBoundsViscosity: 1.0, minZoom: 10 })
    .setView([19.0414, -98.2063], 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
  }).addTo(mapa);

  var tecnicos = window.TECNICOS_MAI || [];
  var pinCliente = null;

  function distanciaKm(aLat, aLng, bLat, bLng) {
    var R = 6371, rad = Math.PI / 180;
    var dLat = (bLat - aLat) * rad, dLng = (bLng - aLng) * rad;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(aLat * rad) * Math.cos(bLat * rad) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  tecnicos.forEach(function (t) {
    var icono = L.divIcon({
      className: "",
      html: '<div class="marcador-tecnico">' + simbolo(t.oficio) + "</div>",
      iconSize: [38, 38], iconAnchor: [19, 19]
    });
    L.marker([t.lat, t.lng], { icon: icono }).addTo(mapa)
      .bindPopup("<strong>" + t.nombre + "</strong><br>" + t.oficio + "<br>" + t.direccion +
        "<br>Cobertura: " + (t.radioKm || 3) + " km");
    L.circle([t.lat, t.lng], {
      radius: (t.radioKm || 3) * 1000,
      color: "#5b21b6", weight: 2, fillColor: "#f5b921", fillOpacity: 0.15
    }).addTo(mapa);
  });

  function pintarLista(punto) {
    var lista = document.getElementById("lista-tecnicos");
    var titulo = document.getElementById("titulo-resultados");
    var ordenados = tecnicos.map(function (t) {
      var d = punto ? distanciaKm(punto.lat, punto.lng, t.lat, t.lng) : null;
      return { t: t, d: d, cubre: d !== null && d <= (t.radioKm || 3) };
    }).sort(function (a, b) {
      if (a.d === null) return 0;
      return a.d - b.d;
    });

    titulo.textContent = punto
      ? "Técnicos alrededor del pin (del más cercano al más lejano)"
      : "Técnicos registrados — toca el mapa para ver quién cubre un punto";

    lista.innerHTML = "";
    if (!ordenados.length) {
      lista.innerHTML = "<p>Aún no hay técnicos cargados.</p>";
      return;
    }
    ordenados.forEach(function (r) {
      var t = r.t;
      var tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta" + (r.cubre ? " cubre" : "");
      var detalle = t.direccion + (t.aproximado ? " (punto aproximado)" : "") +
        " · Cobertura " + (t.radioKm || 3) + " km";
      var estado = "";
      if (r.d !== null) {
        estado = '<p class="detalle">Distancia al pin: <strong>' + r.d.toFixed(2) + " km</strong> " +
          (r.cubre
            ? '<span class="etiqueta si">Cubre este punto</span>'
            : '<span class="etiqueta no">Fuera de su cobertura</span>') + "</p>";
      }
      tarjeta.innerHTML =
        '<div class="simbolo">' + simbolo(t.oficio) + "</div>" +
        "<div><h3>" + t.nombre + '</h3><p class="oficio">' + t.oficio + "</p>" +
        '<p class="detalle">' + detalle + "</p>" + estado +
        (t.telefono ? '<p class="detalle">Teléfono: ' + t.telefono + "</p>" : "") +
        "</div>";
      lista.appendChild(tarjeta);
    });
  }

  function ponerPin(lat, lng) {
    if (!LIMITES.contains([lat, lng])) {
      alert("Ese punto está fuera del área metropolitana de Puebla. Mai solo asigna técnicos dentro de esta zona.");
      return;
    }
    if (pinCliente) mapa.removeLayer(pinCliente);
    pinCliente = L.marker([lat, lng]).addTo(mapa)
      .bindPopup("Cliente / punto a cubrir").openPopup();
    pintarLista({ lat: lat, lng: lng });
  }

  mapa.on("click", function (e) { ponerPin(e.latlng.lat, e.latlng.lng); });

  document.getElementById("btn-ubicacion").addEventListener("click", function () {
    if (!navigator.geolocation) { alert("Tu navegador no permite ubicación."); return; }
    navigator.geolocation.getCurrentPosition(function (pos) {
      mapa.setView([pos.coords.latitude, pos.coords.longitude], 14);
      ponerPin(pos.coords.latitude, pos.coords.longitude);
    }, function () { alert("No se pudo obtener tu ubicación."); });
  });

  document.getElementById("buscador").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = document.getElementById("campo-busqueda").value.trim();
    if (!q) return;
    var caja = document.getElementById("resultados-busqueda");
    caja.innerHTML = "<p class='ayuda'>Buscando…</p>";
    var url = "https://nominatim.openstreetmap.org/search?format=json&limit=5&countrycodes=mx" +
      "&viewbox=-98.45,19.25,-98.02,18.85&bounded=1&q=" +
      encodeURIComponent(q + ", Puebla, México");
    fetch(url, { headers: { "Accept-Language": "es" } })
      .then(function (r) { return r.json(); })
      .then(function (datos) {
        caja.innerHTML = "";
        if (!datos.length) {
          caja.innerHTML = "<p class='ayuda'>Sin resultados en el área metropolitana de Puebla. Prueba con la colonia o toca el mapa.</p>";
          return;
        }
        datos.forEach(function (d) {
          var b = document.createElement("button");
          b.type = "button";
          b.textContent = d.display_name;
          b.addEventListener("click", function () {
            var lat = parseFloat(d.lat), lng = parseFloat(d.lon);
            mapa.setView([lat, lng], 15);
            ponerPin(lat, lng);
            caja.innerHTML = "";
          });
          caja.appendChild(b);
        });
      })
      .catch(function () {
        caja.innerHTML = "<p class='ayuda'>No se pudo buscar. Toca el mapa para poner el pin.</p>";
      });
  });

  pintarLista(null);
})();
