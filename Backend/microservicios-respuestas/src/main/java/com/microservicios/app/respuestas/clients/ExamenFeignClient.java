package com.microservicios.app.respuestas.clients;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

import com.microservicios.commons.examenes.models.entity.Examen;

//llamada al microservicio exámenes
@FeignClient(name="microservicios-examenes")
public interface ExamenFeignClient {
	
	//Obtener Examen completo por id (incluye lista preguntas)
	@GetMapping("/api/examenes/{id}")
	public Examen obtenerExamenPorId(@PathVariable Long id);
	
	//Obtiene los IDs de exámenes que contienen las preguntas respondidas
	@GetMapping("/api/examenes/respondidos-por-preguntas")
	public List<Long> obtenerExamenesIdsPorPreguntasRespondidas(@RequestParam  List<Long> preguntaIds);
}
