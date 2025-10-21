import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Crypto } from '../../../shared/models/api.models';

@Injectable({ providedIn: 'root' })
export class CryptoService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://127.0.0.1:3000/api';

  getCryptos() {
    return this.http.get<Crypto[]>(`${this.apiUrl}/v1/cryptos`);
  }

  createCrypto(crypto: Omit<Crypto, 'id'>) {
    return this.http.post<Crypto>(`${this.apiUrl}/v1/cryptos`, crypto);
  }

  updateCrypto(id: number, crypto: Partial<Crypto>) {
    return this.http.patch(`${this.apiUrl}/v1/cryptos/${id}`, crypto);
  }

  deleteCrypto(id: number) {
    return this.http.delete(`${this.apiUrl}/v1/cryptos/${id}`);
  }
}