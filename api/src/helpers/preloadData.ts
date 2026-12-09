import { communityModule } from "./modules";

import { categoriesData, communitiesData } from "./seed/geography";
import { usersData, providerProfilesData } from "./seed/people";
import {
  jobsData,
  servicesData,
  portfoliosData,
  applicationsData,
  reviewsData,
  favoriteJobsData,
  favoriteServicesData,
  jobImagesData,
  portfolioImagesData,
  servicePortfolioData,
} from "./seed/listings";

import { createCategoryService } from "../services/categoryService";
import { createCommunityService } from "../services/communityService";
import { createLocationService } from "../services/locationService";
import { createUserService } from "../services/userService";
import { createProviderProfileService } from "../services/ProviderProfileService";
import { createJobService } from "../services/jobsService";
import { createServiceService } from "../services/ServicesService";
import { createPortfolioService } from "../services/portfolioService";
import { createApplicationService } from "../services/applicationService";
import { createReviewService } from "../services/reviewService";
import { createFavoriteJobService } from "../services/favoriteJobService";
import { createFavoriteServiceService } from "../services/favoriteServiceService";
import { createJobImageService } from "../services/jobImageService";
import { createPortfolioImageService } from "../services/portfolioImageService";
import { createServicePortfolioService } from "../services/servicePortfolioService";

