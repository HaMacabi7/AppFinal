package com.microservicios.app.cursos.clients;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.microservicios.commons.entity.models.Alumno;

@FeignClient(name="microservicios-usuarios")
public interface AlumnoFeignClient {
	
	//Solicita listaa lumnos a servicio usuarios
	@GetMapping("api/alumnos/alumnos-por-curso")
	public Iterable<Alumno> obtenerAlumnosPorCurso(@RequestParam List<Long> ids);

}

