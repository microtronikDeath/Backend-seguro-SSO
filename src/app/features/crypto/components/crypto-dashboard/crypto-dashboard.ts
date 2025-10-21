import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CryptoService } from '../../services/crypto';
import { Crypto } from '../../../../shared/models/api.models';

@Component({
  selector: 'app-crypto-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './crypto-dashboard.html',
})
export class CryptoDashboardComponent implements OnInit {
  private cryptoService = inject(CryptoService);
  cryptos = signal<Crypto[]>([]);
  isCryptoModalOpen = signal<boolean>(false);
  currentCrypto: Crypto = { name: '', symbol: '' };
  modalTitle = computed(() => this.currentCrypto.id ? 'Editar Criptomoneda' : 'Añadir Nueva Criptomoneda');

  ngOnInit(): void {
    this.loadCryptos();
  }

  loadCryptos(): void {
    console.log('Iniciando la carga de criptomonedas...'); // Log de inicio

    this.cryptoService.getCryptos().subscribe({
      // Se ejecuta cuando la petición es exitosa
      next: (data) => {
        console.log('✅ Petición exitosa. Datos recibidos:', data);
        this.cryptos.set(data);
      },
      // Se ejecuta si ocurre un error en la petición
      error: (err) => {
        console.error('❌ Error al cargar las criptomonedas:', err);
      },
      // Se ejecuta siempre al finalizar la petición (éxito o error)
      complete: () => {
        console.log('Carga de criptomonedas finalizada.');
      }
    });
  }
  
  openCryptoModal(crypto: Crypto | null): void {
    this.currentCrypto = crypto ? { ...crypto } : { name: '', symbol: '' };
    this.isCryptoModalOpen.set(true);
  }

  closeCryptoModal(): void {
    this.isCryptoModalOpen.set(false);
  }
  
  saveCrypto(): void {
    const operation = this.currentCrypto.id
      ? this.cryptoService.updateCrypto(this.currentCrypto.id, this.currentCrypto)
      : this.cryptoService.createCrypto(this.currentCrypto);

    operation.subscribe(() => {
      this.loadCryptos();
      this.closeCryptoModal();
    });
  }

  deleteCrypto(id: number): void {
    if (confirm('¿Estás seguro de que quieres eliminar esta criptomoneda?')) {
      this.cryptoService.deleteCrypto(id).subscribe(() => this.loadCryptos());
    }
  }
}