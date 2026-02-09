import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { lastValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';

import SwiperCore, {  } from 'swiper';



import { GlobalService } from '../../service/global.service';
import { EquipeService } from '../../service/equipe.service';
import { Services } from '../../models/services';
import { Produits } from '../../models/produits';
import { Experience } from '../../models/experience';
import { Contact } from '../../models/contact';
import { Equipe } from '../../models/equipe.model';
import { ResponseWrapper } from '../../models/response-wrapper';
import { API_URL } from '../../shared/global-variable';

// Initialiser Swiper avec Navigation et Pagination



@Component({
  selector: 'app-accueil',
  imports: [RouterLink, CommonModule,],
  templateUrl: './accueil.component.html',
  styleUrls: ['./accueil.component.css']
})
export class AccueilComponent implements OnInit {

  protected servicesList: Services[] = [];
  protected produitsList: Produits[] = [];
  protected currentServiceIndex: number = 0;
  private autoSlideInterval: any;
  protected slidesPerView: number = 4;  
  // Définir le nombre de slides visibles selon la largeur
protected getSlidesPerView(): number {
  const width = window.innerWidth;
  if (width < 576) return 1;       // mobile
  if (width < 992) return 2;       // tablette
  return 4;                         // desktop
}
currentSlideService = 0;
slideWidth = 300; // correspond à la largeur d'une carte + marge
servicesPerView = 3;
  protected selectedProduit?: Produits;
  protected selectedService?: Services;
  protected selectedExperience?: Experience;
  protected equipeList: Equipe[] = [];
  protected experienceList: Experience[] = [];
  protected contact: Contact = new Contact(null, '', '', '', '','', '', '',);
  protected apiUrl: string = API_URL;
  protected produitImgBaseUsrl: string = `${API_URL}/produits/img`;
  imgUrl = 'https://backend.pic-technology.net';

  constructor(
    private globaService: GlobalService,
    private equipeService: EquipeService 
  ) { }

  ngOnInit(): void {
    this.getContact();
    this.getServiceAccueilPage();
    this.getProduitsAccueilPage();
    this.getExperienceAccueilPage();
    this.getAllMemberPage(); 
    this.startAutoSlideService();
  }

  getServiceAccueilPage(): void {
    this.globaService.getServiceAccueilPage().subscribe({
      next: result => this.servicesList = result.data
    });
  }

  getProduitsAccueilPage(): void {
    this.globaService.getProduitsAccueilPage().subscribe({
      next: result => this.produitsList = result.data,
      error: error => console.log(error)
    });
  }

  getAllMemberPage(): void {
    this.equipeService.getAllMember().subscribe({ 
      next: result => this.equipeList = result.data,
      error: err => console.log(err)
    });
  }

  getExperienceAccueilPage(): void {
    this.globaService.getExperienceAccueilPage().subscribe({
      next: result => this.experienceList = result.data,
      error: error => console.log(error)
    });
  }

  async getContact(): Promise<void> {
    try {
      let response: ResponseWrapper = await lastValueFrom(this.globaService.getContact());
      this.contact = response.data;
    } catch (e) {
      console.log(e);
    }
  }

  showProduitDetail(produit: Produits): void {
    this.selectedProduit = produit;
    document.getElementById('offcanvasBtn')?.click();
  }

  showServiceDetail(service: Services): void {
    this.selectedService = service;
    document.getElementById('offcanvasServiceBtn')?.click();
  }

  showExperienceDetail(experience: Experience): void {
    this.selectedExperience = experience;
    document.getElementById('offcanvasExperienceBtn')?.click();
  }

  // Navigation manuelle
prevSlideService(): void {
  if (this.currentServiceIndex > 0) {
    this.currentServiceIndex -= this.slidesPerView;
  } else {
    // Optionnel : boucler au début
    this.currentServiceIndex = 0;
  }
}

nextSlideService(): void {
  if (this.currentServiceIndex + this.slidesPerView < this.servicesList.length) {
    this.currentServiceIndex += this.slidesPerView;
  } else {
    // Optionnel : revenir au début
    this.currentServiceIndex = 0;
  }
}

// Calcul du décalage du slider
getTransformService(): string {
  return `translateX(-${(this.currentServiceIndex * 100) / this.slidesPerView}%)`;
}


// Slider automatique
startAutoSlideService(): void {
  this.autoSlideInterval = setInterval(() => {
    this.nextSlideService();
  }, 3000); // toutes les 3 secondes
}

// Arrêter le slider quand l’utilisateur clique sur une flèche
stopAutoSlideService(): void {
  if (this.autoSlideInterval) {
    clearInterval(this.autoSlideInterval);
  }
}

toggleSocial(member: any) {
  member.showSocial = !member.showSocial;
}


trackById(index: number, item: any) {
    return item.id;
  }
}




