import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonPage,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
  useIonToast,
} from '@ionic/react';
import type { SearchbarInputEventDetail, SegmentChangeEventDetail } from '@ionic/react';
import type { IonSearchbarCustomEvent, IonSegmentCustomEvent } from '@ionic/core';
import { checkmarkDoneOutline, closeOutline, cubeOutline, refreshOutline, warningOutline } from 'ionicons/icons';
import { useCallback, useMemo, useState } from 'react';

import PackageCard from '../components/PackageCard';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { usePackages } from '../hooks/usePackages';
import type { PackageStatusChangeEvent, PriorityFilter } from '../models/package.model';
import { filterPackages } from '../services/package.service';
import './HomePage.css';

const PRIORITY_OPTIONS: ReadonlyArray<{ value: PriorityFilter; label: string }> = [
  { value: 'ALL', label: 'Todos' },
  { value: 'CRITICAL', label: 'Crítica' },
  { value: 'STANDARD', label: 'Estándar' },
  { value: 'LOW', label: 'Baja' },
];

function isPriorityFilter(value: unknown): value is PriorityFilter {
  return value === 'ALL' || value === 'CRITICAL' || value === 'STANDARD' || value === 'LOW';
}

const HomePage: React.FC = () => {
  const { packages, stats, updateStatus, reset } = usePackages();
  const [query, setQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState<PriorityFilter>('ALL');
  const [presentToast] = useIonToast();

  // El buscador escribe en query al momento, pero el filtro usa el valor con 250 ms de retraso
  const debouncedQuery = useDebouncedValue(query, 250);

  // Estado derivado: no se guarda en otro useState, se calcula a partir de lo que ya hay
  const filteredPackages = useMemo(
    () => filterPackages(packages, debouncedQuery, selectedPriority),
    [packages, debouncedQuery, selectedPriority],
  );

  const showFeedback = useCallback(
    (message: string) => {
      void presentToast({ message, duration: 2200, position: 'bottom', cssClass: 'industrial-toast' });
    },
    [presentToast],
  );

  const handleStatusChange = useCallback(
    (event: PackageStatusChangeEvent) => {
      updateStatus(event.id, event.newStatus);
      const label = event.newStatus === 'INSPECTED' ? 'INSPECCIONADO' : 'RECHAZADO';
      showFeedback(`Estado actualizado correctamente a ${label}.`);
    },
    [updateStatus, showFeedback],
  );

  const handleSlideAction = (
    clickEvent: React.MouseEvent<HTMLIonItemOptionElement>,
    event: PackageStatusChangeEvent,
  ) => {
    handleStatusChange(event);
    const sliding = clickEvent.currentTarget.closest('ion-item-sliding');
    void sliding?.close();
  };

  const onSearchInput = (event: IonSearchbarCustomEvent<SearchbarInputEventDetail>) => {
    setQuery(event.detail.value ?? '');
  };

  const onPriorityChange = (event: IonSegmentCustomEvent<SegmentChangeEventDetail>) => {
    const value = event.detail.value;
    if (isPriorityFilter(value)) setSelectedPriority(value);
  };

  const resetDemo = () => {
    reset();
    setQuery('');
    setSelectedPriority('ALL');
    showFeedback('Cinta transportadora reiniciada con datos iniciales.');
  };

  const hasFilters = query !== '' || selectedPriority !== 'ALL';

  return (
    <IonPage>
      <IonHeader className="industrial-header">
        <IonToolbar className="toolbar-primary">
          <IonTitle>
            <div className="brand-title">
              <IonIcon icon={cubeOutline} aria-hidden="true" />
              <span>LogiTrack Express</span>
            </div>
          </IonTitle>
          <IonButtons slot="end">
            <IonButton className="reset-btn" aria-label="Reiniciar datos de demostración de la cinta" onClick={resetDemo}>
              <IonIcon slot="icon-only" icon={refreshOutline} aria-hidden="true" />
            </IonButton>
          </IonButtons>
        </IonToolbar>

        <IonToolbar className="toolbar-controls">
          <IonSearchbar
            className="tracking-searchbar"
            placeholder="Buscar por código (ej. LTK-4092-ES)..."
            inputmode="search"
            value={query}
            aria-label="Buscar paquete por código de seguimiento"
            onIonInput={onSearchInput}
          />
          <IonSegment
            className="priority-segment"
            value={selectedPriority}
            aria-label="Filtrar paquetes por nivel de prioridad"
            onIonChange={onPriorityChange}
          >
            {PRIORITY_OPTIONS.map((option) => (
              <IonSegmentButton key={option.value} value={option.value}>
                <IonLabel>{option.label}</IonLabel>
              </IonSegmentButton>
            ))}
          </IonSegment>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="industrial-content">
        <main className="conveyor-container">
          <header className="summary-bar" aria-label="Resumen de estado de la cinta">
            <h1 className="sr-only">Terminal de recepción e inspección de paquetes LogiTrack Express</h1>
            <div className="kpi-chip">
              <span className="kpi-chip__label">Total</span>
              <strong className="kpi-chip__value">{stats.total}</strong>
            </div>
            <div className="kpi-chip kpi-chip--transit">
              <span className="kpi-chip__label">En cinta</span>
              <strong className="kpi-chip__value">{stats.inTransit}</strong>
            </div>
            <div className="kpi-chip kpi-chip--inspected">
              <span className="kpi-chip__label">Inspeccionados</span>
              <strong className="kpi-chip__value">{stats.inspected}</strong>
            </div>
            <div className="kpi-chip kpi-chip--rejected">
              <span className="kpi-chip__label">Rechazados</span>
              <strong className="kpi-chip__value">{stats.rejected}</strong>
            </div>
          </header>

          <p className="results-announcement" aria-live="polite">
            Mostrando <strong>{filteredPackages.length}</strong> de {stats.total} paquetes en cinta.
          </p>

          {filteredPackages.length > 0 ? (
            <IonList className="package-list" lines="none">
              {filteredPackages.map((pkg) => (
                // key estable (UUID): si fuese el índice, al filtrar React reutilizaría
                // el elemento equivocado y la animación del deslizable se mezclaría entre paquetes
                <IonItemSliding key={pkg.id} className="package-sliding-item">
                  <IonItem className="package-list-item">
                    <PackageCard packageData={pkg} onStatusChange={handleStatusChange} />
                  </IonItem>
                  <IonItemOptions side="start">
                    <IonItemOption
                      className="slide-option slide-option--inspect"
                      aria-label={`Deslizar para inspeccionar ${pkg.trackingCode}`}
                      onClick={(e) => handleSlideAction(e, { id: pkg.id, newStatus: 'INSPECTED' })}
                    >
                      <IonIcon slot="top" icon={checkmarkDoneOutline} aria-hidden="true" />
                      Inspeccionar
                    </IonItemOption>
                  </IonItemOptions>
                  <IonItemOptions side="end">
                    <IonItemOption
                      className="slide-option slide-option--reject"
                      aria-label={`Deslizar para rechazar ${pkg.trackingCode}`}
                      onClick={(e) => handleSlideAction(e, { id: pkg.id, newStatus: 'REJECTED' })}
                    >
                      <IonIcon slot="top" icon={closeOutline} aria-hidden="true" />
                      Rechazar
                    </IonItemOption>
                  </IonItemOptions>
                </IonItemSliding>
              ))}
            </IonList>
          ) : (
            <section className="empty-state" role="status">
              <IonIcon icon={warningOutline} aria-hidden="true" className="empty-state__icon" />
              <h2 className="empty-state__title">Sin paquetes coincidentes</h2>
              <p className="empty-state__text">
                No se encontraron envíos en la cinta para los criterios de búsqueda y prioridad seleccionados.
              </p>
              {hasFilters && (
                <IonButton fill="outline" className="empty-state__btn" onClick={resetDemo}>
                  Limpiar filtros
                </IonButton>
              )}
            </section>
          )}
        </main>
      </IonContent>
    </IonPage>
  );
};

export default HomePage;
