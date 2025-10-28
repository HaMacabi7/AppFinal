package com.microservicios.app.commons.services;

import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;


//Interfaz genérica (Se puede usar con cualquier entidad)
public interface CommonService<E> {
	
	//Métodos genéricos para cualquier clase
	 Iterable<E> findAll(); 
	 Page<E> findAll(Pageable pageable);
	 Optional<E> findById(Long id);
	 E save(E entity);
	 void deleteById(Long id);

}
