import { Alumno } from "./Alumno";
import { Pregunta } from "./Pregunta";


export class Respuesta {
    id?: string; // MongoDB → _id es string
    texto?: string;
    alumno?: Alumno;
    pregunta?: Pregunta;
    
}
