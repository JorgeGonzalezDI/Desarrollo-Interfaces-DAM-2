import {
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonLabel,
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
import { add, codeSlashOutline, colorPaletteOutline, phonePortraitOutline } from 'ionicons/icons';
import { useMemo, useState } from 'react';

type Categoria = 'todos' | 'web' | 'movil' | 'diseno';

interface Curso {
  id: number;
  titulo: string;
  descripcion: string;
  categoria: Exclude<Categoria, 'todos'>;
  horas: number;
}

const CURSOS: Curso[] = [
  { id: 1, titulo: 'React desde cero', descripcion: 'Componentes, props, estado y hooks.', categoria: 'web', horas: 20 },
  { id: 2, titulo: 'Tailwind CSS', descripcion: 'Diseño responsive con clases de utilidad.', categoria: 'diseno', horas: 8 },
  { id: 3, titulo: 'Ionic React', descripcion: 'Apps híbridas con componentes móviles.', categoria: 'movil', horas: 15 },
  { id: 4, titulo: 'Figma para devs', descripcion: 'Prototipado de pantallas antes de programar.', categoria: 'diseno', horas: 6 },
  { id: 5, titulo: 'Supabase', descripcion: 'Base de datos y login para tus apps.', categoria: 'web', horas: 10 },
  { id: 6, titulo: 'Capacitor', descripcion: 'Llevar la app web a Android e iOS.', categoria: 'movil', horas: 8 },
];

const ICONOS = { web: codeSlashOutline, movil: phonePortraitOutline, diseno: colorPaletteOutline };

const Home: React.FC = () => {
  const [busqueda, setBusqueda] = useState('');
  const [categoria, setCategoria] = useState<Categoria>('todos');
  const [seleccionado, setSeleccionado] = useState<number | null>(null);
  const [presentToast] = useIonToast();

  // Lista filtrada a partir del estado (no se guarda en otro useState)
  const cursosFiltrados = useMemo(
    () =>
      CURSOS.filter(
        (c) =>
          (categoria === 'todos' || c.categoria === categoria) &&
          c.titulo.toLowerCase().includes(busqueda.trim().toLowerCase()),
      ),
    [busqueda, categoria],
  );

  const totalHoras = CURSOS.reduce((suma, c) => suma + c.horas, 0);

  const onBuscar = (e: IonSearchbarCustomEvent<SearchbarInputEventDetail>) => setBusqueda(e.detail.value ?? '');
  const onCategoria = (e: IonSegmentCustomEvent<SegmentChangeEventDetail>) =>
    setCategoria((e.detail.value as Categoria) ?? 'todos');

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="brutal-toolbar">
          <IonTitle className="font-mono font-black uppercase tracking-tight">DAM_LEARNING</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        {/* Hero: ocupa toda la altura de la pantalla con min-h-[100vh] menos la barra (56px) */}
        <section className="flex min-h-[calc(100vh-56px)] items-center border-b-4 border-black bg-yellow-300">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2">
            <div>
              <p className="mb-4 inline-block border-2 border-black bg-white px-3 py-1 font-mono text-sm font-bold uppercase">
                Desarrollo de Interfaces
              </p>
              <h1 className="font-mono text-5xl font-black uppercase leading-none text-black sm:text-6xl lg:text-7xl">
                Interfaces sin adornos.
              </h1>
              <p className="mt-6 max-w-md text-lg font-medium text-black">
                Home en Ionic React y Tailwind con estilo brutalista: bordes gruesos, sombras duras y tipografía enorme.
              </p>
              <button
                type="button"
                onClick={() => document.getElementById('cursos')?.scrollIntoView({ behavior: 'smooth' })}
                className="brutal-btn mt-8 bg-black px-6 py-4 font-mono text-lg font-bold uppercase text-yellow-300"
              >
                Ver cursos ↓
              </button>
            </div>
            <div className="hidden h-[50vh] border-4 border-black bg-pink-400 shadow-[12px_12px_0_0_#000] md:flex md:items-end md:p-6">
              <p className="bg-white px-3 py-2 font-mono text-2xl font-black uppercase">Ionic + React + Tailwind</p>
            </div>
          </div>
        </section>

        <div id="cursos" className="mx-auto min-h-[100vh] max-w-6xl px-4 py-10">
          {/* KPIs: 2 columnas en móvil, 4 desde md */}
          <section aria-label="Resumen" className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { titulo: 'Cursos', valor: CURSOS.length, color: 'bg-cyan-300' },
              { titulo: 'Horas', valor: totalHoras, color: 'bg-lime-300' },
              { titulo: 'Categorías', valor: 3, color: 'bg-pink-300' },
              { titulo: 'Mostrando', valor: cursosFiltrados.length, color: 'bg-orange-300' },
            ].map((kpi) => (
              <div key={kpi.titulo} className={`border-4 border-black p-4 shadow-[6px_6px_0_0_#000] ${kpi.color}`}>
                <p className="font-mono text-sm font-bold uppercase">{kpi.titulo}</p>
                <p className="font-mono text-4xl font-black">{kpi.valor}</p>
              </div>
            ))}
          </section>

          {/* Buscador y filtro: uno debajo del otro en móvil, en línea desde md */}
          <div className="mt-10 flex flex-col gap-3 border-4 border-black bg-white p-3 md:flex-row md:items-center">
            <IonSearchbar
              className="brutal-search md:max-w-sm"
              placeholder="Buscar curso"
              value={busqueda}
              onIonInput={onBuscar}
              aria-label="Buscar curso por nombre"
            />
            <IonSegment className="brutal-segment" value={categoria} onIonChange={onCategoria} aria-label="Filtrar por categoría">
              <IonSegmentButton value="todos"><IonLabel>Todos</IonLabel></IonSegmentButton>
              <IonSegmentButton value="web"><IonLabel>Web</IonLabel></IonSegmentButton>
              <IonSegmentButton value="movil"><IonLabel>Móvil</IonLabel></IonSegmentButton>
              <IonSegmentButton value="diseno"><IonLabel>Diseño</IonLabel></IonSegmentButton>
            </IonSegment>
          </div>

          {/* Tarjetas: 1 columna en móvil, 2 en tablet y 3 en escritorio. Al pulsar una se marca */}
          <section aria-label="Cursos" className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cursosFiltrados.map((curso) => (
              <button
                type="button"
                key={curso.id}
                onClick={() => setSeleccionado(curso.id === seleccionado ? null : curso.id)}
                aria-pressed={curso.id === seleccionado}
                className={`brutal-card border-4 border-black p-5 text-left ${
                  curso.id === seleccionado ? 'bg-yellow-300' : 'bg-white'
                }`}
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center border-2 border-black bg-black text-2xl text-yellow-300">
                    <IonIcon icon={ICONOS[curso.categoria]} aria-hidden="true" />
                  </span>
                  <h2 className="font-mono text-xl font-black uppercase">{curso.titulo}</h2>
                </div>
                <p className="font-medium text-black">{curso.descripcion}</p>
                <p className="mt-4 inline-block border-2 border-black bg-black px-2 py-1 font-mono text-sm font-bold text-white">
                  {curso.horas} H
                </p>
              </button>
            ))}
          </section>

          {cursosFiltrados.length === 0 && (
            <p className="mt-6 border-4 border-black bg-white p-4 text-center font-mono font-bold uppercase" role="status">
              No hay cursos con ese filtro.
            </p>
          )}
        </div>

        <footer className="border-t-4 border-black bg-black py-6 text-center font-mono text-sm font-bold uppercase text-yellow-300">
          Jorge González Gómez · 2º DAM · Desarrollo de Interfaces
        </footer>

        <IonFab slot="fixed" vertical="bottom" horizontal="end">
          <IonFabButton
            className="brutal-fab"
            aria-label="Añadir curso"
            onClick={() => void presentToast({ message: 'Próximamente: añadir cursos', duration: 1800, position: 'top' })}
          >
            <IonIcon icon={add} aria-hidden="true" />
          </IonFabButton>
        </IonFab>
      </IonContent>
    </IonPage>
  );
};

export default Home;
