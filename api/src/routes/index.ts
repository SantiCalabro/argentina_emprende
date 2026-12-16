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
  getLocationsByCommunity,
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
  getJobById,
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
import {
  createService,
  deleteService,
  getAllServices,
  getServiceById,
  getServicesByCommunity,
  getServicesByUser,
  updateService,
} from "../controllers/ServiceController";
import {
  createPortfolio,
  deletePortfolio,
  getPortfolioByUser,
  updatePortfolio,
} from "../controllers/portfolioController";
import {
  createReview,
  deleteReview,
  getAllReviewsByService,
  updateReview,
} from "../controllers/reviewController";
import {
  createFavoriteJob,
  deleteFavoriteJob,
  getAllFavoriteJobsByUser,
} from "../controllers/favoriteJob";
import {
  createFavoriteService,
  deleteFavoriteService,
  getAllFavoriteServicesByUser,
} from "../controllers/favoriteService";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  updateCategory,
} from "../controllers/categoryController";
import {
  createJobImage,
  deleteJobImage,
  getAllJobImages,
} from "../controllers/jobImageController";
import {
  createPortfolioImage,
  deletePortfolioImage,
  getAllPortfolioImages,
} from "../controllers/portfolioImageController";
import {
  createServicePortfolio,
  deleteServicePortfolio,
} from "../controllers/servicePortfolioController";

const router: Router = Router();

router.post("/community", createCommunity);
router.get("/communities", getCommunities);
router.get("/community/:id", getCommunityById);
router.delete("/community/:id", deleteCommunity);
router.put("/community/:id", updateCommunities);

router.get("/locations", getLocations);
router.get("/location/:id", getLocationById);
router.get("/locations/community/:community_id", getLocationsByCommunity);
router.post("/location", createLocation);
router.delete("/location/:id", deleteLocation);
router.put("/location/:id", updateLocation);

router.get("/users", getAllUsers);
router.get("/user/:id", getUserById);
router.post("/user", createUser);
router.delete("/user/:id", deleteUser);
router.put("/user/:id", updateUser);

router.post("/job", createJob);
router.get("/job/:id", getJobById);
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

router.get("/services", getAllServices);
router.get("/service/:id", getServiceById);
router.get("/services/community/:community_id", getServicesByCommunity);
router.get("/services/user/:user_id", getServicesByUser);
router.post("/service", createService);
router.put("/service/:id", updateService);
router.delete("/service/:id", deleteService);

router.get("/portfolios/:user_id", getPortfolioByUser);
router.put("/portfolio/:id", updatePortfolio);
router.delete("/portfolio/:id", deletePortfolio);
router.post("/portfolio", createPortfolio);

router.get("/reviews/:service_id", getAllReviewsByService);
router.post("/review", createReview);
router.put("/review/:id", updateReview);
router.delete("/review/:id", deleteReview);

router.get("/favorite-jobs/:user_id", getAllFavoriteJobsByUser);
router.post("/favorite-job", createFavoriteJob);
router.delete("/favorite-job/:id", deleteFavoriteJob);

router.get("/favorite-service/:user_id", getAllFavoriteServicesByUser);
router.post("/favorite-service", createFavoriteService);
router.delete("/favorite-service/:id", deleteFavoriteService);

router.get("/categories", getAllCategories);
router.post("/category", createCategory);
router.delete("/category/:id", deleteCategory);
router.put("/category/:id", updateCategory);

router.get("/job-images/:job_id", getAllJobImages);
router.post("/job-image", createJobImage);
router.delete("/job-image/:id", deleteJobImage);

router.get("/portfolio-images/:portfolio_item_id", getAllPortfolioImages);
router.post("/portfolio-image", createPortfolioImage);
router.delete("/portfolio-image/:id", deletePortfolioImage);

router.post("/service-portfolio", createServicePortfolio);
router.delete("/service-portfolio/:id", deleteServicePortfolio);
export default router;
