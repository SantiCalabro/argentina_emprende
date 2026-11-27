import { communityModule } from "./modules";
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
    const alreadySeeded = await communityModule.exists({
      where: { slug: "partido-de-la-costa" },
    });

    if (alreadySeeded) {
      console.log("El seed ya se corrió antes — no se vuelve a sembrar.");
      return;
    }

    const plomeria = await createCategoryService({
      name: "Plomería",
      slug: "plomeria",
    });

    const disenoWeb = await createCategoryService({
      name: "Diseño Web",
      slug: "diseno-web",
    });

    const partidoDeLaCosta = await createCommunityService({
      name: "Partido de la Costa",
      slug: "partido-de-la-costa",
      is_active: true,
    });

    const sanClemente = await createLocationService({
      name: "San Clemente del Tuyú",
      province: "Buenos Aires",
      community_id: partidoDeLaCosta.id,
    });

    const santaTeresita = await createLocationService({
      name: "Santa Teresita",
      province: "Buenos Aires",
      community_id: partidoDeLaCosta.id,
    });

    const juan = await createUserService({
      community_id: partidoDeLaCosta.id,
      location_id: sanClemente.id,
      first_name: "Juan",
      last_name: "Pérez",
      whatsapp: "+5491100000001",
      birth_date: "1990-05-10",
      avatar_url: null,
      cv_url: null,
      role: "user",
      is_suspended: false,
      email: "juan@example.com",
    });

    const maria = await createUserService({
      community_id: partidoDeLaCosta.id,
      location_id: sanClemente.id,
      first_name: "María",
      last_name: "Gómez",
      whatsapp: "+5491100000002",
      birth_date: "1988-03-22",
      avatar_url: null,
      cv_url: null,
      role: "user",
      is_suspended: false,
      email: "maria@example.com",
    });

    const lucia = await createUserService({
      community_id: partidoDeLaCosta.id,
      location_id: santaTeresita.id,
      first_name: "Lucía",
      last_name: "Fernández",
      whatsapp: "+5491100000003",
      birth_date: "1995-11-02",
      avatar_url: null,
      cv_url: null,
      role: "user",
      is_suspended: false,
      email: "lucia@example.com",
    });

    await createProviderProfileService({
      user_id: maria.id,
      description: "Diseñadora web freelance con 5 años de experiencia",
      is_available: true,
    });

    const job = await createJobService({
      user_id: juan.id,
      community_id: partidoDeLaCosta.id,
      category_id: plomeria.id,
      location_id: sanClemente.id,
      title: "Necesito arreglar una pérdida de agua",
      description: "Pérdida en la cañería de la cocina, es urgente.",
      status: "open",
      deadline: null,
      is_hidden: false,
    });

    const service = await createServiceService({
      user_id: maria.id,
      community_id: partidoDeLaCosta.id,
      category_id: disenoWeb.id,
      title: "Diseño de sitios web a medida",
      description: "Sitios responsivos para emprendimientos locales.",
      price_from: 50000,
      is_active: true,
      is_hidden: false,
    });

    const portfolio = await createPortfolioService({
      user_id: maria.id,
      title: "Rediseño de e-commerce",
      description: "Rediseño completo de tienda online para un cliente local.",
    });

    await createApplicationService({
      job_id: job.id,
      applicant_id: lucia.id,
      cover_letter: "Tengo experiencia en plomería residencial.",
      application_status: "pending",
    });

    await createReviewService({
      service_id: service.id,
      author_id: lucia.id,
      reviewed_user_id: maria.id,
      title: "Excelente trabajo",
      comment: "María entendió exactamente lo que necesitaba.",
      rating: 5,
    });

    await createFavoriteJobService({
      user_id: lucia.id,
      job_id: job.id,
    });

    await createFavoriteServiceService({
      user_id: lucia.id,
      service_id: service.id,
    });

    await createJobImageService({
      job_id: job.id,
      url: "https://picsum.photos/seed/job-1/600/400",
      position: 1,
    });

    await createPortfolioImageService({
      portfolio_item_id: portfolio.id,
      url: "https://picsum.photos/seed/portfolio-1/600/400",
      position: 1,
    });

    await createServicePortfolioService({
      service_id: service.id,
      portfolio_id: portfolio.id,
    });

    console.log(
      "Seed completado: 2 categorías, 1 comunidad, 2 localidades, 3 usuarios y sus relaciones.",
    );
  } catch (error) {
    console.error("Error al correr el seed:", error);
    throw error;
  }
};
