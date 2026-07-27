import { Component, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { Reserva } from '../../model/reserva';
import { ReservaService } from '../../services/reserva.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterOutlet } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { NgClass } from '@angular/common';
import { ReservaDialogComponent } from './reserva-dialog/reserva-dialog.component';

@Component({
  selector: 'app-reserva',
  imports: [
    MatTableModule, MatFormFieldModule, MatInputModule,
    MatPaginatorModule, MatSortModule, MatButtonModule,
    MatIconModule, MatTooltipModule, RouterOutlet,
    MatSnackBarModule, MatDialogModule, NgClass
  ],
  templateUrl: './reserva.component.html',
  styleUrl: './reserva.component.css'
})
export class ReservaComponent {
  private readonly service = inject(ReservaService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  protected $dataSource = signal(new MatTableDataSource<Reserva>());
  protected $sort = viewChild(MatSort);
  protected $list = this.service.$listChange;
  protected $totalElements = this.service.$totalChange;
  protected displayedColumns = ['id', 'huesped', 'fechaIngreso', 'fechaSalida', 'totalPagar', 'estado', 'actions'];

  protected pageIndex = 0;
  protected pageSize = 10;

  constructor() {
    this.loadPage();
    effect(() => {
      const ds = this.$dataSource();
      ds.data = this.$list();
      ds.sort = this.$sort() ?? null;
    });
    effect(() => {
      const msg = this.service.$messageChange();
      if (msg) {
        this.snackBar.open(msg, 'OK', { duration: 2000, horizontalPosition: 'right', verticalPosition: 'top' });
        untracked(() => this.service.setMessageChange(''));
      }
    });
  }

  loadPage() {
    this.service.findAllPaged(this.pageIndex, this.pageSize).subscribe(res => {
      this.service.setListChange(res.content);
      this.service.setTotal(res.totalElements);
    });
  }

  onPageChange(e: PageEvent) {
    this.pageIndex = e.pageIndex;
    this.pageSize = e.pageSize;
    this.loadPage();
  }

  applyFilter(e: any) {
    this.$dataSource().filter = e.target.value.trim().toLowerCase();
  }

  openDialog(reserva?: Reserva) {
    this.dialog.open(ReservaDialogComponent, { width: '560px', data: reserva ?? null })
      .afterClosed().subscribe(() => this.loadPage());
  }

  delete(id: number) {
    if (window.confirm('¿Eliminar esta reserva?')) {
      this.service.delete(id).subscribe(() => {
        this.service.setMessageChange('Reserva eliminada');
        this.loadPage();
      });
    }
  }
}