
import { Routes } from '@angular/router';
import { Alumnos } from './components/alumnos/alumnos';
import { Cursos } from './components/cursos/cursos';
import { Examenes } from './components/examenes/examenes';
import { AlumnosForm } from './components/alumnos/alumnos-form';
import { CursoForm } from './components/cursos/curso-form';
import { ExamenForm } from './components/examenes/examen-form';
import { AsignarAlumnos } from './components/cursos/asignar-alumnos';
import { AsignarExamenes } from './components/cursos/asignar-examenes';
import { ResponderExamen } from './components/alumnos/responder-examen';
import { authGuard } from './components/guards/authGuard';
import { Login } from './components/login/login';
import { MainLayoutComponent } from './layout/main-layout';


export const routes: Routes = [
  { path: 'login', component: Login },
  // { path: 'registro', component: RegistroComponent }, // (crearLo)

  {
    path: '', // La ruta raíz (que ya no es 'login')
    component: MainLayoutComponent,
    canActivate: [authGuard], // <-- Protege todo lo que está adentro
    children: [
      { path: '', redirectTo: 'alumnos', pathMatch: 'full' }, // Redirige a cursos al loguear
      { path: 'alumnos', component: Alumnos },
      { path: 'alumnos/form', component: AlumnosForm },
      { path: 'alumnos/form/:id', component: AlumnosForm },
      { path: 'alumnos/responder-examen/:id', component: ResponderExamen },
      { path: 'cursos', component: Cursos },
      { path: 'cursos/form', component: CursoForm },
      { path: 'cursos/form/:id', component: CursoForm },
      { path: 'examenes', component: Examenes },
      { path: 'examenes/form', component: ExamenForm },
      { path: 'examenes/form/:id', component: ExamenForm },
      { path: 'cursos/asignar-alumnos/:id', component: AsignarAlumnos },
      { path: 'cursos/asignar-examenes/:id', component: AsignarExamenes },
    ],
  },

  { path: '**', redirectTo: 'login' },
];
