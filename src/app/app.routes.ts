
import { Routes } from '@angular/router';

import { RegistroPlato } from './components/registro-plato/registro-plato';
import { RegistroPlatoMaterial } from './components/registro-plato-material/registro-plato-material';
import { RegistroProducto } from './components/registro-producto/registro-producto';
import { RegistroDocente } from './components/registro-docente/registro-docente';
import { ListaRevista } from './components/lista-revista/lista-revista';
import { ListaRevistaMaterial } from './components/lista-revista-material/lista-revista-material';
import { ConsultaDinamicaProveedor } from './components/consulta-dinamica-proveedor/consulta-dinamica-proveedor';
import { LoginComponent } from './auth/login.component';
import { RegistroOpcion } from './components/registro-opcion/registro-opcion';
import { RegistroRol } from './components/registro-rol/registro-rol';
import { RegistroUsuario } from './components/registro-usuario/registro-usuario';
import { CrudProveedor } from './components/crud-proveedor/crud-proveedor';
import { TransaccionCompras } from './components/transaccion-compras/transaccion-compras';
import { ReporteProveedorTabla } from './components/reporte-proveedor-tabla/reporte-proveedor-tabla';
import { ReporteProveedor } from './components/reporte-proveedor/reporte-proveedor';

// COMPONENTES ALMACEN
import { RegistroAlmacen } from './components/registro-almacen/registro-almacen';
import { ConsultaAlmacen } from './components/consulta-almacen/consulta-almacen';
import { ReporteAlmacen } from './components/reporte-almacen/reporte-almacen';

export const routes: Routes = [

  // Login
  { path: '', component: LoginComponent },
  { path: 'login', component: LoginComponent },

  // Tabla primaria
  { path: 'registroPlatoBoostrap', component: RegistroPlato },
  { path: 'registroPlatoMaterial', component: RegistroPlatoMaterial },

  // Registros
  { path: 'registroProducto', component: RegistroProducto },
  { path: 'registroDocente', component: RegistroDocente },

  // Listados
  { path: 'listaRevistaV1', component: ListaRevista },
  { path: 'listaRevistaV2', component: ListaRevistaMaterial },

  // Consultas
  { path: 'consultaProveedor', component: ConsultaDinamicaProveedor },

  // Seguridad
  { path: 'registroOpcion', component: RegistroOpcion },
  { path: 'registroRol', component: RegistroRol },
  { path: 'registroUsuario', component: RegistroUsuario },

  // CRUD
  { path: 'crudProveedor', component: CrudProveedor },

  // Transacciones
  { path: 'transaccionCompras', component: TransaccionCompras },

  // Reportes
  { path: 'reporteProveedor', component: ReporteProveedor },
  { path: 'reporteProveedorTabla', component: ReporteProveedorTabla },

  // ALMACEN
  { path: 'registroAlmacen', component: RegistroAlmacen },
  { path: 'consultaAlmacen', component: ConsultaAlmacen },
  { path: 'reporteAlmacen', component: ReporteAlmacen }

];
