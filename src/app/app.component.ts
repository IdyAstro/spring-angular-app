import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit, Renderer2, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GlobalService } from './service/global.service';
import { Contact } from './models/contact';
import { ReseauSocial } from './models/reseau-social';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    NgxSpinnerModule,
    RouterLink,
    
    ReactiveFormsModule,
    CommonModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  // ================== Global ==================
  title = 'pic_technology';
  loadingMenu = true;
  isMenuOpen = false;

  // ================== Alert ==================
  protected isError = false;
  protected showAlert = false;
  protected alertMsg = '';

  // ================== Contact ==================
  protected contactForm!: FormGroup;
  protected contact: Contact = new Contact(null, '', '', '', '','', '', '',);

  // ================== Réseaux ==================
  protected reseauSocialList: ReseauSocial[] = [];

  // ================== Date & thème ==================
  protected currentYear = signal(new Date().getFullYear().toString());
  protected theme = signal<'light' | 'dark'>('light');

  // ================== Menu ==================
  voletList: any[] = [];
  servicesVolet1: any[] = [];

  produits = [
    { name: 'Voir tous les produits', route: '/produits', category: 'all' },
    { name: 'Web', route: '/produits', category: 'web' },
    { name: 'GPS', route: '/produits', category: 'gps' }
  ];

  constructor(
    private globalService: GlobalService,
    private fb: FormBuilder,
    private renderer: Renderer2,
    private router: Router
  ) {
    // Fermer le menu à chaque navigation

      this.router.events.subscribe(() => {
    this.isMenuOpen = false;
  });
    
  }

  // ================== INIT ==================
  ngOnInit(): void {
    this.contactForm = this.fb.group({
      prenom: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
      nom: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
      sujet: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(250)]],
      message: ['', [Validators.required, Validators.minLength(3)]]
    });

    this.getContact();
    this.getReseauSocial();
    this.loadServicesVolet1();
    this.loadVoletMenu();

    // Thème
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) this.theme.set(savedTheme);
    this.applyTheme();
  }



  // ================== MENU SERVICES ==================
  loadVoletMenu(): void {
    this.loadingMenu = true;

    this.globalService.getVoletMenu().subscribe({
      next: (res: any) => {
        const volets = Array.isArray(res) ? res : res.data ?? [];
        this.voletList = volets.map((volet: any) => ({
          ...volet,
          categories: volet.categories ?? []
        }));
        this.loadingMenu = false;
      },
      error: (err) => {
        console.error('Erreur chargement menu services', err);
        this.voletList = [];
        this.loadingMenu = false;
      }
    });
  }


toggleMenu(): void {
  this.isMenuOpen = !this.isMenuOpen;
}

closeMenu(): void {
  this.isMenuOpen = false;
}





  // ================== CONTACT ==================
  async getContact(): Promise<void> {
    try {
      const response: any = await this.globalService.getContact().toPromise();
      this.contact = response.data;
    } catch (e) {
      console.error(e);
    }
  }

  async getReseauSocial(): Promise<void> {
    try {
      const response: any = await this.globalService.getAllReseauSocial().toPromise();
      this.reseauSocialList = response.data;
    } catch (e) {
      console.error(e);
    }
  }

  onSubmit(): void {
    this.sendMsg(this.contactForm.value);
  }

  async sendMsg(msg: any): Promise<void> {
    try {
      const response: any = await this.globalService.sendContactMesg(msg).toPromise();
      this.isError = response.status !== 200;
      this.alertMsg = response.message || 'Opération terminée';
      if (!this.isError) this.contactForm.reset();
      this.delayAlert();
    } catch (e: any) {
      this.isError = true;
      this.alertMsg = e?.error?.message || 'Une erreur est survenue';
      this.delayAlert();
    }
  }

  private delayAlert(): void {
    this.showAlert = true;
    setTimeout(() => (this.showAlert = false), 3000);
  }




  // ================== THÈME ==================
  toggleTheme(): void {
    const newTheme = this.theme() === 'light' ? 'dark' : 'light';
    this.theme.set(newTheme);
    localStorage.setItem('theme', newTheme);
    this.applyTheme();
  }

  private applyTheme(): void {
    if (this.theme() === 'dark') {
      this.renderer.addClass(document.body, 'dark-mode');
    } else {
      this.renderer.removeClass(document.body, 'dark-mode');
    }

    const icon = document.getElementById('theme-icon');
    if (icon) {
      icon.className = this.theme() === 'dark' ? 'uil uil-sun' : 'uil uil-moon';
    }
  }

  // ================== SERVICES VOLET 1 ==================
  loadServicesVolet1(): void {
    this.globalService.getServicesVolet1().subscribe({
      next: (res: any) => (this.servicesVolet1 = res || []),
      error: (err) => console.error('Erreur chargement services volet 1', err)
    });
  }

  // ================== SPINNER ==================
  getSpinnerColor(): string {
    return this.theme() === 'dark' ? '#ffd700' : '#0000ff';
  }

  getSpinnerBg(): string {
    return this.theme() === 'dark'
      ? 'rgba(0,0,0,0.8)'
      : 'rgba(255,255,255,0.8)';
  }
}
