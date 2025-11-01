package com.microservicios.app.commons.controllers;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
//import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import com.microservicios.app.commons.services.CommonService;

import jakarta.validation.Valid;

//Controlador genérico con dos parámetros:
// E = la entidad (Alumno, Curso, etc.)
// S = el servicio que maneja esa entidad, extiende de CommonService<E>

//@CrossOrigin({"http://localhost:4200"})
public class CommonController<E, S extends CommonService<E>> {

	//El servicio es inyectado en controladores hijos
	@Autowired
	protected S service;

	@GetMapping
	public ResponseEntity<?> listar() {
		// Retorna al cuerpo la ista obtenida del servicio
		return ResponseEntity.ok().body(service.findAll());

	}
	
	@GetMapping("/pagina")
	public ResponseEntity<?> listar(Pageable pageable) {
		// Retorna al cuerpo la ista obtenida del servicio
		return ResponseEntity.ok().body(service.findAll(pageable));

	}
	

	@GetMapping("/{id}")
	public ResponseEntity<?> ver(@PathVariable Long id) {
		Optional<E> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}

		return ResponseEntity.ok(opt.orElseThrow());

	}

	@PostMapping
	public ResponseEntity<?> crear(@Valid @RequestBody E entity, BindingResult result) {
		if(result.hasErrors()) {
			return this.validar(result);
		}
		E entityDb = service.save(entity);
		// Retorna entity guardada
		return ResponseEntity.status(HttpStatus.CREATED).body(entityDb);
	}


	@DeleteMapping("/{id}")
	public ResponseEntity<?> eliminar(@PathVariable Long id) {
		// Busca alumno
		Optional<E> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}

		// Lo elimina sin retorno
		service.deleteById(id);
		return ResponseEntity.noContent().build();
	}
	
	protected ResponseEntity<?> validar(BindingResult result) {
		Map<String, Object> errores = new HashMap<>();
		result.getFieldErrors().forEach(err -> {
			errores.put(err.getField(), " El campo " + err.getField() + " " + err.getDefaultMessage());
		});
		
		return ResponseEntity.badRequest().body(errores);
		
	}
}
