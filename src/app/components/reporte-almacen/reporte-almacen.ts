
import { Component, OnInit, ViewChildren, QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';

import { MenuComponent } from '../../menu/menu.component';
import {
  AlmacenService
} from '../../services/almacen-service';

@Component({
  selector: 'app-reporte-almacen',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatCardModule,
    BaseChartDirective,
    MenuComponent
  ],
  templateUrl: './reporte-almacen.html',
  styleUrl: './reporte-almacen.css'
})
export class ReporteAlmacen implements OnInit {

  @ViewChildren(BaseChartDirective)
  charts!: QueryList<BaseChartDirective>;

  constructor(private service: AlmacenService) {}

  ngOnInit(): void {
    this.cargarUbicacion();
    this.cargarTipo();
    this.cargarEstado();
  }

  actualizarGraficos(): void {
    setTimeout(() => {
      this.charts?.forEach(chart => {
        chart.chart?.update();
      });
    }, 100);
  }

  // GRAFICO 1: UBICACION

  barUbicacionData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [{
      data: [],
      label: 'Almacenes por Ubicación',
      backgroundColor: 'rgba(54, 162, 235, 0.7)',
      borderColor: 'rgba(54, 162, 235, 1)',
      borderWidth: 1
    }]
  };

  barOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Cantidad de Almacenes por Ubicación'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 }
      }
    }
  };

  // GRAFICO 2: TIPO

  pieTipoData: ChartConfiguration<'pie'>['data'] = {
    labels: [],
    datasets: [{
      data: [],
      label: 'Almacenes por Tipo',
      backgroundColor: [
        'rgba(75, 192, 192, 0.8)',
        'rgba(153, 102, 255, 0.8)',
        'rgba(255, 159, 64, 0.8)'
      ]
    }]
  };

  pieOptions: ChartOptions<'pie'> = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Distribución por Tipo de Almacén'
      }
    }
  };

  // GRAFICO 3: ESTADO

  barEstadoData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [{
      data: [],
      label: 'Almacenes por Estado',
      backgroundColor: 'rgba(75, 192, 192, 0.7)'
    }]
  };

  estadoOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Cantidad de Almacenes por Estado'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { stepSize: 1 }
      }
    }
  };

  cargarUbicacion(): void {
    this.service.cantidadPorUbicacion().subscribe({
      next: (data) => {
        this.barUbicacionData.labels =
          data.map(item => item.ubicacion);
        this.barUbicacionData.datasets[0].data =
          data.map(item => item.cantidad);
        this.actualizarGraficos();
      },
      error: (error) => {
        console.error('Error en reporte por ubicación:', error);
      }
    });
  }

  cargarTipo(): void {
    this.service.cantidadPorTipo().subscribe({
      next: (data) => {
        this.pieTipoData.labels =
          data.map(item => item.tipo);
        this.pieTipoData.datasets[0].data =
          data.map(item => item.cantidad);
        this.actualizarGraficos();
      },
      error: (error) => {
        console.error('Error en reporte por tipo:', error);
      }
    });
  }

  cargarEstado(): void {
    this.service.cantidadPorEstado().subscribe({
      next: (data) => {
        this.barEstadoData.labels =
          data.map(item => item.estado);
        this.barEstadoData.datasets[0].data =
          data.map(item => item.cantidad);
        this.actualizarGraficos();
      },
      error: (error) => {
        console.error('Error en reporte por estado:', error);
      }
    });
  }

}
