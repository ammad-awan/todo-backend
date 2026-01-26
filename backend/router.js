import { Router } from "express";
import { addFirstItem, addNewItems, editItems, deleteItem, getItems } from "./controllers/listController.js";

const router = Router();

router.post("/addFirstItem", addFirstItem);
router.put("/addNewItems/:id", addNewItems);
router.put("/editListItems/:id/:itemIndex", editItems);
router.delete("/deleteListItem/:id/:itemIndex", deleteItem);
router.get("/getListItems", getItems);

export default router;
