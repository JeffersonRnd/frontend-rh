import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Reserva } from '../model/reserva';
import { GenericSignalService } from './generic-signal.service';
import { PageResponse } from './generic.service';

@Injectable({ providedIn: 'root' })
export class ReservaService extends GenericSignalService<Reserva> {
    protected override url: string = `${environment.HOST}/api/reservas`;

    private toPageResponse(res: any, size: number): PageResponse<Reserva> {
        const list = (res?._embedded?.reservaResponseDTOList ?? res ?? []) as Reserva[];
        return {
            content: list,
            totalElements: res?.page?.totalElements ?? list.length,
            totalPages: res?.page?.totalPages ?? 1,
            number: res?.page?.number ?? 0,
            size: res?.page?.size ?? size,
        };
    }

    override findAll() {
        return this.http.get<any>(`${this.url}?page=0&size=1000`).pipe(
            map(res => this.toPageResponse(res, 1000).content)
        );
    }

    override findAllPaged(page: number, size: number) {
        return this.http.get<any>(`${this.url}?page=${page}&size=${size}`).pipe(
            map(res => this.toPageResponse(res, size))
        );
    }
}