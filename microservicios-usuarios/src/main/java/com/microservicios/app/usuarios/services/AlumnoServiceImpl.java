package com.microservicios.app.usuarios.services;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.microservicios.app.commons.services.CommonServiceImpl;
import com.microservicios.app.usuarios.client.CursoFeignClient;
import com.microservicios.app.usuarios.models.repository.AlumnoRepository;
import com.microservicios.commons.entity.models.Alumno;

import lombok.RequiredArgsConstructor;


@Service //Componente de servicio, inyectable
@RequiredArgsConstructor
public class AlumnoServiceImpl extends CommonServiceImpl<Alumno, AlumnoRepository> implements AlumnoService {

	@Autowired
	private CursoFeignClient clientCurso;

	@Override
	@Transactional(readOnly = true)
	public List<Alumno> findByNombreOrApellido(String term) {
		
		return repo.findByNombreOrApellido(term);
	}

	@Override
	public Iterable<Alumno> findAllById(Iterable<Long> ids) {
		return repo.findAllById(ids);
	}

	
	/*
	 Usuarios → elimina alumno y notifica a Cursos
     Cursos → limpia relaciones (cursos_alumnos)
	 */
	
	@Override
	public void eliminarCursoAlumnoPorId(Long id) {
		clientCurso.eliminarCursoAlumnoPorId(id);
		
	}

	@Transactional
	@Override
	public void deleteById(Long id) {
		super.deleteById(id);
		this.eliminarCursoAlumnoPorId(id);
	}

	@Override
	@Transactional(readOnly = true)
	public Page<Alumno> findAll(Pageable pageable) {

		return repo.findAllByOrderByIdAsc(pageable);
	}

	@Override
	@Transactional(readOnly = true)
	public Iterable<Alumno> findAll() {

		return repo.findAllByOrderByIdAsc();
	}
	
}

/*
Hereda toda la lógica CRUD genérica definida en CommonServiceImpl
*/
