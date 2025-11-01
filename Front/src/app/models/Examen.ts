import { Asignatura } from "./Asignatura";
import { Generic } from "./generic";
import { Pregunta } from "./Pregunta";

export class Examen implements Generic {
    id?: number;
    nombre?: string;
    createAt?: string;
    preguntas?: Pregunta[] = []; // 1..N
    asignaturaPadre?: Asignatura; //
    asignaturaHija?: Asignatura; // 
    respondido?: boolean //flag
}
