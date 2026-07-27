import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Huesped } from '../model/huesped';
import { GenericSignalService } from './generic-signal.service';
import { PageResponse } from './generic.service';

@Injectable({ providedIn: 'root' })
export class HuespedService extends GenericSignalService<Huesped> {
    protected override url: string = `${environment.HOST}/api/huespedes`;

    override findAll() {
        return this.http.get<PageResponse<Huesped>>(`${this.url}?page=0&size=1000`).pipe(
            map(res => res.content)
        );
    }

    findMe() {
        return this.http.get<Huesped>(`${this.url}/me`);
    }
}