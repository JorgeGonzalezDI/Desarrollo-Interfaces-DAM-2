import { useEffect, useState } from 'react';

// Devuelve el valor solo cuando lleva delayMs sin cambiar.
// La función de limpieza cancela el temporizador anterior en cada pulsación
// y también al desmontar el componente, así que no quedan temporizadores vivos.
export function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timerId = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timerId);
  }, [value, delayMs]);

  return debounced;
}
