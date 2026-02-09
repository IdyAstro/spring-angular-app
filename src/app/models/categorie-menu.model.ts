import { ServiceMenu } from './service-menu.model';

export interface CategorieMenu {
  id: number;
  titre: string;
  services: ServiceMenu[];
}
