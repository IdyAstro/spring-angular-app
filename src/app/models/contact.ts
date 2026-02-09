export class Contact {
    id!: number | null;
    email!: string;
    telephone!: string;
    fix!:string;
    description!:string;
    slogan!:string;
    adresse!: string;
    propos!: string;

    constructor(id: number | null, email: string, telephone: string, adresse: string, propos: string, description: string, fix: string, slogan: string) {
        this.id = id;
        this.email = email;
        this.telephone = telephone;
        this.adresse = adresse;
        this.propos = propos;
        this.fix = fix;
        this.description = description;
        this.slogan = slogan
    }
}
