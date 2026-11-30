import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle } from '@ionic/react';

import type { Client } from '../interfaces/Client';

// Componente hijo: muestra el cliente que le pasa el padre y le avisa al cerrar.
interface ClientDetailProps {
  client: Client;
  onClose: () => void;
}

const ClientDetail: React.FC<ClientDetailProps> = ({ client, onClose }) => (
  <IonCard>
    <IonCardHeader>
      <IonCardSubtitle>Cliente #{client.id}</IonCardSubtitle>
      <IonCardTitle>{client.name}</IonCardTitle>
    </IonCardHeader>
    <IonCardContent>
      <p>Email: {client.email}</p>
      <p>Teléfono: {client.phone ?? 'sin teléfono'}</p>
      <p>Ciudad: {client.city ?? 'sin ciudad'}</p>
      <p>Alta: {new Date(client.created_at).toLocaleDateString('es-ES')}</p>
      <IonButton fill="outline" size="small" onClick={onClose}>
        Cerrar
      </IonButton>
    </IonCardContent>
  </IonCard>
);

export default ClientDetail;
