package com.microservicios.commons.entity.models;

import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;


@Entity
@Table(name = "alumnos")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Alumno {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@NotEmpty
	private String nombre;
	
	@NotEmpty
	private String apellido;

	@NotEmpty
	@Email
	@Column(unique = true, length = 120)
	private String email;

	@CreationTimestamp
	@Column(name = "create_at", columnDefinition = "TIMESTAMP")
	private LocalDateTime createAt;
	
	@Lob
	@JsonIgnore
	private byte[] foto;
	
	//devolviendo hash único de alu
	public Integer getFotoHashCode() {
		return (this.foto != null) ? this.foto.hashCode() : null;
	}
	

	//Dos alumnos sean iguales si tienen mismo id
	@Override
	public boolean equals(Object obj) {
		if(this == obj) {
			return true;
		}
		
		if(!(obj instanceof Alumno)) {
			return false;
		}
		
		//Obj casteado Alumno para acceder atributos
		Alumno a = (Alumno) obj;
		//Si ids son iguales son el mismo alumno
		return this.id !=null && this.id.equals(a.getId());
	}
	
}
