import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { HabitacionService } from '../../../services/habitacion.service';
import { TipoHabitacionService } from '../../../services/tipo-habitacion.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-habitacion-dialog',
  imports: [
    MatDialogModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatSelectModule, MatSlideToggleModule
  ],
  templateUrl: './habitacion-dialog.component.html',
  styleUrl: './habitacion-dialog.component.css'
})
export class HabitacionDialogComponent {
  private readonly service = inject(HabitacionService);
  private readonly tipoService = inject(TipoHabitacionService);
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<HabitacionDialogComponent>);

  protected $tipos = toSignal(this.tipoService.findAll(), { initialValue: [] });
  protected $isEdit = signal(this.data != null && this.data.id > 0);

  protected $form = signal(new FormGroup({
    id: new FormControl<number | null>(this.data?.id ?? null),
    numero: new FormControl<string>(this.data?.numero ?? '', [Validators.required]),
    tipoHabitacion: new FormControl<any>(null, [Validators.required]),
    precioPorNoche: new FormControl<number | null>(this.data?.precioPorNoche ?? null, [Validators.required, Validators.min(1)]),
    capacidad: new FormControl<number | null>(this.data?.capacidad ?? null, [Validators.required, Validators.min(1)]),
    servicios: new FormControl<string>(this.data?.servicios ?? ''),
    disponible: new FormControl<boolean>(this.data?.disponible ?? true)
  }));

  protected $f = computed(() => this.$form().controls);

  constructor() {
    effect(() => {
      const tipos = this.$tipos();
      if (!this.data || !tipos.length) return;
      const f = this.$form().controls['tipoHabitacion'];
      if (f.value) return;
      const tipo = tipos.find((t: any) =>
        t.id === this.data.tipoHabitacionId || t.nombre === this.data.tipoHabitacionNombre) ?? null;
      if (tipo) f.setValue(tipo);
    });
  }

  compareTipo(a: any, b: any): boolean {
    return a && b ? a.id === b.id : a === b;
  }

  operate() {
    const form = this.$form();
    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }
    const val = form.value;
    const obj: any = {
      ...val,
      tipoHabitacionId: val.tipoHabitacion?.id
    };
    delete obj.tipoHabitacion;
    const isEdit = this.$isEdit();
    const op$ = isEdit ? this.service.update(this.data.id, obj) : this.service.save(obj);
    op$.pipe(
      tap(() => this.service.setMessageChange(isEdit ? 'Habitación actualizada' : 'Habitación creada'))
    ).subscribe(() => this.close());
  }

  close() { this.dialogRef.close(); }
}
