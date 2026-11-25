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
import {
  createJob,
  deleteJob,
  getAllJobs,
  getAllJobsByCommunity,
  getAllJobsByLocation,
  getAllJobsByUser,
  updateJob,
} from "../controllers/jobsController";
import {
  createApplication,
  deleteApplication,
  getAllApplications,
  getAllApplicationsByApplicant,
  updateApplication,
} from "../controllers/ApplicationController";
import {
  createProviderProfile,
  deleteProviderProfile,
  updateProviderProfile,
} from "../controllers/ProviderProfileController";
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

router.post("/job", createJob);
router.get("/jobs", getAllJobs);
router.get("/jobs/user/:user_id", getAllJobsByUser);
router.get("/jobs/location/:location_id", getAllJobsByLocation);
router.get("/jobs/community/:community_id", getAllJobsByCommunity);
router.put("/job/:id", updateJob);
router.delete("/job/:id", deleteJob);

router.post("/application", createApplication);
router.get("/applications/job/:job_id", getAllApplications);
router.get(
  "/applications/applicant/:applicant_id",
  getAllApplicationsByApplicant,
);
router.put("/application/:id", updateApplication);
router.delete("/application/:id", deleteApplication);

router.post("/provider", createProviderProfile);
router.put("/provider/:id", updateProviderProfile);
router.delete("/provider/:id", deleteProviderProfile);
export default router;
