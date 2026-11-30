export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';
export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';
export type PriorityFilter = PackagePriority | 'ALL';

export interface WarehousePackage {
  readonly id: string; // UUID
  trackingCode: string; // Formato LTK-XXXX-ES
  destinationHub: string;
  weightKg: number;
  priority: PackagePriority;
  status: PackageStatus;
  timestamp: Date;
}

// Lo que la tarjeta (hijo) le manda a la página (padre) al pulsar un botón
export interface PackageStatusChangeEvent {
  readonly id: string;
  readonly newStatus: Extract<PackageStatus, 'INSPECTED' | 'REJECTED'>;
}

export interface PackageStats {
  readonly total: number;
  readonly inTransit: number;
  readonly inspected: number;
  readonly rejected: number;
}
