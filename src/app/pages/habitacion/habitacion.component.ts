import { Component, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { Habitacion } from '../../model/habitacion';
import { HabitacionService } from '../../services/habitacion.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { HabitacionDialogComponent } from './habitacion-dialog/habitacion-dialog.component';

@Component({
  selector: 'app-habitacion',
  imports: [
    MatTableModule, MatFormFieldModule, MatInputModule,
    MatPaginatorModule, MatSortModule, MatButtonModule,
    MatIconModule, MatTooltipModule, MatSnackBarModule, MatDialogModule
  ],
  templateUrl: './habitacion.component.html',
  styleUrl: './habitacion.component.css'
})
export class HabitacionComponent {
  private readonly service = inject(HabitacionService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  protected $dataSource = signal(new MatTableDataSource<Habitacion>());
  protected $sort = viewChild(MatSort);
  protected $list = this.service.$listChange;
  protected $totalElements = this.service.$totalChange;
  protected displayedColumns: string[] = ['id', 'numero', 'tipoHabitacion', 'precioPorNoche', 'capacidad', 'disponible', 'actions'];

  protected pageIndex = 0;
  protected pageSize = 10;

  constructor() {
    this.loadPage();
    effect(() => {
      const ds = this.$dataSource();
      ds.data = this.$list();
      ds.sort = this.$sort();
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

  openDialog(habitacion?: Habitacion) {
    this.dialog.open(HabitacionDialogComponent, { width: '560px', data: habitacion ?? null })
      .afterClosed().subscribe(() => this.loadPage());
  }

  delete(id: number) {
    if (window.confirm('¿Está seguro de eliminar?')) {
      this.service.delete(id).subscribe(() => {
        this.service.setMessageChange('ELIMINADO');
        this.loadPage();
      });
    }
  }
}
