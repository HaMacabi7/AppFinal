package com.microservicios.app.commons.services;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;


/*
Implementación genércia de contrato
E → Entidad.
R → Repositorio que maneja entidad (hereda de CrudRepository<E, Long>)
*/

public class CommonServiceImpl<E, R extends JpaRepository<E, Long>> implements CommonService<E> {
	
	@Autowired
	protected R repo; //Para usar en clases hijas

	@Transactional(readOnly = true)
	@Override
	public Page<E> findAll(Pageable pageable) {
		return repo.findAll(pageable);
	}

	@Transactional(readOnly = true)
	@Override
	public Optional<E> findById(Long id) {
		 return repo.findById(id);
	}

	@Transactional
	@Override
	public E save(E entity) {
		return repo.save(entity);
	}

	@Transactional
	@Override
	public void deleteById(Long id) {
		repo.deleteById(id);
		
	}

	@Override
	public Iterable<E> findAll() {
		return repo.findAll();
	}

}
