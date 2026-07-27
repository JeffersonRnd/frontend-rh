import { Injectable, signal } from '@angular/core';
import { GenericService } from './generic.service';

@Injectable({
  providedIn: 'root',
})
export abstract class GenericSignalService<T> extends GenericService<T>{

  private readonly _list = signal<T[]>([]);
  private readonly _message = signal<string>('');
  private readonly _total = signal<number>(0);

  readonly $listChange = this._list.asReadonly();
  readonly $messageChange = this._message.asReadonly();
  readonly $totalChange = this._total.asReadonly();

  setListChange(data: T[]){
    this._list.set(data);
  }

  setMessageChange(msg: string){
    this._message.set(msg);
  }

  setTotal(total: number){
    this._total.set(total);
  }
}