# LogiTrack Express (Ionic + React + TypeScript)

Terminal móvil para operarios de almacén: recepción, inspección y clasificación de paquetes en cinta
transportadora, con tema oscuro de alto contraste para entornos de baja luminosidad.

Proyecto de Desarrollo de Interfaces (2º DAM, curso 2026/2027).

## Stack

- Ionic Framework (`@ionic/react`) + React + TypeScript + Vite
- Tipado estricto: `strict`, `noUnusedLocals`, `noUnusedParameters`, `noUncheckedIndexedAccess`
- Despliegue en Vercel

## Estructura

```
src/
  models/      tipos del dominio (WarehousePackage, PackageStatus...)
  services/    lógica pura e inmutable (actualizar estado, filtrar, estadísticas)
  hooks/       ViewModel con custom hooks (usePackages, useDebouncedValue)
  components/  PackageCard (presentacional, React.memo)
  pages/       HomePage (contenedor)
  theme/       variables de color de Ionic
docs/          auditoría de la Tarea 5
```

## Ejecutar

```bash
npm install
npm run dev      # desarrollo (o ionic serve)
npm run build    # comprueba tipos con tsc -b y genera dist/
```
