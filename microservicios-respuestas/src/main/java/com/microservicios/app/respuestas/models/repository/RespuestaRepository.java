package com.microservicios.app.respuestas.models.repository;


import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import com.microservicios.app.respuestas.models.entity.Respuesta;

public interface RespuestaRepository extends MongoRepository<Respuesta, String> {

	/*PARA JPA
	//Devuelve respuestas de un alumno sobre un examen especifico
	@Query("""
		       select r from Respuesta r
		       join fetch r.pregunta p
		       join fetch p.examen e
		       where r.alumnoId = ?1 and e.id = ?2
		       """)
	Iterable<Respuesta> findRespuestaByAlumnoByExamen(Long alumnoId, Long examenId);
	
	//Devuelve IDs exámenes que un alumno respondió
	@Query("""
		       select e.id from Respuesta r
		       join r.pregunta p
		       join p.examen e
		       where r.alumnoId = ?1
		       group by e.id
		       """)
	Iterable<Long> findExamenesIdsConRespuestaByAlumno(Long alumnoId);
	*/
	
	//PARA MONGO DB
	//Busca respuestas alumno cuyas preguntas estan dentro de lista IDs
	@Query("{'alumnoId':?0, 'preguntaId': { $in: ?1} }")
	Iterable<Respuesta> findRespuestaByAlumnoByPreguntaIds(Long alumnoId, Iterable<Long> preguntaIds);
	
	//Busca todas las respuestas de un alumno
	@Query("{'alumnoId': ?0}")
	Iterable<Respuesta> findByAlumnoId(Long alumnoId);
	
	
	//Devuelve respuestas de un alumno sobre un examen especifico
	@Query("{'alumnoId': ?0, 'pregunta.examen.id': ?1}")
	Iterable<Respuesta> findRespuestaByAlumnoByExamen(Long alumnoId, Long examenId);
	
	// Devuelve IDs exámenes respondidos por alumno
	@Query(value = "{'alumnoId': ?0}", fields = "{'pregunta.examen.id': 1}")
	Iterable<Respuesta> findExamenesIdsConRespuestaByAlumno(Long alumnoId);
		
	

}
