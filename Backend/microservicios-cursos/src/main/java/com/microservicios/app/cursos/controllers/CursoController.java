package com.microservicios.app.cursos.controllers;


import java.util.List;

import java.util.Optional;
import java.util.stream.Collectors;


import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.microservicios.app.commons.controllers.CommonController;
import com.microservicios.app.cursos.models.entity.Curso;
import com.microservicios.app.cursos.models.entity.CursoAlumno;
import com.microservicios.app.cursos.services.CursoService;
import com.microservicios.commons.entity.models.Alumno;
import com.microservicios.commons.examenes.models.entity.Examen;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/cursos")
public class CursoController extends CommonController<Curso, CursoService> {

	/*
	@Value("${config.balanceador.test}")
	private String balanceadorTest;
	
	
	@GetMapping("/balanceador-test")
	public ResponseEntity<?> balanceadorTest() {
		Map<String, Object> response = new HashMap<String, Object>();
		response.put("balanceador", balanceadorTest);
		response.put("cursos", service.findAll());
		return ResponseEntity.ok(response);
	}
	*/
	
	
	//elimina vínculo entre alumno y curso en tabla intermedia
	@DeleteMapping("/eliminar-alumno/{id}") 
	public ResponseEntity<?> eliminarCursoAlumnoPorId(@PathVariable Long id) {
		service.eliminarCursoAlumnoPorId(id);
		return ResponseEntity.noContent().build();
	}
	
	
	@Override
	@GetMapping
	public ResponseEntity<?> listar() {
		//Obtiene cursos; por cada curso recorre su lista CursoAlumno
		List<Curso> cursos = ((List<Curso>) service.findAll()).stream().map(c -> {
			c.getCursoAlumnos().forEach(ca-> { //recorre cada obj CursoAlumno
				Alumno alumno = new Alumno(); //Crea nuevo alu
				alumno.setId(ca.getAlumnoId()); //le asigna el id que viene de CursoAlumno
				c.addAlumno(alumno); //Agrega alu a lista de alumnos del curso
			});
			return c; //retorna lista cursos con una lista de alumnos (solo sus ids)
		}).collect(Collectors.toList()); //map transforma cursos en una lista
		
		return ResponseEntity.ok().body(cursos);

	}
	
	@Override
	@GetMapping("/pagina")
	public ResponseEntity<?> listar(Pageable pageable) {
		// Retorna al cuerpo la ista obtenida del servicio
		Page<Curso> cursos = service.findAll(pageable).map(curso -> {
			curso.getCursoAlumnos().forEach(ca-> { //recorre cada obj CursoAlumno
				Alumno alumno = new Alumno(); //Crea nuevo alu
				alumno.setId(ca.getAlumnoId()); //le asigna el id que viene de CursoAlumno
				curso.addAlumno(alumno); //Agrega alu a lista de alumnos del curso
			});
			return curso; //retorna lista cursos con una lista de alumnos (solo sus ids)
		});
		return ResponseEntity.ok().body(cursos);

	}
	
	
	@Override
	@GetMapping("/{id}")
	public ResponseEntity<?> ver(@PathVariable Long id) {
		//Busca Curso en el servicio (MYSQL)
		Optional<Curso> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		
		Curso curso = opt.orElseThrow(); //Obtengo curso
		if(curso.getCursoAlumnos().isEmpty() == false) {
			//Recorre CursoAlumnos y obtiene los IDs (los guarda en lista)
			List<Long> ids = curso.getCursoAlumnos().stream().map(ca -> ca.getAlumnoId())
					.collect(Collectors.toList());
			
			//Llama a Usuarios (Alumnos en POSTGRES con Feign) y le envía IDs y retorna datos de alumnos
			List<Alumno> alumnos = (List<Alumno>) service.obtenerAlumnosPorCurso(ids);
			curso.setAlumnos(alumnos);
		}

		//Retorna curso completo y sus alumnos
		return ResponseEntity.ok().body(curso);
	}
	
	
	@PutMapping("/{id}")
	public ResponseEntity<?> editar(@Valid @PathVariable Long id, @RequestBody Curso curso, BindingResult result) {
		
		if(result.hasErrors()) {
			return this.validar(result);
		}
		
		Optional<Curso> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}

