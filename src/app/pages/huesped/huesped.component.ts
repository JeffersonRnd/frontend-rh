import { Component, effect, inject, signal, untracked, viewChild } from '@angular/core';
import { Huesped } from '../../model/huesped';
import { HuespedService } from '../../services/huesped.service';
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
import { HuespedDialogComponent } from './huesped-dialog/huesped-dialog.component';

@Component({
  selector: 'app-huesped',
  imports: [
    MatTableModule, MatFormFieldModule, MatInputModule,
    MatPaginatorModule, MatSortModule, MatButtonModule,
    MatIconModule, MatTooltipModule, MatSnackBarModule, MatDialogModule
  ],
  templateUrl: './huesped.component.html',
  styleUrl: './huesped.component.css'
})
export class HuespedComponent {
  private readonly service = inject(HuespedService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  protected $dataSource = signal(new MatTableDataSource<Huesped>());
  protected $sort = viewChild(MatSort);
  protected $list = this.service.$listChange;
  protected $totalElements = this.service.$totalChange;
  protected displayedColumns = ['id', 'nombre', 'apellido', 'dni', 'correo', 'telefono', 'actions'];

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

  applyFilter(e: any) { this.$dataSource().filter = e.target.value.trim().toLowerCase(); }

  openDialog(huesped?: Huesped) {
    this.dialog.open(HuespedDialogComponent, { width: '560px', data: huesped ?? null })
      .afterClosed().subscribe(() => this.loadPage());
  }

  delete(id: number) {
    if (window.confirm('¿Eliminar este huésped?')) {
      this.service.delete(id).subscribe(() => {
        this.service.setMessageChange('Huésped eliminado');
        this.loadPage();
      });
    }
  }
}
