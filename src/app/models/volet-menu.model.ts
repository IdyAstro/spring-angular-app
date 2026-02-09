import { CategorieMenu } from './categorie-menu.model';

export interface VoletMenu {
  id: number;
  titre: string;
  categories: CategorieMenu[];
}
