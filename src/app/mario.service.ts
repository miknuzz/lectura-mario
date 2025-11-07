import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MarioService {
  private http = inject(HttpClient);
  private url = 'assets/mario.txt';

  obtenerDatos() {
    return this.http.get(this.url);
  }
}
