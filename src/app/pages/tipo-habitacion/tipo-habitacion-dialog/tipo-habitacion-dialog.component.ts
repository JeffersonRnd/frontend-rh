import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { TipoHabitacionService } from '../../../services/tipo-habitacion.service';
import { TipoHabitacion } from '../../../model/tipo-habitacion';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-tipo-habitacion-dialog',
  imports: [
    MatDialogModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, ReactiveFormsModule
  ],
  templateUrl: './tipo-habitacion-dialog.component.html',
  styleUrl: './tipo-habitacion-dialog.component.css'
})
export class TipoHabitacionDialogComponent {
  private readonly service = inject(TipoHabitacionService);
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<TipoHabitacionDialogComponent>);

  protected $isEdit = signal(this.data != null && this.data.id > 0);

  protected $form = signal(new FormGroup({
    id: new FormControl<number | null>(this.data?.id ?? null),
    nombre: new FormControl<string>(this.data?.nombre ?? '', [Validators.required, Validators.minLength(2)]),
    descripcion: new FormControl<string>(this.data?.descripcion ?? '', [Validators.required, Validators.minLength(3)])
  }));

  protected $f = computed(() => this.$form().controls);

  operate() {
    const form = this.$form();
    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }
    const obj: TipoHabitacion = form.value as TipoHabitacion;
    const isEdit = this.$isEdit();
    const op$ = isEdit ? this.service.update(this.data.id, obj) : this.service.save(obj);
    op$.pipe(
      switchMap(() => this.service.findAll()),
      tap(data => this.service.setListChange(data)),
      tap(() => this.service.setMessageChange(isEdit ? 'Tipo actualizado' : 'Tipo creado'))
    ).subscribe(() => this.close());
  }

  close() { this.dialogRef.close(); }
}
