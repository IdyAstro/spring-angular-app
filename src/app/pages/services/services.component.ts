import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GlobalService } from '../../service/global.service';
import { Services } from '../../models/services';
import { ResponseWrapper } from '../../models/response-wrapper';
import { lastValueFrom } from 'rxjs';
import { Categorie } from '../../models/categorie';
import { Volet } from '../../models/volet';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent implements OnInit {

  servicesList: Services[] = [];
  isFilter = false;

  voletList: Volet[] = [];
  categorieList: Categorie[] = [];

  selectedService?: Services;

  private iniCategorieList: Categorie[] = [];

  idVolet = 0;
  idCategorie = 0;

  imgUrl = 'https://backend.pic-technology.net';

  constructor(
    private globalService: GlobalService,
    private route: ActivatedRoute
  ) {}

  async ngOnInit(): Promise<void> {
    await this.initVoletAndCategorie();

    
    this.route.queryParams.subscribe(params => {
      this.idVolet = params['volet'] ? +params['volet'] : 0;
      this.idCategorie = params['categorie'] ? +params['categorie'] : 0;

      this.isFilter = this.idVolet > 0 || this.idCategorie > 0;

      if (this.idVolet > 0) {
        this.refreshCategorieList(this.idVolet);
      }

      this.getAllService();
    });
  }

  
  enableOrDisableFilter(): void {
    this.isFilter = !this.isFilter;
    this.idVolet = 0;
    this.idCategorie = 0;
    this.getAllService();
  }

  onChangeVoletValue(event: any): void {
    this.idVolet = +event.target.value;
    this.idCategorie = 0;
    this.isFilter = this.idVolet > 0;
    this.refreshCategorieList(this.idVolet);
    this.getAllService();
  }


  onChangeCategorieValue(event: any): void {
    this.idCategorie = +event.target.value;
    this.isFilter = this.idCategorie > 0;
    this.getAllService();
  }

  
  async getAllService(): Promise<void> {
    try {
      let response: ResponseWrapper;

      if (this.isFilter) {
        response = await lastValueFrom(
          this.globalService.getAllFilterServices(this.idVolet, this.idCategorie)
        );
      } else {
        response = await lastValueFrom(this.globalService.getAllServices());
      }

      this.servicesList = response.data ?? [];
    } catch (e) {
      console.error(e);
    }
  }

  
  async initVoletAndCategorie(): Promise<void> {
    try {
      const response: ResponseWrapper = await lastValueFrom(
        this.globalService.getAllCategorie()
      );

      this.iniCategorieList = response.data ?? [];

      
      this.voletList = this.iniCategorieList
        .map(cat => cat.volet)
        .filter((v, i, arr) =>
          v && arr.findIndex(o => o?.id === v.id) === i
        ) as Volet[];

      
      if (this.voletList.length > 0 && this.voletList[0].id != null) {
        this.refreshCategorieList(this.voletList[0].id!);
      }

    } catch (e) {
      console.error(e);
    }
  }

  refreshCategorieList(idVolet: number): void {
    this.categorieList = this.iniCategorieList.filter(
      cat => cat.volet?.id === idVolet
    );
  }

  
  showServiceDetail(service: Services): void {
    this.selectedService = service;
    document.getElementById('offcanvasServiceBtn')?.click();
  }

  ngAfterViewInit(): void {
  const counters = document.querySelectorAll('.count-number');

  const options = {
    threshold: 0.5
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target as HTMLElement;
        this.animateCounter(counter);
        observer.unobserve(counter);
      }
    });
  }, options);

  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

animateCounter(element: HTMLElement) {
  const target = +element.getAttribute('data-target')!;
  const duration = 2000;
  const startTime = performance.now();

  const updateCounter = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(progress * target);

    element.innerText = value.toString();

    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    } else {
      element.innerText = target.toString();
    }
  };

  requestAnimationFrame(updateCounter);
}

formatPoints(text: string): string {
  if (!text) return '';
  return text.replace(/\./g, '.<br>');
}


}
