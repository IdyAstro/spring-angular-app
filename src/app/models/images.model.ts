// images.model.ts
import { Actuality } from './actuality.model';

export class Images {
  id?: number;
  imageUrl: string;
  caption?: string;
  actuality?: Actuality; // relation avec Actuality

  constructor(imageUrl: string, caption?: string, actuality?: Actuality) {
    this.imageUrl = imageUrl;
    this.caption = caption;
    this.actuality = actuality;
  }
}
