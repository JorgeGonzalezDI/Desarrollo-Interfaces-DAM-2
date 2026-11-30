# Tarea 5 — Auditoría crítica de código generado por IA (React)

## 1. Prompt usado

> Hazme en React con TypeScript y Ionic un buscador para filtrar una lista de paquetes por código de
> seguimiento, con debounce de 300 ms para no filtrar en cada pulsación.

(Pega aquí la respuesta literal de la IA.)

## 2. Defectos típicos que hay que buscar en la respuesta

| Defecto | Cómo se ve en el código de la IA | Por qué es un problema |
| --- | --- | --- |
| Fuga de memoria / condición de carrera | `useEffect(() => { setTimeout(...) }, [query])` sin `return () => clearTimeout(id)` | Cada pulsación deja un temporizador vivo; si el componente se desmonta, el `setState` llega tarde |
| Tipado débil | `onIonInput={(e: any) => setQuery(e.target.value)}` | Se pierde la comprobación de tipos; `e.target.value` puede no existir |
| Estado derivado en `useEffect` | `const [filtered, setFiltered] = useState([])` + `useEffect(() => setFiltered(...), [query])` | Dos renders por cambio y riesgo de *stale closure* si falta una dependencia |

Ejemplo típico de lo que suele generar:

```tsx
const [query, setQuery] = useState('');
const [filtered, setFiltered] = useState<any[]>([]);

useEffect(() => {
  setTimeout(() => {
    setFiltered(packages.filter((p) => p.trackingCode.includes(query)));
  }, 300); // sin limpieza
}, [query]); // falta packages en las dependencias

<IonSearchbar onIonInput={(e: any) => setQuery(e.target.value)} />
```

## 3. Solución aplicada en el proyecto

- `src/hooks/useDebouncedValue.ts`: hook genérico que devuelve el valor con retraso y limpia el
  temporizador con `window.clearTimeout(timerId)` en el cleanup del `useEffect`.
- `src/pages/HomePage.tsx`: la lista filtrada se calcula con `useMemo` a partir de `packages`,
  `debouncedQuery` y `selectedPriority`. No hay un segundo `useState` ni suscripciones manuales.
- El evento del buscador está tipado como `IonSearchbarCustomEvent<SearchbarInputEventDetail>`.

```tsx
const debouncedQuery = useDebouncedValue(query, 250);

const filteredPackages = useMemo(
  () => filterPackages(packages, debouncedQuery, selectedPriority),
  [packages, debouncedQuery, selectedPriority],
);
```
