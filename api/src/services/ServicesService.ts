import { In } from "typeorm";
import IService from "../interfaces/IService";
import {
  serviceModule,
  providerModule,
  locationModule,
} from "../helpers/modules";

export const createServiceService = async (serviceData: IService) => {
  const isProvider = await providerModule.exists({
    where: {
      user_id: serviceData.user_id,
      is_available: true,
    },
  });

  if (!isProvider) {
    throw new Error("This user is not a service provider.");
  }

  const locations = await locationModule.find({
    where: { id: In(serviceData.location_ids) },
  });

  const service = {
    user_id: serviceData.user_id,
    community_id: serviceData.community_id,
    category_id: serviceData.category_id,
    title: serviceData.title,
    description: serviceData.description,
    price_from: serviceData.price_from,
    is_active: serviceData.is_active,
    is_hidden: serviceData.is_hidden,
    locations,
  };

  const newService = serviceModule.create(service);
  const results = await serviceModule.save(newService);
  return results;
};

export const getAllServiceService = async () => {
  const allServices = await serviceModule.find({
    relations: {
      user: true,
      review: { author: true },
      locations: true,
      service_portfolio: {
        portfolio: {
          portfolio_images: true,
        },
      },
    },
  });
  return allServices;
};

export const getServiceByIdService = async (id: string) => {
  const service = await serviceModule.findOne({
    where: { id },
    relations: {
      user: true,
      review: { author: true },
      locations: true,
      category: true,
      service_portfolio: {
        portfolio: {
          portfolio_images: true,
        },
      },
    },
  });
  return service;
};

export const getServicesByUserService = async (user_id: string) => {
  const services = await serviceModule.find({
    where: {
      user_id: user_id,
    },
    relations: {
      user: true,
      review: { author: true },
      locations: true,
      category: true,
      service_portfolio: {
        portfolio: {
          portfolio_images: true,
        },
      },
    },
  });
  return services;
};

export const getServiceByCommunityService = async (community_id: string) => {
  const allServices = await serviceModule.find({
    relations: {
      user: true,
      review: { author: true },
      locations: true,
      category: true,
      service_portfolio: {
        portfolio: {
          portfolio_images: true,
        },
      },
    },
    where: {
      community_id,
    },
  });
  return allServices;
};

export const updateServiceService = async (
  id: string,
  serviceData: IService,
) => {
  const service = await serviceModule.findOneBy({ id });
  if (service) {
    const update = await serviceModule.merge(service, serviceData);
    const results = await serviceModule.save(update);
    return results;
  }
};

export const deleteServiceService = async (id: string) => {
  const service = await serviceModule.delete(id);
  return service;
};
