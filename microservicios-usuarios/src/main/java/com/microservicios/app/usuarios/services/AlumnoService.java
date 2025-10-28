package com.microservicios.app.usuarios.services;

import java.util.List;

import com.microservicios.app.commons.services.CommonService;
import com.microservicios.commons.entity.models.Alumno;

public interface AlumnoService extends CommonService<Alumno> {
	
	//Metodo personal para filtrar
	public List<Alumno> findByNombreOrApellido(String term);
	
	//Retorna alumnos a partir de sus Ids (Cursos --> Alumnos)
	Iterable<Alumno> findAllById(Iterable<Long> ids);
	
	void eliminarCursoAlumnoPorId(Long id);
	
}

/*
//AlumnoService es la interfaz de servicio concreta para  Alumno
//Se apoya en CommonService (genérico) para no duplicar código
*/