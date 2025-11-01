export class Asignatura {
    id?: number;
    nombre?: string;
    padre?: Asignatura; //relación jerárquica
    hijos?: Asignatura[] = []; //hijos por defecto como arreglo vacío
}
