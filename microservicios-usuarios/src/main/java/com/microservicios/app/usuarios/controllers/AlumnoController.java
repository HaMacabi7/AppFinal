package com.microservicios.app.usuarios.controllers;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.microservicios.app.commons.controllers.CommonController;
import com.microservicios.app.usuarios.services.AlumnoService;
import com.microservicios.commons.entity.models.Alumno;

import jakarta.validation.Valid;

/*
Este controlador hereda de CommonController,
que ya tiene implementados los métodos genéricos:
listar, crear y eliminar()
solo agregamos la lógica específica para editar alumnos.
*/

@RestController
@RequestMapping("/api/alumnos")
public class AlumnoController extends CommonController<Alumno, AlumnoService> {

	//Recibe petición de cursos
	@GetMapping("/alumnos-por-curso")
	public ResponseEntity<?> obtenerAlumnosPorCurso(@RequestParam List<Long> ids){
		//Devuelve lista objetos Alumno
		return ResponseEntity.ok(service.findAllById(ids));
	}
	
	
	@GetMapping("/uploads/img/{id}")
	public ResponseEntity<?> verFoto(@PathVariable Long id) {
		Optional<Alumno> opt = service.findById(id);
		if (opt.isEmpty() || opt.get().getFoto() == null) {
			return ResponseEntity.notFound().build();
		}
		
		ByteArrayResource imagen = new ByteArrayResource(opt.get().getFoto());
		
		//Devuelve foto en JPEG
		return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG).body(imagen);

	}

	@PutMapping("/{id}")
	public ResponseEntity<?> editar(@Valid @RequestBody Alumno alumno, BindingResult result, @PathVariable Long id) {

		if (result.hasErrors()) {
			return this.validar(result);
		}

		Optional<Alumno> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}

		Alumno alumnoDb = opt.orElseThrow(); // Obtener alu encontrado
		// Pasar datos del request
		alumnoDb.setNombre(alumno.getNombre());
		alumnoDb.setApellido(alumno.getApellido());
		alumnoDb.setEmail(alumno.getEmail());
		// Retorna alu editado
		return ResponseEntity.status(HttpStatus.CREATED).body(service.save(alumnoDb));

	}

	@GetMapping("/filtrar/{term}")
	public ResponseEntity<?> filtrar(@PathVariable String term) {
		return ResponseEntity.ok(service.findByNombreOrApellido(term));
	}

	@PostMapping("/crear-con-foto")
	public ResponseEntity<?> crearConFoto(@Valid Alumno alumno, BindingResult result,
			@RequestParam MultipartFile archivo) throws IOException {
		if (!archivo.isEmpty()) {
			alumno.setFoto(archivo.getBytes());
		}
		return super.crear(alumno, result);
	}

	@PutMapping("/editar-con-foto/{id}")
	public ResponseEntity<?> editarConFoto(@Valid @PathVariable Long id, Alumno alumno, BindingResult result,
			@RequestParam MultipartFile archivo) throws IOException {

		if (result.hasErrors()) {
			return this.validar(result);
		}

		Optional<Alumno> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}

		Alumno alumnoDb = opt.orElseThrow(); // Obtener alu encontrado
		// Pasar datos del request
		alumnoDb.setNombre(alumno.getNombre());
		alumnoDb.setApellido(alumno.getApellido());
		alumnoDb.setEmail(alumno.getEmail());

		if (!archivo.isEmpty()) {
			alumnoDb.setFoto(archivo.getBytes());
		}

		// Retorna alu editado
		return ResponseEntity.status(HttpStatus.CREATED).body(service.save(alumnoDb));

	}

}
