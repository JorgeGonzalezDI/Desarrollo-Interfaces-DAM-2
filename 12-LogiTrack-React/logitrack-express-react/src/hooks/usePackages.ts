import { useCallback, useMemo, useState } from 'react';

import type { PackageStatus, WarehousePackage } from '../models/package.model';
import {
  INITIAL_PACKAGES,
  computeStats,
  updatePackageStatusImmutable,
} from '../services/package.service';

// ViewModel: guarda el estado de la cinta y expone lo que la vista necesita.
// Es el equivalente al PackageService con Signals de la versión Angular.
export function usePackages() {
  const [packages, setPackages] = useState<readonly WarehousePackage[]>(INITIAL_PACKAGES);

  // useCallback mantiene la misma función entre renders, para que React.memo
  // de las tarjetas no vea una prop "nueva" en cada render.
  const updateStatus = useCallback((id: string, newStatus: PackageStatus) => {
    setPackages((current) => updatePackageStatusImmutable(current, id, newStatus));
  }, []);

  const reset = useCallback(() => setPackages(INITIAL_PACKAGES), []);

  // Equivalente a computed(): solo se recalcula cuando cambia packages
  const stats = useMemo(() => computeStats(packages), [packages]);

  return { packages, stats, updateStatus, reset };
}
