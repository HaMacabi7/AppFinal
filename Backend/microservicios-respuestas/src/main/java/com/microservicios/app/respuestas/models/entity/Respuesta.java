package com.microservicios.app.respuestas.models.entity;

import org.springframework.data.annotation.Id;
//import org.springframework.data.annotation.Transient;
import org.springframework.data.mongodb.core.mapping.Document;

import com.microservicios.commons.entity.models.Alumno;
import com.microservicios.commons.examenes.models.entity.Pregunta;


import lombok.Getter;
import lombok.Setter;

//Clase representa documentos dentro de colección respuestas en MongoDB	

@Getter
@Setter
@Document(collection = "respuestas")
public class Respuesta {
	
	@Id
	private String id;
	
	private String texto;
	
	//@Transient //no se guarda en BD, pero si en memoria
	private Alumno alumno;
	private Long alumnoId;
	
	//@Transient
	private Pregunta pregunta;
	private Long preguntaId;

}
