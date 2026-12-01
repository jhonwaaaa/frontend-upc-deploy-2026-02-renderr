
import { Datacatalogo } from './datacatalogo';

export interface Almacen {
  idAlmacen?: number;
  ubicacionAlmacen: Datacatalogo;
  tipoAlmacen: Datacatalogo;
  nombre: string;
  ubicacion: string;
  capacidadM3: number | null;
  estado: string;
}
