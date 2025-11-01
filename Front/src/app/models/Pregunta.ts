import { Examen } from "./Examen";


export class Pregunta {
    id?: number;
    texto?: string;
    examen?: Examen; // referencia hacia su examen
}
