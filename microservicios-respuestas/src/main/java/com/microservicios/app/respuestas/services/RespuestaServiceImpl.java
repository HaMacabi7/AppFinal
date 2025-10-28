package com.microservicios.app.respuestas.services;

//import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

//import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;


//import com.microservicios.app.respuestas.clients.ExamenFeignClient;
import com.microservicios.app.respuestas.models.entity.Respuesta;
import com.microservicios.app.respuestas.models.repository.RespuestaRepository;
//import com.microservicios.commons.examenes.models.entity.Examen;
//import com.microservicios.commons.examenes.models.entity.Pregunta;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class RespuestaServiceImpl implements RespuestaService {
	
	private final RespuestaRepository repository;
	
	//@Autowired
	//private ExamenFeignClient examenClient;

	@Override
	public Iterable<Respuesta> saveAll(Iterable<Respuesta> respuestas) {
		
		return repository.saveAll(respuestas);
	}

	
	
	@Override
	public Iterable<Respuesta> findRespuestaByAlumnoByExamen(Long alumnoId, Long examenId) {
		/*
		//Trae examen (y preguntas) desde servicio exámenes
		Examen examen = examenClient.obtenerExamenPorId(examenId);
		
		//Obtiene IDs preguntas de ese examen
		List<Pregunta> preguntas = examen.getPreguntas();
		List<Long> preguntaIds = preguntas.stream().map(p -> p.getId()).collect(Collectors.toList());
		
		//Consulta Mongo: respuestas alumno y le da preguntaId Y preguntaIds ($in)
		List<Respuesta> respuestas = (List<Respuesta>) repository.findRespuestaByAlumnoByPreguntaIds(alumnoId, preguntaIds);
		
	    //A cada respuesta enriquece con obj Pregunta completo (para el JSON)
		respuestas = respuestas.stream().map(r -> {
			preguntas.forEach(p -> {
				if(p.getId() == r.getPreguntaId()) {
					r.setPregunta(p);
				}
			});
			return r;
		}).collect(Collectors.toList());
		*/
		
		//Consulta Mongo: respuestas alumno y le da preguntaId Y preguntaIds ($in)
		List<Respuesta> respuestas = (List<Respuesta>) repository.findRespuestaByAlumnoByExamen(alumnoId, examenId);
		return respuestas;
	}

	@Override
	public Iterable<Long> findExamenesIdsConRespuestaByAlumno(Long alumnoId) {
		/*
		//Buscar respuestas alumno en Mongo
		List<Respuesta> respuestasAlumno = (List<Respuesta>) repository.findByAlumnoId(alumnoId);
		List<Long> examenIds = Collections.emptyList();
		
		 //Si alumno tiene respuestas
		if (respuestasAlumno.size() > 0) {
			
			 //Extraer preguntaId de respuestas
			List<Long> preguntaIds = respuestasAlumno.stream().map(r -> r.getPreguntaId()).collect(Collectors.toList());
			
			//Llama a Exámenes para saber a qué exámenes pertenecen esas preguntas
			examenIds = examenClient.obtenerExamenesIdsPorPreguntasRespondidas(preguntaIds);
		}
		*/
		
		//Buscar respuestas alumno en Mongo
		List<Respuesta> respuestasAlumno = (List<Respuesta>) repository.findExamenesIdsConRespuestaByAlumno(alumnoId);
		List<Long> examenIds = respuestasAlumno
				.stream()
				.map(r -> r.getPregunta().getExamen().getId())  //Navega dentro documento
				.distinct() // Evita duplicados
				.collect(Collectors.toList());
		
		return examenIds;
	}

	@Override
	public Iterable<Respuesta> findByAlumnoId(Long alumnoId) {
		return repository.findByAlumnoId(alumnoId);
	}

}
