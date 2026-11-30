import { IonContent, IonHeader, IonPage } from '@ionic/react';

import NavBar from '../components/NavBar';

const AboutPage: React.FC = () => (
  <IonPage>
    <IonHeader>
      <NavBar />
    </IonHeader>
    <IonContent className="ion-padding">
      <div className="container" style={{ maxWidth: 800 }}>
        <h1 className="h3 my-3">Sobre el proyecto</h1>
        <p>
          Clientes App es una aplicación hecha con Ionic, React y TypeScript para la asignatura de Desarrollo
          de Interfaces (2º DAM). Lee y guarda clientes en una tabla de Supabase, usa Bootstrap para la tabla,
          el formulario y la barra de navegación, y está desplegada en Vercel.
        </p>
        <img src="/assets/about.webp" alt="Esquema de la aplicación: React, Supabase y Vercel" className="img-fluid rounded mb-4" />
        <div className="ratio ratio-16x9">
          <iframe
            src="https://www.youtube-nocookie.com/embed/Tn6-PIqc4UM"
            title="React in 100 Seconds"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </IonContent>
  </IonPage>
);

export default AboutPage;
