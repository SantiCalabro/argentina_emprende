import { Router } from "express";
// import { createUser } from "../controllers/userController";
const router: Router = Router();

router.get("/users", (req, res) => {
  res.send("todo bien");
});

// router.post("/user", createUser);

export default router;
