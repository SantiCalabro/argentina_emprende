import { Router } from "express";
import {
  createCommunity,
  deleteCommunity,
  getCommunities,
  getCommunityById,
  updateCommunities,
} from "../controllers/communityController";
import {
  createLocation,
  deleteLocation,
  getLocationById,
  getLocations,
  updateLocation,
} from "../controllers/locationController";
import {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "../controllers/userController";
const router: Router = Router();

// router.post("/user", createUser);
router.post("/community", createCommunity);
router.get("/communities", getCommunities);
router.get("/community/:id", getCommunityById);
router.delete("/community", deleteCommunity);
router.put("/community/:id", updateCommunities);

router.get("/locations", getLocations);
router.get("/location/:id", getLocationById);
router.post("/location", createLocation);
router.delete("/location/:id", deleteLocation);
router.put("/location/:id", updateLocation);

router.get("/users", getAllUsers);
router.get("/user/:id", getUserById);
router.post("/user", createUser);
router.delete("/user/:id", deleteUser);
router.put("/user/:id", updateUser);
export default router;
