import { IonBadge, IonButton, IonIcon } from '@ionic/react';
import {
  checkmarkCircleOutline,
  closeCircleOutline,
  cubeOutline,
  locationOutline,
  scaleOutline,
  timeOutline,
} from 'ionicons/icons';
import { memo } from 'react';

import type {
  PackagePriority,
  PackageStatus,
  PackageStatusChangeEvent,
  WarehousePackage,
} from '../models/package.model';
import './PackageCard.css';

// Componente presentacional: no importa usePackages ni conoce el estado global.
// Los datos bajan por props y la acción sube con el callback onStatusChange.
export interface PackageCardProps {
  readonly packageData: WarehousePackage;
  readonly onStatusChange: (event: PackageStatusChangeEvent) => void;
}

const STATUS_LABELS: Record<PackageStatus, string> = {
  IN_TRANSIT: 'En cinta',
  INSPECTED: 'Inspeccionado',
  REJECTED: 'Rechazado',
};

const PRIORITY_LABELS: Record<PackagePriority, string> = {
  CRITICAL: 'Crítica',
  STANDARD: 'Estándar',
  LOW: 'Baja',
};

// Clases CSS según el estado: borde de la tarjeta y color del badge
const CARD_CLASS: Record<PackageStatus, string> = {
  IN_TRANSIT: 'status-in-transit',
  INSPECTED: 'status-inspected',
  REJECTED: 'status-rejected',
};

const BADGE_CLASS: Record<PackageStatus, string> = {
  IN_TRANSIT: 'badge-status--transit',
  INSPECTED: 'badge-status--inspected',
  REJECTED: 'badge-status--rejected',
};

const weightFormat = new Intl.NumberFormat('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function PackageCardComponent({ packageData, onStatusChange }: PackageCardProps) {
  const { id, trackingCode, destinationHub, weightKg, priority, status, timestamp } = packageData;
  const statusLabel = STATUS_LABELS[status];

  const emitStatus = (newStatus: PackageStatusChangeEvent['newStatus']) => {
    if (status === newStatus) return;
    onStatusChange({ id, newStatus });
  };

  return (
    <article
      className={`package-card ${CARD_CLASS[status]}`}
      aria-label={`Paquete ${trackingCode}, estado ${statusLabel}`}
      data-status={status}
    >
      <div className="package-card__header">
        <div className="package-card__title-group">
          <IonIcon icon={cubeOutline} aria-hidden="true" className="package-card__lead-icon" />
          <h2 className="package-card__code">{trackingCode}</h2>
        </div>
        <div className="package-card__badges">
          <IonBadge className={`badge-priority badge-priority--${priority.toLowerCase()}`}>
            Prioridad: {PRIORITY_LABELS[priority]}
          </IonBadge>
          <IonBadge className={`badge-status ${BADGE_CLASS[status]}`}>{statusLabel}</IonBadge>
        </div>
      </div>

      <dl className="package-card__meta">
        <div className="meta-item">
          <dt className="sr-only">Destino</dt>
          <dd>
            <IonIcon icon={locationOutline} aria-hidden="true" />
            <span>{destinationHub}</span>
          </dd>
        </div>
        <div className="meta-item">
          <dt className="sr-only">Peso</dt>
          <dd>
            <IonIcon icon={scaleOutline} aria-hidden="true" />
            <span>{weightFormat.format(weightKg)} kg</span>
          </dd>
        </div>
        <div className="meta-item">
          <dt className="sr-only">Último escaneo</dt>
          <dd>
            <IonIcon icon={timeOutline} aria-hidden="true" />
            <span>{timestamp.toLocaleTimeString('es-ES')}</span>
          </dd>
        </div>
      </dl>

      <div className="package-card__actions" role="group" aria-label={`Acciones para ${trackingCode}`}>
        <IonButton
          type="button"
          className="action-btn action-btn--inspect"
          disabled={status === 'INSPECTED'}
          aria-label={`Marcar paquete ${trackingCode} como inspeccionado`}
          onClick={() => emitStatus('INSPECTED')}
        >
          <IonIcon slot="start" icon={checkmarkCircleOutline} aria-hidden="true" />
          Inspeccionar
        </IonButton>
        <IonButton
          type="button"
          className="action-btn action-btn--reject"
          disabled={status === 'REJECTED'}
          aria-label={`Marcar paquete ${trackingCode} como rechazado`}
          onClick={() => emitStatus('REJECTED')}
        >
          <IonIcon slot="start" icon={closeCircleOutline} aria-hidden="true" />
          Rechazar
        </IonButton>
      </div>
    </article>
  );
}

// React.memo: si las props no cambian (mismo objeto paquete y misma función), no se vuelve a pintar.
// Como el servicio crea un objeto nuevo solo para el paquete modificado, el resto de tarjetas se salta el render.
const PackageCard = memo(PackageCardComponent);
export default PackageCard;
