
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule
} from '@angular/forms';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import {
  MatTableDataSource,
  MatTableModule
} from '@angular/material/table';

import { Almacen } from '../../models/almacen';
import { Datacatalogo } from '../../models/datacatalogo';
import { AlmacenService } from '../../services/almacen-service';
import { UtilService } from '../../services/util-service';
import { MenuComponent } from '../../menu/menu.component';

interface AlmacenConsultaControls {
  nombre: FormControl<string>;
  tipo: FormControl<number>;
}

@Component({
  selector: 'app-consulta-almacen',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatToolbarModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule,
    MenuComponent
  ],
  templateUrl: './consulta-almacen.html',
  styleUrl: './consulta-almacen.css'
})
export class ConsultaAlmacen implements OnInit {

  private almacenService = inject(AlmacenService);
  private utilService = inject(UtilService);

  forms2 = new FormGroup<AlmacenConsultaControls>({
    nombre: new FormControl('', {
      nonNullable: true
    }),
    tipo: new FormControl(-1, {
      nonNullable: true
    })
  });

  lstTipos: Datacatalogo[] = [];

  dataSource = new MatTableDataSource<Almacen>([]);

  displayedColumns: string[] = [
    'idAlmacen',
    'nombre',
    'ubicacionAlmacen',
    'tipoAlmacen',
    'ubicacion',
    'capacidadM3',
    'estado'
  ];

  ngOnInit(): void {

    this.utilService.listaTipoAlmacen().subscribe({
      next: (response: Datacatalogo[]) => {
        this.lstTipos = response;
      },
      error: (error) => {
        console.error('Error al cargar tipos:', error);
      }
    });

    this.filtrar();
  }

  filtrar(): void {

    const raw = this.forms2.getRawValue();

    this.almacenService.consultaDinamica(
      raw.nombre,
      raw.tipo
    ).subscribe({
      next: (response: Almacen[]) => {
        this.dataSource.data = response;
      },
      error: (error) => {
        console.error('Error al consultar almacenes:', error);
      }
    });

  }

  limpiar(): void {

    this.forms2.reset({
      nombre: '',
      tipo: -1
    });

    this.filtrar();
  }

}
