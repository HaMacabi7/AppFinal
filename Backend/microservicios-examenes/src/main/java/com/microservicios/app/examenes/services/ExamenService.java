package com.microservicios.app.examenes.services;

import java.util.List;

import com.microservicios.app.commons.services.CommonService;
import com.microservicios.commons.examenes.models.entity.Asignatura;
import com.microservicios.commons.examenes.models.entity.Examen;

public interface ExamenService extends CommonService<Examen> {
	
	public List<Examen> findByNombre(String term);
	
	public List<Asignatura> findAllAsignaturas();
	
	Iterable<Long> findExamenesIdsConRespuestaByPreguntaIds(Iterable<Long> preguntaIds);

}
