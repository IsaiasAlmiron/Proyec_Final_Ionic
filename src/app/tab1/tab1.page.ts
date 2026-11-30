import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonAvatar,
  IonBadge,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonNote,
  IonRefresher,
  IonRefresherContent,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonSkeletonText,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cloudOfflineOutline, refreshOutline, star, starOutline } from 'ionicons/icons';

import { Moneda } from '../models/moneda';
import { ServicioCotizaciones } from '../services/cotizaciones';
import { ServicioFavoritos } from '../services/favoritos';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  // En este proyecto cada componente que se usa en el HTML
  // tiene que estar en imports. Si falta uno, Angular muestra un error
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonSearchbar,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonList,
    IonItem,
    IonAvatar,
    IonNote,
    IonBadge,
    IonIcon,
    IonRefresher,
    IonRefresherContent,
    IonSkeletonText,
  ],
})
export class Tab1Page implements OnInit {
  todas: Moneda[] = [];
  filtradas: Moneda[] = [];
  busqueda = '';
  modo: 'todas' | 'favoritas' = 'todas';
  cargando = true;
  error = '';
  actualizadoEn: Date | null = null;

  constructor(
    private servicioCotizaciones: ServicioCotizaciones,
    public favoritos: ServicioFavoritos,
    private detectorCambios: ChangeDetectorRef,
  ) {
    addIcons({ star, starOutline, refreshOutline, cloudOfflineOutline });
  }

  // ngOnInit se ejecuta una sola vez, cuando la pagina se crea
  ngOnInit(): void {
    this.cargar();
  }

  /**
   * Carga las tasas
   * alTerminar se llama al final para que el recargador se cierre
   */
  cargar(alTerminar?: () => void): void {
    this.cargando = this.todas.length === 0;
    this.error = '';

    this.servicioCotizaciones.obtenerTasas().subscribe({
      next: (respuesta) => {
        this.todas = this.servicioCotizaciones.lista(respuesta);
        this.actualizadoEn = this.convertirFecha(respuesta.time_last_update_utc);
        this.aplicarFiltro();
        this.cargando = false;
        this.detectorCambios.markForCheck();
        alTerminar?.();
      },
      error: (fallo: Error) => {
        // Si ya habia datos, no borramos la lista por un fallo de refresco
        if (this.todas.length === 0) {
          this.error = fallo.message;
        }
        this.cargando = false;
        this.detectorCambios.markForCheck();
        alTerminar?.();
      },
    });
  }

  recargar(evento: CustomEvent): void {
    // event.target es el recargador; complete() lo devuelve a su lugar
    this.cargar(() => (evento.target as HTMLIonRefresherElement).complete());
  }

  alBuscar(evento: any): void {
    this.busqueda = evento.detail.value ?? '';
    this.aplicarFiltro();
  }

  alCambiarModo(): void {
    this.aplicarFiltro();
  }

  alternarFavorita(codigo: string): void {
    // El servicio guarda en el almacenamiento del navegador y el icono cambia solo,
    // porque Angular vuelve a evaluar favoritos.tiene(codigo)
    this.favoritos.alternar(codigo);
  }

  aplicarFiltro(): void {
    const texto = this.normalizarTexto(this.busqueda.trim());

    this.filtradas = this.todas.filter((moneda) => {
      const coincideTexto =
        !texto ||
        this.normalizarTexto(moneda.codigo).includes(texto) ||
        this.normalizarTexto(moneda.nombre).includes(texto);

      const coincideModo =
        this.modo === 'todas' || this.favoritos.tiene(moneda.codigo);

      return coincideTexto && coincideModo;
    });
  }

  // Quita tildes y pasa a minuscula para que "dolar" encuentre "Dolar"
  private normalizarTexto(texto: string): string {
    return texto
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  get equivalenciaGuaraniDelDolar(): number {
    return this.todas.find((moneda) => moneda.codigo === 'USD')?.equivalenciaGuarani ?? 0;
  }

  formatearGuaranies(valor: number): string {
    // Los valores grandes van sin decimales; los chicos necesitan mas precision
    const decimales = valor >= 100 ? 0 : valor >= 1 ? 2 : 4;

    return new Intl.NumberFormat('es-PY', {
      minimumFractionDigits: decimales,
      maximumFractionDigits: decimales,
    }).format(valor);
  }

  private convertirFecha(valor: string): Date | null {
    const fecha = new Date(valor);
    return isNaN(fecha.getTime()) ? null : fecha;
  }
}
