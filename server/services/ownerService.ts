// Importeer sql uit db.ts
import { promises } from "dns";
import sql from "./db";

// Interface voor een nieuwsartikel
export interface Owner {
  id: number;
  firstname: string;
  lastname: string;
  email?: string;
  street?: string;
  number?: string;
  city?: string;
  postal_code?: string;
  country?: string;
}

// Alle nieuwsartikelen ophalen
export async function getAllOwners(): Promise<Owner[]> {
    const data : Owner[] = await sql`select * from owners order by id`;
    return data;
}

export async function getOwnerById(id: number): Promise<Owner> {
    const data: Owner[] = await sql`select * from owners where id = ${id}`;
    return data[0];
}

export async function setOwner(id: number, firstname: string, lastname: string, email: string, street: string, number: string, city:string, postal_code:string, country:string): Promise<void> {
    await sql`update owners set 
            firstname = ${firstname},
            lastname = ${lastname},
            email = ${email},
            street = ${street},
            number = ${number},
            city = ${city},
            postal_code = ${postal_code},
            country = ${country}
            where id = ${id}`;

}

export async function newOwner(firstname: string, lastname: string, email: string, street: string, number: string, city:string, postal_code:string, country:string): Promise<void> {
    await sql`insert into owners (firstname, lastname, email, street, number, city, postal_code, country)
    values(${firstname}, ${lastname}, ${email}, ${street}, ${number}, ${city}, ${postal_code}, ${country})`;
}

export async function deleteOwner(id: number): Promise<void> {
    await sql`delete from owners where id = ${id}`;
}