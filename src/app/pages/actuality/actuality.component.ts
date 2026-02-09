import { Component, inject, OnInit } from '@angular/core';
import { ActualityService } from '../../service/actuality.service';
import { Actuality } from '../../models/actuality.model';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-actuality',
  templateUrl: './actuality.component.html',
  styleUrls: ['./actuality.component.css'],
  standalone: true,
  imports: [CommonModule,FormsModule]
})
export class ActualityComponent implements OnInit {

  actualityList: Actuality[] = [];
  selectedActuality: Actuality | null = null;

  
  page: number = 0;
  size: number = 6;
  totalPages: number = 0;

  route = inject(Router);
  pagesArray: number[] = [];
  searchKeyword: string = ''; 

  imgUrl:string = "https://backend.pic-technology.net";


  constructor(private actualityService: ActualityService) {}

  ngOnInit(): void {
    this.loadActualities();
  }

    
  loadActualities(): void {
    const request = this.searchKeyword
      ? this.actualityService.searchActualities(this.searchKeyword, this.page, this.size)
      : this.actualityService.getAllActualities(this.page, this.size);

    request.subscribe({
      next: (res: any) => {
        this.actualityList = res.data.content;
        this.totalPages = res.data.totalPages;
        this.pagesArray = Array(this.totalPages).fill(0).map((_, i) => i);
      },
      error: err => console.error(err)
    });
  }
goToPage(p: number) {
  if (p !== this.page) {
    this.page = p;
    this.loadActualities();
  }
}
  nextPage() {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.loadActualities();
    }
  }

  
  previousPage() {
    if (this.page > 0) {
      this.page--;
      this.loadActualities();
    }
  }

  openDetailModal(actuality: Actuality) {
    this.selectedActuality = actuality;
    const modalEl = document.getElementById('actualityModal');
    if (modalEl) {
      new (window as any).bootstrap.Modal(modalEl).show();
    }
  }

  closeDetailModal() {
    this.selectedActuality = null;
    const modalEl = document.getElementById('actualityModal');
    if (modalEl) {
      (window as any).bootstrap.Modal.getInstance(modalEl)?.hide();
    }
  }

  goToDetails(actuality: Actuality) {
    this.route.navigate(['/actuality', actuality.id]);
  }

  search() {
  this.page = 0; 
  this.loadActualities();
}


clearSearch() {
  this.searchKeyword = '';  
  this.page = 0;            
  this.loadActualities();   
}



  trackById(index: number, item: Actuality) {
    return item.id;
  }
}
