import { ChangeDetectorRef, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonAvatar,
  IonButton,
  IonContent,
  IonHeader,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonNote,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cloudOfflineOutline, starOutline, trashOutline } from 'ionicons/icons';

import { Moneda } from '../models/moneda';
import { ServicioCotizaciones } from '../services/cotizaciones';
import { ServicioFavoritos } from '../services/favoritos';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonAvatar,
    IonLabel,
    IonNote,
    IonButton,
    IonIcon,
    IonSpinner,
  ],
})
// Pantalla que muestra las monedas guardadas como favoritas
export class Tab3Page {
  // Monedas favoritas que se muestran en la lista
  favoritas: Moneda[] = [];
  // Mientras carga, se muestra el spinner
  cargando = true;
  // Si falla la API, se muestra este mensaje
  error = '';

  // Se inyectan el servicio de tasas, el servicio de favoritos y el detector de cambios
  constructor(
    private servicioCotizaciones: ServicioCotizaciones,
    private servicioFavoritos: ServicioFavoritos,
    private detectorCambios: ChangeDetectorRef,
  ) {
    addIcons({ starOutline, trashOutline, cloudOfflineOutline });
  }

  // Ionic llama a ionViewWillEnter cada vez que la pestaña se muestra
  // Lo usamos para reflejar las favoritas marcadas desde la pestaña 1
  ionViewWillEnter(): void {
    this.cargar();
  }

  // Pide las tasas y arma la lista de favoritas
  cargar(): void {
    // Si no habia favoritas, se muestra la carga
    this.cargando = this.favoritas.length === 0;
    this.error = '';

    this.servicioCotizaciones.obtenerTasas().subscribe({
      next: (respuesta) => {
        // Se obtienen todas las monedas y los codigos guardados
        const todas = this.servicioCotizaciones.lista(respuesta);
        const codigos = this.servicioFavoritos.listar();

        // Se busca cada codigo guardado dentro de la lista de monedas
        this.favoritas = codigos
          .map((codigo) => todas.find((moneda) => moneda.codigo === codigo))
          // Se descartan los codigos que ya no existen en la API
          .filter((moneda): moneda is Moneda => moneda !== undefined);

        this.cargando = false;
        // Se avisa a Angular que la pantalla cambio
        this.detectorCambios.markForCheck();
      },
      error: (fallo: Error) => {
        // Si falla la API, se muestra el error
        this.error = fallo.message;
        this.cargando = false;
        this.detectorCambios.markForCheck();
      },
    });
  }

  // Quita la moneda de favoritos y de la lista que se muestra
  quitar(codigo: string): void {
    this.servicioFavoritos.quitar(codigo);
    this.favoritas = this.favoritas.filter((moneda) => moneda.codigo !== codigo);
  }

  // Muestra el numero con separadores y decimales
  formatearGuaranies(valor: number): string {
    // Los valores grandes van sin decimales
    const decimales = valor >= 100 ? 0 : valor >= 1 ? 2 : 4;

    return new Intl.NumberFormat('es-PY', {
      minimumFractionDigits: decimales,
      maximumFractionDigits: decimales,
    }).format(valor);
  }
}
