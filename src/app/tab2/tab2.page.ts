import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTitle,
  IonToolbar,
  ToastController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cloudOfflineOutline, copyOutline, swapHorizontalOutline } from 'ionicons/icons';

import { ServicioCotizaciones } from '../services/cotizaciones';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonIcon,
    IonChip,
    IonLabel,
    IonSpinner,
  ],
})
// Pantalla para convertir un monto entre dos monedas
export class Tab2Page implements OnInit {
  // Codigos de las monedas que devuelve la API
  codigos: string[] = [];
  // Cuanto vale cada moneda frente a 1 USD
  tasas: Record<string, number> = {};
  // Monedas que aparecen como atajos
  codigosRapidos = ['USD', 'EUR', 'BRL', 'ARS'];

  // Moneda desde la que se convierte
  origen = 'USD';
  // Moneda a la que se convierte
  destino = 'PYG';
  // Monto que escribe el usuario. Empieza vacio
  monto: number | null = null;
  // Resultado de la conversion
  resultado = 0;

  // Mientras carga, se muestra el spinner
  cargando = true;
  // Si falla la API, se muestra este mensaje
  error = '';

  // Se inyectan el servicio de tasas, el aviso y el detector de cambios
  constructor(
    private servicioCotizaciones: ServicioCotizaciones,
    private controlAvisos: ToastController,
    private detectorCambios: ChangeDetectorRef,
  ) {
    addIcons({ swapHorizontalOutline, copyOutline, cloudOfflineOutline });
  }

  // Al abrir la pantalla se cargan las tasas
  ngOnInit(): void {
    this.cargar();
  }

  // Pide las tasas y prepara las monedas para convertir
  cargar(): void {
    // Si no habia datos, se muestra la carga
    this.cargando = this.codigos.length === 0;
    this.error = '';

    this.servicioCotizaciones.obtenerTasas().subscribe({
      next: (respuesta) => {
        // Se guardan las tasas y los codigos de las monedas
        this.tasas = respuesta.rates;
        this.codigos = Object.keys(this.tasas).sort();
        this.cargando = false;
        // Se calcula con el monto que ya estaba escrito
        this.convertir();
        // Se avisa a Angular que la pantalla cambio
        this.detectorCambios.markForCheck();
      },
      error: (fallo: Error) => {
        // Si no habia datos, se muestra el error
        if (this.codigos.length === 0) {
          this.error = fallo.message;
        }
        this.cargando = false;
        this.detectorCambios.markForCheck();
      },
    });
  }

  alCambiarMonto(evento: any): void {
    // ion-input devuelve texto; Number lo convierte a numero
    this.monto = Number(evento.detail.value);
    // Se vuelve a calcular con el nuevo monto
    this.convertir();
  }

  alCambiarOrigen(evento: any): void {
    this.origen = evento.detail.value;
    // Se recalcula con la nueva moneda
    this.convertir();
  }

  alCambiarDestino(evento: any): void {
    this.destino = evento.detail.value;
    // Se recalcula con la nueva moneda
    this.convertir();
  }

  // Atajo de los chips: cambia la moneda destino
  elegirDestino(codigo: string): void {
    this.destino = codigo;
    this.convertir();
  }

  // Cambia la moneda de origen por la de destino
  invertir(): void {
    const origenAnterior = this.origen;
    this.origen = this.destino;
    this.destino = origenAnterior;
    this.convertir();
  }

  // Calcula el resultado con las tasas actuales
  convertir(): void {
    // Se leen el monto y las dos tasas
    const monto = Number(this.monto);
    const tasaOrigen = this.tasas[this.origen];
    const tasaDestino = this.tasas[this.destino];

    // Si falta el monto o una tasa, no se puede calcular
    if (!monto || !tasaOrigen || !tasaDestino) {
      this.resultado = 0;
      return;
    }

    // La API da cuantas unidades de cada moneda equivalen a 1 USD
    // Las tasas son "unidades por 1 USD":
    // monto / tasaOrigen = dolares; dolares * tasaDestino = resultado
    // El resultado queda expresado en la moneda destino
    this.resultado = (monto / tasaOrigen) * tasaDestino;
  }

  // Cuanto vale 1 unidad de la moneda origen en la moneda destino
  get tasaUnitaria(): number {
    const tasaOrigen = this.tasas[this.origen];
    const tasaDestino = this.tasas[this.destino];
    return tasaOrigen && tasaDestino ? tasaDestino / tasaOrigen : 0;
  }

  // Muestra el numero con separadores y dos decimales
  formatear(valor: number): string {
    return new Intl.NumberFormat('es-PY', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(valor);
  }

  // Copia el resultado y muestra un aviso
  async copiar(): Promise<void> {
    const texto = `${this.formatear(this.resultado)} ${this.destino}`;

    // Se intenta copiar al portapapeles
    try {
      await navigator.clipboard.writeText(texto);
      await this.mostrarAviso('Resultado copiado', 'success');
    } catch {
      // Si no se puede copiar, se avisa igual
      await this.mostrarAviso('No se pudo copiar', 'danger');
    }
  }

  // Muestra un aviso corto en la parte de abajo
  private async mostrarAviso(mensaje: string, color: string): Promise<void> {
    const aviso = await this.controlAvisos.create({
      message: mensaje,
      color,
      duration: 1500,
      position: 'bottom',
    });
    await aviso.present();
  }
}
