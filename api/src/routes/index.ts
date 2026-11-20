import { Router } from "express";
// import { createUser } from "../controllers/userController";
import {
  createCommunity,
  deleteCommunity,
  getCommunities,
  updateCommunities,
} from "../controllers/communityController";
const router: Router = Router();

router.get("/users", (req, res) => {
  res.send("todo bien");
});

// router.post("/user", createUser);
router.post("/community", createCommunity);
router.get("/communities", getCommunities);
router.delete("/community", deleteCommunity);
router.put("/community/:id", updateCommunities);

export default router;
