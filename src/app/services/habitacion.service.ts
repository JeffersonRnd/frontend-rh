import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Habitacion } from '../model/habitacion';
import { GenericSignalService } from './generic-signal.service';
import { PageResponse } from './generic.service';

@Injectable({ providedIn: 'root' })
export class HabitacionService extends GenericSignalService<Habitacion> {
    protected override url: string = `${environment.HOST}/api/habitaciones`;

    override findAll() {
        return this.http.get<PageResponse<Habitacion>>(`${this.url}?page=0&size=1000`).pipe(
            map(res => res.content)
        );
    }
}