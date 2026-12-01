
import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';

import Swal from 'sweetalert2';

import { Almacen } from '../../models/almacen';
import { Datacatalogo } from '../../models/datacatalogo';
import { AlmacenService } from '../../services/almacen-service';
import { UtilService } from '../../services/util-service';
import { MenuComponent } from '../../menu/menu.component';

interface AlmacenFormControls {
  nombre: FormControl<string>;
  ubicacion: FormControl<string>;
  capacidadM3: FormControl<number | null>;
  ubicacionAlmacen: FormControl<number | null>;
  tipoAlmacen: FormControl<number | null>;
  estado: FormControl<string>;
}

@Component({
  selector: 'app-registro-almacen',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MenuComponent
  ],
  templateUrl: './registro-almacen.html',
  styleUrl: './registro-almacen.css',
})
export class RegistroAlmacen {

  private almacenService = inject(AlmacenService);
  private utilService = inject(UtilService);

  forms!: FormGroup<AlmacenFormControls>;

  lstUbicaciones: Datacatalogo[] = [];
  lstTipos: Datacatalogo[] = [];

  ngOnInit(): void {

    this.forms = new FormGroup<AlmacenFormControls>({

      nombre: new FormControl('', {
        nonNullable: true,
        validators: []
      }),

      ubicacion: new FormControl('', {
        nonNullable: true,
        validators: []
      }),

      capacidadM3: new FormControl<number | null>(null, {
        validators: []
      }),

      ubicacionAlmacen: new FormControl<number | null>(null, {
        validators: []
      }),

      tipoAlmacen: new FormControl<number | null>(null, {
        validators: []
      }),

      estado: new FormControl('1', {
        nonNullable: true,
        validators: []
      })

    });

    this.utilService.listaUbicacionAlmacen().subscribe({
      next: (response: Datacatalogo[]) => {
        this.lstUbicaciones = response;
      },
      error: (error) => {
        console.error('Error al cargar ubicaciones:', error);
      }
    });

    this.utilService.listaTipoAlmacen().subscribe({
      next: (response: Datacatalogo[]) => {
        this.lstTipos = response;
      },
      error: (error) => {
        console.error('Error al cargar tipos:', error);
      }
    });

  }

  enviar(): void {

    const raw = this.forms.getRawValue();

    if (
      raw.nombre.trim() === '' ||
      raw.ubicacionAlmacen === null ||
      raw.tipoAlmacen === null
    ) {
      Swal.fire({
        title: 'Datos incompletos',
        text: 'Ingrese el nombre, la ubicación y el tipo de almacén.',
        icon: 'warning'
      });
      return;
    }

    const datos: Almacen = {

      nombre: raw.nombre,
      ubicacion: raw.ubicacion,
      capacidadM3: raw.capacidadM3,
      estado: raw.estado,

      ubicacionAlmacen: {
        idDataCatalogo: raw.ubicacionAlmacen
      } as Datacatalogo,

      tipoAlmacen: {
        idDataCatalogo: raw.tipoAlmacen
      } as Datacatalogo

    };

    this.almacenService.registrarAlmacen(datos).subscribe({

      next: (response: Almacen) => {

        Swal.fire({
          title: 'UPC : Mensajes',
          text: 'Almacén registrado correctamente. ID: ' +
                response.idAlmacen,
          icon: 'success'
        });

        this.forms.reset({
          nombre: '',
          ubicacion: '',
          capacidadM3: null,
          ubicacionAlmacen: null,
          tipoAlmacen: null,
          estado: '1'
        });

      },

      error: (error) => {

        console.error('Error al registrar almacén:', error);

        Swal.fire({
          title: 'Error',
          text: 'No se pudo registrar el almacén.',
          icon: 'error'
        });

      }

    });

  }

}
