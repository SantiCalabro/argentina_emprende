import { Request, Response } from "express";
import {
  createServiceService,
  deleteServiceService,
  getAllServiceService,
  getServiceByCommunityService,
  getServiceByIdService,
  getServicesByUserService,
  updateServiceService,
} from "../services/ServicesService";

export const getAllServices = async (req: Request, res: Response) => {
  try {
    const services = await getAllServiceService();
    if (services.length) {
      res.status(200).json(services);
    } else {
      res.status(200).send("No services found");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getServiceById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      const service = await getServiceByIdService(id);
      res.status(200).json(service);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getServicesByUser = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.params;
    if (typeof user_id === "string") {
      const services = await getServicesByUserService(user_id);
      if (services.length) {
        res.status(200).json(services);
      } else {
        res.status(200).send("No services found for this user");
      }
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getServicesByCommunity = async (req: Request, res: Response) => {
  try {
    const { community_id } = req.params;
    if (typeof community_id === "string") {
      const services = await getServiceByCommunityService(community_id);
      if (services.length) {
        res.status(200).json(services);
      } else {
        res.status(200).send("No services found for this community");
      }
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const createService = async (req: Request, res: Response) => {
  try {
    const newService = await createServiceService(req.body);
    res.status(200).json(newService);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const updateService = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      const service = await updateServiceService(id, req.body);
      res.status(200).json(service);
    }
  } catch (error) {
    res.status(400).json(error);
  }
};

export const deleteService = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (typeof id === "string") {
      await deleteServiceService(id);
      res.status(200).send("Service deleted successfully");
    }
  } catch (error) {
    res.status(400).json(error);
  }
};
