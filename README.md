# Mai — Mapa de técnicos (interno)

Herramienta interna de socios para asignar técnicos por zona en el **área metropolitana de Puebla, Puebla**. No es la página pública de Mai y no se enlaza desde ella.

## ⚠️ Advertencia de privacidad

Este repositorio es **público** porque GitHub Pages gratuito no sirve sitios desde repositorios privados. La página lleva `noindex, nofollow` y no está enlazada desde ningún sitio, pero **cualquiera que tenga el link puede verla**, incluidos nombres, oficios, zonas y teléfonos que se carguen aquí. Compartir el link solo entre socios y no subir datos sensibles (INE, direcciones exactas de casa, documentos). Si se necesita privacidad real, hay que moverlo a un servidor con acceso restringido.

## Cómo se usa

1. Abrir el link del mapa.
2. Buscar la colonia/dirección del cliente o tocar el mapa para poner el pin.
3. Abajo aparecen los técnicos alrededor, del más cercano al más lejano, con su nombre, el símbolo y nombre de su oficio, la distancia en km y si cubren ese punto (radio por defecto: 3 km lineales).

## Agregar un técnico

Editar `js/tecnicos.js` y copiar un bloque `{ ... }`:

- `nombre`: nombre del técnico.
- `oficio`: uno de los 11 de Mai — Plomería, Electricidad, Tablaroca, Pintura, Cerrajería, Albañilería, Pisos, Carpintería, Herrería, Limpieza, Vidriería y aluminio. El símbolo se genera solo según el oficio.
- `direccion`: calle/colonia de su punto de origen.
- `lat` / `lng`: coordenadas. En Google Maps, clic derecho sobre el punto y copiar los dos números que aparecen arriba del menú.
- `radioKm`: cobertura en kilómetros lineales (por defecto 3).
- `telefono`: opcional; dejar `""` para no mostrarlo.
- `aproximado`: `true` si el punto es de la calle/colonia y no exacto.

Al guardar y subir el cambio a GitHub, el mapa se actualiza solo.

## Publicación

GitHub Pages desde la rama `main`, carpeta raíz `/(root)`: Settings → Pages → Deploy from a branch → `main` → `/(root)`.
