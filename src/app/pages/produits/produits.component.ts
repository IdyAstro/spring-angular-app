import { Component, OnInit } from '@angular/core';
import { GlobalService } from '../../service/global.service';
import { Produits } from '../../models/produits';
import { ResponseWrapper } from '../../models/response-wrapper';
import { lastValueFrom } from 'rxjs';
import { API_URL } from '../../shared/global-variable';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-produits',
  imports: [CommonModule],
  templateUrl: './produits.component.html',
  styleUrl: './produits.component.css'
})
export class ProduitsComponent implements OnInit {

  protected produitsList: Produits[] = [];
  protected selectedProduit?: Produits;
  protected produitImgBaseUsrl: string = `${API_URL}/produits/img`;

  promoList = [
    { nom: 'Produit 1', description: 'Description 1', photoUrl: 'images/produit1.jpg', url: '#' },
    { nom: 'Produit 2', description: 'Description 2', photoUrl: 'images/produit2.jpg', url: '#' },
  ];

  constructor(private globalService: GlobalService) { }

  ngOnInit(): void {
    this.getAllAproduits();
  }

  async getAllAproduits(): Promise<void> {
    try {
      let response: ResponseWrapper = await lastValueFrom(this.globalService.getAllProduits());
      this.produitsList = response.data;
    } catch (e) {
      console.log(e);
    }
  }

  showProduitDetail(produits: Produits): void {
    this.selectedProduit = produits;
    document.getElementById('offcanvasBtn')?.click();
  }

  ngAfterViewInit(): void {
    const counters = document.querySelectorAll('.counter-number');

    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target')!;
      const duration = 2000; // durée animation (ms)
      const stepTime = Math.max(10, duration / target);
      let current = 0;

      const timer = setInterval(() => {
        current++;
        counter.textContent = current.toLocaleString();

        if (current >= target) {
          counter.textContent = target.toLocaleString() + '+';
          clearInterval(timer);
        }
      }, stepTime);
    });
  }

  
}