export const preloadData = async () => {
  try {
    // Si ya existe la comunidad semilla, asumimos que el seed ya corrió
    // antes y no volvemos a insertar nada (evita duplicados en reinicios).
    const alreadySeeded = await communityModule.exists({
      where: { slug: "partido-de-la-costa" },
    });

    if (alreadySeeded) {
      console.log("El seed ya se corrió antes — no se vuelve a sembrar.");
      return;
    }

    // 1. Categorías — no dependen de nada.
    const categoryIdBySlug = new Map<string, string>();
    for (const category of categoriesData) {
      const created = await createCategoryService(category);
      categoryIdBySlug.set(category.slug, created.id);
    }

    // 2. Comunidades + localidades — las localidades dependen de la comunidad.
    const communityIdBySlug = new Map<string, string>();
    const locationIdByName = new Map<string, string>();
    const communityIdByLocationName = new Map<string, string>();

    for (const community of communitiesData) {
      const createdCommunity = await createCommunityService({
        name: community.name,
        slug: community.slug,
        is_active: community.is_active,
      });
      communityIdBySlug.set(community.slug, createdCommunity.id);

      for (const location of community.locations) {
        const createdLocation = await createLocationService({
          name: location.name,
          province: location.province,
          community_id: createdCommunity.id,
        });
        locationIdByName.set(location.name, createdLocation.id);
        communityIdByLocationName.set(location.name, createdCommunity.id);
      }
    }

    // 3. Usuarios — dependen de comunidad + localidad.
    const userIdByEmail = new Map<string, string>();
    for (const user of usersData) {
      const createdUser = await createUserService({
        community_id: communityIdByLocationName.get(user.locationName)!,
        location_id: locationIdByName.get(user.locationName)!,
        first_name: user.first_name,
        last_name: user.last_name,
        whatsapp: user.whatsapp,
        birth_date: user.birth_date,
        avatar_url: null,
        cv_url: null,
        role: user.role,
        is_suspended: false,
        email: user.email,
      });
      userIdByEmail.set(user.email, createdUser.id);
    }

    // 4. Perfiles de proveedor — dependen de un usuario.
    // Tienen que existir, con is_available en true, ANTES de los services
    // de abajo: createServiceService lo valida.
    for (const profile of providerProfilesData) {
      await createProviderProfileService({
        user_id: userIdByEmail.get(profile.userEmail)!,
        description: profile.description,
        is_available: true,
      });
    }

    // 5. Jobs — dependen de usuario + comunidad + categoría + localidad.
    const jobIdByTitle = new Map<string, string>();
    for (const job of jobsData) {
      const createdJob = await createJobService({
        user_id: userIdByEmail.get(job.posterEmail)!,
        community_id: communityIdByLocationName.get(job.locationName)!,
        category_id: categoryIdBySlug.get(job.categorySlug)!,
        location_id: locationIdByName.get(job.locationName)!,
        title: job.title,
        description: job.description,
        status: "open",
        deadline: job.deadline,
        is_hidden: false,
      });
      jobIdByTitle.set(job.title, createdJob.id);
    }

    // 6. Services — dependen de un usuario con perfil de proveedor
    // disponible, y ahora pueden tener varias localidades a la vez.
    const serviceIdByTitle = new Map<string, string>();
    const providerEmailByServiceTitle = new Map<string, string>();
    for (const service of servicesData) {
      // Todas las localidades de un mismo service están en la misma
      // comunidad en estos datos, así que alcanza con mirar la primera.
      const communityId = communityIdByLocationName.get(
        service.locationNames[0],
      )!;
      const locationIds = service.locationNames.map(
        (name) => locationIdByName.get(name)!,
      );

      const createdService = await createServiceService({
        user_id: userIdByEmail.get(service.providerEmail)!,
        community_id: communityId,
        category_id: categoryIdBySlug.get(service.categorySlug)!,
        location_ids: locationIds,
        title: service.title,
        description: service.description,
        price_from: service.price_from,
        is_active: true,
        is_hidden: false,
      });
      serviceIdByTitle.set(service.title, createdService.id);
      providerEmailByServiceTitle.set(service.title, service.providerEmail);
    }

    // 7. Portfolios — dependen de un usuario.
    const portfolioIdByTitle = new Map<string, string>();
    for (const portfolio of portfoliosData) {
      const createdPortfolio = await createPortfolioService({
        user_id: userIdByEmail.get(portfolio.ownerEmail)!,
        title: portfolio.title,
        description: portfolio.description,
      });
      portfolioIdByTitle.set(portfolio.title, createdPortfolio.id);
    }

    // 8. De acá en adelante, nada vuelve a depender de estos ids más abajo.

    for (const application of applicationsData) {
      await createApplicationService({
        job_id: jobIdByTitle.get(application.jobTitle)!,
        applicant_id: userIdByEmail.get(application.applicantEmail)!,
        cover_letter: application.cover_letter,
        application_status: "pending",
      });
    }

    for (const review of reviewsData) {
      const providerEmail = providerEmailByServiceTitle.get(
        review.serviceTitle,
      )!;
      await createReviewService({
        service_id: serviceIdByTitle.get(review.serviceTitle)!,
        author_id: userIdByEmail.get(review.authorEmail)!,
        reviewed_user_id: userIdByEmail.get(providerEmail)!,
        title: review.title,
        comment: review.comment,
        rating: review.rating,
      });
    }

    for (const favoriteJob of favoriteJobsData) {
      await createFavoriteJobService({
        user_id: userIdByEmail.get(favoriteJob.userEmail)!,
        job_id: jobIdByTitle.get(favoriteJob.jobTitle)!,
      });
    }

    for (const favoriteService of favoriteServicesData) {
      await createFavoriteServiceService({
        user_id: userIdByEmail.get(favoriteService.userEmail)!,
        service_id: serviceIdByTitle.get(favoriteService.serviceTitle)!,
      });
    }

    for (const jobImage of jobImagesData) {
      await createJobImageService({
        job_id: jobIdByTitle.get(jobImage.jobTitle)!,
        url: jobImage.url,
        position: jobImage.position,
      });
    }

    for (const portfolioImage of portfolioImagesData) {
      await createPortfolioImageService({
        portfolio_item_id: portfolioIdByTitle.get(
          portfolioImage.portfolioTitle,
        )!,
        url: portfolioImage.url,
        position: portfolioImage.position,
      });
    }

    for (const link of servicePortfolioData) {
      await createServicePortfolioService({
        service_id: serviceIdByTitle.get(link.serviceTitle)!,
        portfolio_id: portfolioIdByTitle.get(link.portfolioTitle)!,
      });
    }

    console.log(
      `Seed completado: ${categoriesData.length} categorías, ${communitiesData.length} comunidades, ` +
        `${usersData.length} usuarios, ${providerProfilesData.length} proveedores, ${jobsData.length} jobs, ` +
        `${servicesData.length} services y sus relaciones.`,
    );
  } catch (error) {
    console.error("Error al correr el seed:", error);
    throw error;
  }
};
