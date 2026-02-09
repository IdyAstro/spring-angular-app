import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ActualityService } from '../../service/actuality.service';
import { CommentService } from '../../service/comment.service';

import { Actuality } from '../../models/actuality.model';
import { Comment } from '../../models/comment.model';

@Component({
  selector: 'app-actuality-details',
  templateUrl: './actuality-details.component.html',
  styleUrls: ['./actuality-details.component.css'],
  standalone: true,
  imports: [CommonModule, NgIf, RouterLink, FormsModule]
})
export class ActualityDetailsComponent implements OnInit {

  // 🔹 ID de l’actualité (clé centrale)
  actualityId!: number;
  

  // 🔹 Actualité
  actualityDetails: Actuality | null = null;

  // 🔹 États UI
  isLoading = true;
  isError = false;

  imgUrl = 'https://backend.pic-technology.net';

  // 🔹 Commentaires
  comments: Comment[] = [];

  newComment: Comment = {
    author: '',
    content: ''
  };

         
pagedComments: Comment[] = [];     // commentaires affichés sur la page courante
currentPage: number = 1;
commentsPerPage: number = 2; 

  // 🔹 Services
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private actualityService = inject(ActualityService);
  private commentService = inject(CommentService);
  


  recentActualities: any[] = [];

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe(params => {
      const idParam = params.get('id');
      const id = idParam ? Number(idParam) : null;

      if (!id) {
        console.error('ID invalide :', idParam);
        this.isError = true;
        this.isLoading = false;
        return;
      }

      // ✔ Stockage unique de l’ID
      this.actualityId = id;

      this.loadActualityDetails(id);
      this.loadRecentActualities();
      this.loadComments(id);
    });
  }

  // 🔹 Charger les détails de l’actualité
  loadActualityDetails(id: number): void {
    this.isLoading = true;
    this.isError = false;

    this.actualityService.getActualityById(id).subscribe({
      next: (res: any) => {
        this.actualityDetails = res.data;
        this.isLoading = false;
      },
      error: err => {
        console.error('Erreur lors du chargement des détails :', err);
        this.isError = true;
        this.isLoading = false;
      }
    });
  }

  // 🔹 Charger les commentaires
loadComments(actualityId: number): void {
  this.commentService.getComments(actualityId).subscribe({
    next: res => {
      this.comments = res;

      this.currentPage = 1; // ✅ TRÈS IMPORTANT
      this.updatePagedComments();
    },
    error: err => {
      console.error('Erreur chargement commentaires :', err);
    }
  });
}


get totalPages(): number {
  return Math.ceil(this.comments.length / this.commentsPerPage);
}

updatePagedComments() {
  const start = (this.currentPage - 1) * this.commentsPerPage;
  const end = start + this.commentsPerPage;
  this.pagedComments = this.comments.slice(start, end);
}

nextPage() {
  if (this.currentPage < this.totalPages) {
    this.currentPage++;
    this.updatePagedComments();
  }
}

prevPage() {
  if (this.currentPage > 1) {
    this.currentPage--;
    this.updatePagedComments();
  }
}
  // 🔹 Ajouter un commentaire
  submitComment(): void {
    if (!this.actualityId) return;

    this.commentService.addComment(this.actualityId, this.newComment).subscribe({
      next: () => {
        this.newComment = { author: '', content: '' };
        this.loadComments(this.actualityId);
      },
      error: err => {
        console.error('Erreur ajout commentaire :', err);
      }
    });
  }
isCommentFormValid(): boolean {
  return (
    this.newComment.author.trim().length > 0 &&
    this.newComment.content.trim().length > 0
  );
}

  // 🔹 Charger les actualités récentes
  loadRecentActualities(): void {
    this.actualityService.getRecentActuality().subscribe({
      next: (res: any) => {
        this.recentActualities = res.data?.recentActualities || [];
      },
      error: err => {
        console.error('Erreur chargement actualités récentes :', err);
      }
    });
  }

  // 🔹 Retour à la liste
  backToList(): void {
    this.router.navigate(['/actuality']);
  }
}
