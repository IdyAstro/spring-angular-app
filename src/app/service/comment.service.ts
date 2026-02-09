import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Comment } from '../models/comment.model';

@Injectable({
  providedIn: 'root'
})
export class CommentService {

  private apiUrl = 'https://backend.pic-technology.net/api/v1/actuality';

  constructor(private http: HttpClient) {}

  getComments(actualityId: number) {
    return this.http.get<Comment[]>(
      `${this.apiUrl}/${actualityId}/comments`
    );
  }

  addComment(actualityId: number, comment: Comment) {
    return this.http.post<Comment>(
      `${this.apiUrl}/${actualityId}/comments`,
      comment
    );
  }
}