		Curso cursoDb = opt.orElseThrow(); // Obtener curso encontrado
		// Pasar datos del request
		cursoDb.setNombre(curso.getNombre());

		// Retorna curso editado
		return ResponseEntity.status(HttpStatus.CREATED).body(service.save(cursoDb));

	}
	
	@PutMapping("/{id}/asignar-alumnos")
	public ResponseEntity<?> asignarAlumnos(@RequestBody List<Alumno> alumnos, @PathVariable Long id ) {
		Optional<Curso> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		Curso cursoDb = opt.orElseThrow(); // Obtener curso encontrado
		alumnos.forEach(a -> { //Por Cada alumno agrega id, curso en lista CursoAlumno
			CursoAlumno cursoAlumno = new CursoAlumno();
			cursoAlumno.setAlumnoId(a.getId());
			cursoAlumno.setCurso(cursoDb);
			cursoDb.addCursoAlumno(cursoAlumno);
		});
		
		// Retorna curso editado (con los alumnos id asignados)
		return ResponseEntity.status(HttpStatus.CREATED).body(service.save(cursoDb));
		
	}
	
	@PutMapping("/{id}/eliminar-alumno")
	public ResponseEntity<?> eliminarAlumno(@RequestBody Alumno alumno, @PathVariable Long id ) {
		Optional<Curso> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		Curso cursoDb = opt.orElseThrow(); // Obtener curso encontrado
		CursoAlumno cursoAlumno = new CursoAlumno();
		cursoAlumno.setAlumnoId(alumno.getId()); //Le pasamos id
		cursoDb.removeCursoAlumno(cursoAlumno); //y lo remueve de lista
		
		// Retorna curso editado (con alumno id removido)
		return ResponseEntity.status(HttpStatus.CREATED).body(service.save(cursoDb));
		
	}
	
	@GetMapping("alumno/{id}")
	public ResponseEntity<?> buscarAlumnoId(@PathVariable Long id ){
		//Obtener curso de alumno según ID
		Curso curso = service.findCursoByAlumnoId(id);
		if (curso != null) {
			List<Long> examenesIds = (List<Long>) service.obtenerExamenesIdsConRespuestasAlumno(id);
			if (examenesIds != null && examenesIds.size() > 0) {
				List<Examen> examenes = curso.getExamenes().stream().map(examen -> {
					if (examenesIds.contains(examen.getId())) {
						examen.setRespondido(true);
					}
					return examen;
				}).collect(Collectors.toList());

				curso.setExamenes(examenes);
			}
		}
		return ResponseEntity.ok(curso);
	}
	
	
	@PutMapping("/{id}/asignar-examenes")
	public ResponseEntity<?> asignarExamenes(@RequestBody List<Examen> examens, @PathVariable Long id ) {
		Optional<Curso> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		Curso cursoDb = opt.orElseThrow(); // Obtener curso encontrado
		examens.forEach(e -> { //Cada examen lo agrego a lista
			cursoDb.addExamen(e);
		});
		
		// Retorna curso editado (con los examenes asignados)
		return ResponseEntity.status(HttpStatus.CREATED).body(service.save(cursoDb));
		
	}
	
	@PutMapping("/{id}/eliminar-examen")
	public ResponseEntity<?> eliminarExamen(@RequestBody Examen examen, @PathVariable Long id ) {
		Optional<Curso> opt = service.findById(id);
		if (opt.isEmpty()) {
			return ResponseEntity.notFound().build();
		}
		Curso cursoDb = opt.orElseThrow(); // Obtener curso encontrado
		cursoDb.removeExamen(examen); //remueve examen de lista
		
		// Retorna curso editado (con examen removido)
		return ResponseEntity.status(HttpStatus.CREATED).body(service.save(cursoDb));
		
	}
	
}
