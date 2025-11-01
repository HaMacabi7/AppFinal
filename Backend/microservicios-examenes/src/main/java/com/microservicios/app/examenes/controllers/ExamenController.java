package com.microservicios.app.examenes.controllers;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.microservicios.app.commons.controllers.CommonController;
import com.microservicios.app.examenes.services.ExamenService;
import com.microservicios.commons.examenes.models.entity.Examen;
import com.microservicios.commons.examenes.models.entity.Pregunta;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/examenes")
public class ExamenController extends CommonController<Examen, ExamenService> {

	@GetMapping("/respondidos-por-preguntas")
	public ResponseEntity<?> obtenerExamenesIdsPorPreguntasRespondidas(@RequestParam  List<Long> preguntaIds) {
		//Retorna ids examenes que contienen esas preguntas
		return ResponseEntity.ok().body(service.findExamenesIdsConRespuestaByPreguntaIds(preguntaIds));
	}
	
	
	@PutMapping("/{id}")
	public ResponseEntity<?> editar(@Valid @RequestBody Examen examen, BindingResult result, @PathVariable Long id) {
		
		if(result.hasErrors()) {
			return this.validar(result);
		}
		
		// Busca examen
		Optional<Examen> op = service.findById(id);

		// Si no existe
		if (!op.isPresent()) {
			return ResponseEntity.notFound().build();
		}

		// Edita nombre
		Examen examenDb = op.get();
		examenDb.setNombre(examen.getNombre());

		// Si body no trae pregs crea list vacía, sino las obtengo
		List<Pregunta> nuevas = examen.getPreguntas() == null ? new ArrayList<>() : examen.getPreguntas();

		// comparar pregs (bd y body)
		List<Pregunta> aEliminar = examenDb.getPreguntas().stream().filter(pdb -> !nuevas.contains(pdb)).toList(); // guardo
																													// pregs
																													// filtradas
		// Eliminar de lista original
		aEliminar.forEach(examenDb::removePregunta);

		// Agrega/actualiza preguntas del body
		examenDb.setPreguntas(examen.getPreguntas());
		examenDb.setAsignaturaHija(examen.getAsignaturaHija());
		examenDb.setAsignaturaPadre(examen.getAsignaturaPadre());

		// Guardar cambios
		return ResponseEntity.status(HttpStatus.CREATED).body(service.save(examenDb));

	}

	@GetMapping("/filtrar/{term}")
	public ResponseEntity<?> filtrar(@PathVariable String term) {
		return ResponseEntity.ok(service.findByNombre(term));

	}
	
	@GetMapping("/asignaturas")
	public ResponseEntity<?> listarAsignaturas(){
		return ResponseEntity.ok(service.findAllAsignaturas());

	}

}
