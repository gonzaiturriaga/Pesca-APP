# Pesca Dulce Chile

App movil Expo/React Native para una comunidad de pesca deportiva de agua dulce en Chile.

## Arquitectura actual

- App: Expo + React Native + Expo Router.
- Navegacion: tabs nativas para Inicio, Mapa, Captura, Pronostico y Perfil; Admin se abre desde Perfil.
- UI: componentes nativos (`View`, `Text`, `ScrollView`, `TouchableOpacity`, `Image`, `TextInput`, `SafeAreaView`, `FlatList`) y `StyleSheet`.
- Datos: mocks separados en `data/catalog.ts` y calculos en `data/calculations.ts`.
- Estado: provider local en `components/AppContext.tsx`, sin `document`, `window` ni `localStorage`.
- Assets: icono Expo en `assets/icon.png`.

## Pantallas

- `app/index.tsx`: Inicio, hero, accesos rapidos, aguas destacadas y comunidad.
- `app/mapa.tsx`: mapa visual mobile-first con capas, busqueda y ficha inferior.
- `app/captura.tsx`: registro de captura con formulario nativo e IA mock.
- `app/pronostico.tsx`: BiteScore, ventanas horarias y metricas.
- `app/perfil.tsx`: perfil, favoritos, capturas y waypoints.
- `app/admin.tsx`: resumen operativo y acciones admin.

## Como ejecutar

Instalar dependencias:

```bash
npm install
```

Levantar Expo:

```bash
npx expo start
```

Luego escanea el QR con Expo Go en iOS o Android.

Comandos alternativos:

```bash
npm run ios
npm run android
```

## Cuenta demo

```text
Email: demo@pescadulce.cl
Password: demo123
Rol: admin
```

El proyecto web/Next anterior fue archivado en `legacy/web-next/` como referencia, fuera del árbol principal de Expo Router.
