import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
// Servicio que guarda y consulta los codigos de monedas favoritas
export class ServicioFavoritos {
    // Clave con la que se guardan los favoritos en el almacenamiento del navegador
    // Se usa una constante para no repetir el texto y evitar errores de tipeo
    private readonly claveAlmacenamiento = 'monedas-favoritas';

    // Se ejecuta cuando el servicio se crea por primera vez
    // Lee los favoritos guardados y los deja listos en memoria
    private leer(): string[] {
        try {
            // localStorage solo guarda texto
            // getItem devuelve ese texto o null si todavia no hay nada guardado
            const guardado = localStorage.getItem(this.claveAlmacenamiento);

            // Si hay texto guardado, JSON.parse lo convierte en un arreglo
            // Si no hay nada, se devuelve un arreglo vacio
            // El "as string[]" solo le dice a TypeScript que forma tiene
            // no valida el contenido en tiempo de ejecucion
            return guardado ? (JSON.parse(guardado) as string[]) : [];
        }
        catch {
            // Si el texto guardado esta corrupto o el navegador bloquea
            // localStorage, se devuelve un arreglo vacio para que la app
            // no se rompa al iniciar
            return [];
        }
    }

        // Devuelve una copia para que la pagina no modifique el arreglo interno
        listar(): string[] {
            return [...this.codigos];
        }

        // Indica si un codigo ya esta guardado como favorito
        tiene(codigo: string): boolean {
            return this.codigos.includes(codigo);
        }

        // Agrega el codigo si no esta; si ya esta, lo quita
        alternar(codigo: string): void {
            // Si ya esta, filter devuelve una lista nueva sin ese codigo
            // Si no esta, el spread crea una lista nueva con el codigo al final
            this.codigos = this.tiene(codigo) ? this.codigos.filter((guardado) => guardado !== codigo)
                : [...this.codigos, codigo];
                // Guarda el cambio en localStorage
                this.guardar();
        }

        // Elimina el codigo de la lista y guarda el cambio
        quitar (codigo: string): void {
            this.codigos = this.codigos.filter((guardado) => guardado !== codigo);
            this.guardar();
        }

    // Convierte el arreglo a texto JSON y lo guarda en localStorage
    private guardar(): void {
        localStorage.setItem(this.claveAlmacenamiento, JSON.stringify(this.codigos));
    }   


    // Lee los favoritos guardados y los carga en la propiedad codigos
    // Luego los metodos trabajan sobre este arreglo en memoria
    private codigos: string[] = this.leer();


}
