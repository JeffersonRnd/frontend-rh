import { Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { HuespedService } from '../../../services/huesped.service';
import { Huesped } from '../../../model/huesped';
import { tap } from 'rxjs';

@Component({
  selector: 'app-huesped-dialog',
  imports: [
    MatDialogModule, ReactiveFormsModule, MatFormFieldModule,
    MatInputModule, MatButtonModule, MatIconModule
  ],
  templateUrl: './huesped-dialog.component.html',
  styleUrl: './huesped-dialog.component.css'
})
export class HuespedDialogComponent {
  private readonly service = inject(HuespedService);
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<HuespedDialogComponent>);

  protected $isEdit = signal(this.data != null && this.data.id > 0);

  protected $form = signal(new FormGroup({
    id: new FormControl<number | null>(this.data?.id ?? null),
    nombre: new FormControl<string>(this.data?.nombre ?? '', [Validators.required, Validators.minLength(2)]),
    apellido: new FormControl<string>(this.data?.apellido ?? '', [Validators.required, Validators.minLength(2)]),
    dni: new FormControl<string>(this.data?.dni ?? '', [Validators.required, Validators.minLength(8), Validators.maxLength(8)]),
    correo: new FormControl<string>(this.data?.correo ?? '', [Validators.required, Validators.email]),
    telefono: new FormControl<string>(this.data?.telefono ?? ''),
    direccion: new FormControl<string>(this.data?.direccion ?? '')
  }));

  protected $f = computed(() => this.$form().controls);

  operate() {
    const form = this.$form();
    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }
    const obj: Huesped = form.value as Huesped;
    const isEdit = this.$isEdit();
    const op$ = isEdit ? this.service.update(this.data.id, obj) : this.service.save(obj);
    op$.pipe(
      tap(() => this.service.setMessageChange(isEdit ? 'Huésped actualizado' : 'Huésped creado'))
    ).subscribe(() => this.close());
  }

  close() { this.dialogRef.close(); }
}
