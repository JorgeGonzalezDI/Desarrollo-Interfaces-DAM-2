import { IonContent, IonHeader, IonPage, IonSpinner, useIonViewWillEnter } from '@ionic/react';
import { useState } from 'react';

import ClientDetail from '../components/ClientDetail';
import ClientRow from '../components/ClientRow';
import NavBar from '../components/NavBar';
import { ClientsService } from '../services/ClientsService';
import type { Client } from '../interfaces/Client';

// Componente padre: carga los clientes y guarda cuál está seleccionado.
// Baja los datos a los hijos por props y recibe sus avisos con callbacks.
const ClientsPage: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<Client | null>(null);

  const loadClients = async () => {
    setLoading(true);
    try {
      setClients(await ClientsService.getClients());
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error al cargar los clientes');
    } finally {
      setLoading(false);
    }
  };

  // Ionic guarda las páginas en memoria al navegar, así que useEffect no se repetiría
  // al volver de "Añadir clientes". useIonViewWillEnter se ejecuta cada vez que entras.
  useIonViewWillEnter(() => {
    void loadClients();
  });

  return (
    <IonPage>
      <IonHeader>
        <NavBar />
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="container">
          <h1 className="h3 my-3">Clientes ({clients.length})</h1>

          {loading && <IonSpinner name="crescent" />}
          {error && <div className="alert alert-danger">{error}</div>}

          {selected && <ClientDetail client={selected} onClose={() => setSelected(null)} />}

          {!loading && !error && (
            <div className="table-responsive">
              <table className="table table-striped table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Teléfono</th>
                    <th>Ciudad</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((client) => (
                    <ClientRow
                      key={client.id}
                      client={client}
                      isSelected={selected?.id === client.id}
                      onSelect={setSelected}
                    />
                  ))}
                </tbody>
              </table>
              {clients.length === 0 && <p>No hay clientes todavía.</p>}
            </div>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default ClientsPage;
