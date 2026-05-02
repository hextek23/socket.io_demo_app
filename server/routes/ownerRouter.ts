import express, { Request, Response, Router } from "express";
import path from "path";

// Adjusted the path to go up one level, assuming this file is in a /routes directory
import { Owner, getAllOwners, getOwnerById, setOwner, newOwner, deleteOwner } from "../services/ownerService";

const router: Router = express.Router();

// Homepagina
router.get("/", async (req: Request, res: Response): Promise<void> => {
    const owners: Owner[] = await getAllOwners();
    
    res.render("owners", { title: "owners", owners: owners });
});

router.get("/owners", (req: Request, res: Response): void => {
    res.redirect("/");
});

router.get("/owners/edit/:id", async (req: Request, res: Response): Promise<void> => {
    const id: number = parseInt(req.params.id as string);
    const myOwner: Owner = await getOwnerById(id);
    
    res.render("edit_owner", { title: "edit", owner: myOwner });
});

router.post("/owners/edit/:id", async (req: Request, res: Response): Promise<void> => {
    const id: number = parseInt(req.params.id as string);
    const { firstname, lastname, email, street, number, city, postal_code, country } = req.body;

    if (id === 0) {
        await newOwner(firstname, lastname, email, street, number, city, postal_code, country);
    } else {
        await setOwner(id, firstname, lastname, email, street, number, city, postal_code, country);
    }

    res.redirect("/");
});

router.get("/owners/delete/:id", async (req: Request, res: Response): Promise<void> => {
    const id: number = parseInt(req.params.id as string);

    await deleteOwner(id);

    res.redirect("/");
});

export default router;