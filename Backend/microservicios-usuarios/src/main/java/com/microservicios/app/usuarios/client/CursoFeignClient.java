package com.microservicios.app.usuarios.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name="microservicios-cursos")
public interface CursoFeignClient {
	
	//Usuarios envia petición DELETE a Cursos
	@DeleteMapping("/api/cursos/eliminar-alumno/{id}")
	void eliminarCursoAlumnoPorId(@PathVariable Long id);
}
