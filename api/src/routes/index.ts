import { Router } from "express";
// import { createUser } from "../controllers/userController";
import {
  createCommunity,
  getCommunities,
} from "../controllers/communityController";
const router: Router = Router();

router.get("/users", (req, res) => {
  res.send("todo bien");
});

// router.post("/user", createUser);
router.post("/community", createCommunity);
router.get("/communities", getCommunities);

export default router;
