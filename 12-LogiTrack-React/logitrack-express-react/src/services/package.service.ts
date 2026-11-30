import type {
  PackageStats,
  PackageStatus,
  PriorityFilter,
  WarehousePackage,
} from '../models/package.model';

// Lógica de dominio en funciones puras: reciben datos y devuelven datos nuevos,
// sin tocar React ni modificar lo que reciben.

export const INITIAL_PACKAGES: readonly WarehousePackage[] = [
  {
    id: '550e8400-e29b-41d4-a716-446655440001',
    trackingCode: 'LTK-4092-ES',
    destinationHub: 'HUB-MADRID-SUR',
    weightKg: 14.5,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-19T08:12:00Z'),
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440002',
    trackingCode: 'LTK-8821-ES',
    destinationHub: 'HUB-BARCELONA-ZAL',
    weightKg: 3.2,
    priority: 'STANDARD',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-19T08:25:00Z'),
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440003',
    trackingCode: 'LTK-1047-ES',
    destinationHub: 'HUB-VALENCIA-PUERTO',
    weightKg: 28.0,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-19T08:40:00Z'),
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440004',
    trackingCode: 'LTK-5519-ES',
    destinationHub: 'HUB-ZARAGOZA-PLAZA',
    weightKg: 7.8,
    priority: 'LOW',
    status: 'REJECTED',
    timestamp: new Date('2026-11-19T08:52:00Z'),
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440005',
    trackingCode: 'LTK-7304-ES',
    destinationHub: 'HUB-SEVILLA-ESTE',
    weightKg: 11.4,
    priority: 'STANDARD',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-19T09:05:00Z'),
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440006',
    trackingCode: 'LTK-9910-ES',
    destinationHub: 'HUB-BILBAO-NORTE',
    weightKg: 2.1,
    priority: 'LOW',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-19T09:18:00Z'),
  },
  {
    id: '550e8400-e29b-41d4-a716-446655440007',
    trackingCode: 'LTK-3388-ES',
    destinationHub: 'HUB-MALAGA-OESTE',
    weightKg: 19.9,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-19T09:31:00Z'),
  },
];

// En vez de mutar el array (push, pkg.status = ...), se crea uno nuevo con .map() y spread.
// React compara referencias: si el array es el mismo objeto, no se entera del cambio.
export function updatePackageStatusImmutable(
  packages: readonly WarehousePackage[],
  id: string,
  newStatus: PackageStatus,
): readonly WarehousePackage[] {
  return packages.map((pkg) =>
    pkg.id === id ? { ...pkg, status: newStatus, timestamp: new Date() } : pkg,
  );
}

export function filterPackages(
  packages: readonly WarehousePackage[],
  query: string,
  priority: PriorityFilter,
): readonly WarehousePackage[] {
  const normalized = query.trim().toLowerCase();
  return packages.filter((pkg) => {
    const matchesPriority = priority === 'ALL' || pkg.priority === priority;
    const matchesQuery =
      normalized.length === 0 ||
      pkg.trackingCode.toLowerCase().includes(normalized) ||
      pkg.destinationHub.toLowerCase().includes(normalized);
    return matchesPriority && matchesQuery;
  });
}

export function computeStats(packages: readonly WarehousePackage[]): PackageStats {
  return {
    total: packages.length,
    inTransit: packages.filter((p) => p.status === 'IN_TRANSIT').length,
    inspected: packages.filter((p) => p.status === 'INSPECTED').length,
    rejected: packages.filter((p) => p.status === 'REJECTED').length,
  };
}
