package com.microservicios.app.examenes.services;


import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.microservicios.app.commons.services.CommonServiceImpl;
import com.microservicios.app.examenes.models.repository.AsignaturaRepository;
import com.microservicios.app.examenes.models.repository.ExamenRepository;
import com.microservicios.commons.examenes.models.entity.Asignatura;
import com.microservicios.commons.examenes.models.entity.Examen;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class ExamenServiceImpl extends CommonServiceImpl<Examen, ExamenRepository> implements ExamenService {
	
	private final AsignaturaRepository asignaturaRepository;

	@Override
	@Transactional(readOnly = true)
	public List<Examen> findByNombre(String term) {
		return repo.findByNombre(term);
	}

	@Override
	@Transactional(readOnly = true)
	public List<Asignatura> findAllAsignaturas() {
		return asignaturaRepository.findAll();
	}

	@Override
	@Transactional(readOnly = true)
	public Iterable<Long> findExamenesIdsConRespuestaByPreguntaIds(Iterable<Long> preguntaIds) {
		return repo.findExamenesIdsConRespuestaByPreguntaIds(preguntaIds);
	}

}
