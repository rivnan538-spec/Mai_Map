/* Mai — Mapa interno de técnicos (solo socios)
   Para agregar un técnico, copia un bloque { ... } y cambia los datos.
   - oficio: debe ser uno de los 11 de Mai (ver lista en README).
   - lat / lng: coordenadas del punto de origen del técnico.
     Cómo obtenerlas: en Google Maps, clic derecho sobre el punto y copia
     los dos números que aparecen arriba del menú.
   - radioKm: cobertura en kilómetros lineales (por defecto 3).
   - telefono: opcional, déjalo "" si no quieres mostrarlo.
   - aproximado: true si el punto es de la calle/colonia y no exacto. */
window.TECNICOS_MAI = [
  {
    nombre: "Elioth Peralta",
    oficio: "Tablaroca",
    direccion: "Segundo Retorno Canal de Cuautlancingo, Galaxia Bosques de Manzanilla, Puebla",
    lat: 19.07694,
    lng: -98.13368,
    radioKm: 3,
    telefono: "",
    aproximado: true
  }
];
