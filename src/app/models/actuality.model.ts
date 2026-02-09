// actuality.model.ts
 // Assure-toi d'avoir un modèle Images correspondant

export class Actuality {
  id?: number;
  nom: string;
  content: string;
  imageUrl?: string;
  publishedAt?: Date;
  updatedAt?: Date;
  thumbnailUrl?: string;
 

  constructor(
    nom: string,
    content: string,
    imageUrl?: string,
    publishedAt?: Date,
    updatedAt?: Date,
    thumbnailUrl?: string
 
  ) {
    this.nom = nom;
    this.content = content;
    this.imageUrl = imageUrl;
    this.publishedAt = publishedAt;
    this.updatedAt = updatedAt;
    this.thumbnailUrl = thumbnailUrl;
  
  }
}
