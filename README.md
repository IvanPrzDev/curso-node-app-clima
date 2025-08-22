# Clima App

Aplicación de consola en Node.js para buscar ciudades y consultar el clima actual usando las APIs de LocationIQ y OpenWeather.

## Características

- Búsqueda interactiva de ciudades.
- Selección de lugares sugeridos.
- Consulta de clima actual (temperatura, mín/máx, descripción).
- Historial de búsquedas recientes.
- Persistencia local del historial en `db/databases.json`.

## Instalación

1. Clona el repositorio:
   ```bash
   git clone https://github.com/tuusuario/05-clima-app.git
   cd 05-clima-app
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

3. Crea un archivo `.env` en la raíz con tus claves de API:
   ```
   LOCATION_KEY=tu_api_key_de_locationiq
   OPENWEATHER_KEY=tu_api_key_de_openweather
   ```

## Uso

Ejecuta la aplicación en la terminal:

```bash
node index.js
```

Sigue las instrucciones en pantalla para buscar ciudades y consultar el clima.

## Notas

- El archivo `db/databases.json` está ignorado en Git y se genera automáticamente para guardar tu historial local.
- Las claves de API no deben compartirse públicamente.

## Licencia

MIT