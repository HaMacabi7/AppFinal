package com.microservicios.app.cursos.models.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Setter
@Getter
@Entity
@Table(name = "cursos_alumnos")
public class CursoAlumno {
	
	//Clave primaria para tabla intermedia
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	
	//Guarda ID alumno que proviene de Usuarios (PostgreSQL)
	@Column(name="alumno_id", unique = true)
	private Long alumnoId;
	
	@JsonIgnoreProperties(value = {"cursoAlumnos"})
	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name="curso_id")
	private Curso curso;

	@Override
	public boolean equals(Object obj) {
		// Si objeto comparado es el mismo, devuelve true
		if(this == obj) {
			return true;
		}
		
		if(!(obj instanceof CursoAlumno)) {
			return false;
		}
		
		  //Convertimos objeto recibido al tipo actual
		CursoAlumno a = (CursoAlumno) obj;
		 //Comparamos IDs de alumno: si son iguales, es el mismo alumno
		return this.alumnoId !=null && this.alumnoId.equals(a.getAlumnoId());
	}
	
}

/*
Relación N:1 -> Muchos CursoAlumno pertenecen a un Curso.
La anotación @JoinColumn crea FK curso_id que referencia a tabla "cursos".
@JsonIgnoreProperties evita ciclos infinitos al serializar JSON (Curso → CursoAlumno → Curso → ...).
LAZY evita cargar datos del curso hasta que se necesiten.
*/