> Arquitectura distribuida robusta diseñada para la gestión escalable de exámenes académicos, enfocada en el desacoplamiento de datos y el alto rendimiento.

Este proyecto (AppFinal) es una implementación práctica de una arquitectura de microservicios compleja, orquestando múltiples servicios independientes para manejar el ciclo de vida completo de evaluaciones académicas online.

---

## 🛠️ Stack Tecnológico

Un ecosistema moderno centrado en Java y la nube:

* **Backend Core:** ☕ Java 17 | 🍃 Spring Boot 3
* **Ecosistema Cloud:** ☁️ Spring Cloud (Gateway, Eureka, Feign)
* **Datos:** 🐘 PostgreSQL | 🐬 MySQL | 🍃 MongoDB
* **Infraestructura & Contenedores:** 🐳 Docker
* **Frontend:** 🅰️ Angular (Estructura Monorepo)

---

## 🏗️ Arquitectura y Patrones Clave

El núcleo de este proyecto es demostrar soluciones a problemas complejos de sistemas distribuidos:

### 🔒 Patrón "Database per Service"
Para garantizar la independencia de los servicios y evitar cuellos de botella monolíticos, cada microservicio posee y gestiona su propia base de datos privada. Ningún servicio puede acceder directamente a la base de datos de otro.

### 💾 Estrategia de Persistencia Políglota (SQL + NoSQL)
No existe una "base de datos única para todo". Integré múltiples motores según la naturaleza específica del dato:

* 🧑‍💼 **Microservicio de Usuarios:** Utiliza **PostgreSQL** para una gestión robusta y relacional de identidades y seguridad.
* 📚 **Microservicios de Cursos y Exámenes:** Utilizan **MySQL** para manejar la estructura altamente relacional de mallas curriculares y pruebas.
* 📝 **Microservicio de Respuestas:** Utiliza **MongoDB** (NoSQL) para soportar el alto volumen de escritura y la estructura flexible/documental de las respuestas de los alumnos.

### 🔄 Comunicación entre Servicios
* Se implementó orquestación síncrona (vía REST/Feign) entre los dominios de **Alumnos** y **Cursos** para validaciones críticas en tiempo real (ej. inscripciones).
