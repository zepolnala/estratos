Estratos: prueba de la app de turismo que te cuenta la ciudad mientras caminas.

Mapa © colaboradores de OpenStreetMap. Historias de Wikipedia (CC BY-SA); los textos de guía de guia.json están reescritos a partir de esos artículos, con la misma licencia. Fotos de Wikimedia Commons, cada una con su licencia. Límites de los barrios: Buenos Aires Data. Las zonas de Salta (menos San Lorenzo, de OpenStreetMap) y de Bariloche están dibujadas a mano y no son oficiales. Los textos que no salen de Wikipedia llevan su fuente en el campo «u». El nombre de la calle donde estás, de OpenStreetMap (Nominatim).

La app no trae ninguna ciudad: el catálogo está en ciudades.json y cada ciudad, en su carpeta de ciudades/ (textos, lugares, límites de barrios y piezas). Se descarga al elegirla y funciona sin conexión, salvo las calles del mapa y las fotos. Para añadir una, crea su carpeta con los mismos cinco archivos (y, si quieres portada propia, portada.webp) y su entrada en ciudades.json. Antes de subir cualquier cambio: node hacer.js, que pone tamaños y versiones.

- `lib/` lleva Leaflet y la letra Alegreya Sans, para no depender de otros servidores. Las apps de iPhone (zepolnala/estratos-ios) y Android (zepolnala/estratos-android) copian estas pantallas al compilar: después de cambiarlas hay que compilarlas de nuevo. `DENTRO` es verdadero cuando la página va dentro de una app.
