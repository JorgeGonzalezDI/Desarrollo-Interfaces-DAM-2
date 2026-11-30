import { IonContent, IonHeader, IonPage, useIonRouter, useIonToast } from '@ionic/react';
import { useState } from 'react';

import ClientForm from '../components/ClientForm';
import NavBar from '../components/NavBar';
import { ClientsService } from '../services/ClientsService';
import type { NewClient } from '../interfaces/Client';

// Componente padre del formulario: recibe los datos del hijo y los guarda en Supabase.
const NewClientPage: React.FC = () => {
  const [saving, setSaving] = useState(false);
  const [presentToast] = useIonToast();
  const router = useIonRouter();

  const handleSubmit = async (client: NewClient): Promise<boolean> => {
    setSaving(true);
    try {
      await ClientsService.addClient(client);
      await presentToast({ message: 'Cliente guardado', duration: 1500, color: 'success' });
      router.push('/clients', 'back');
      return true;
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Error al guardar';
      await presentToast({ message, duration: 2500, color: 'danger' });
      return false;
    } finally {
      setSaving(false);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <NavBar />
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="container" style={{ maxWidth: 600 }}>
          <h1 className="h3 my-3">Añadir cliente</h1>
          <ClientForm saving={saving} onSubmit={handleSubmit} />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default NewClientPage;
