import Ilocation from "../interfaces/ILocation";
import { locationModule } from "../helpers/modules";
import { Location } from "../entities/Location";

export const createLocationService = async (
  locationData: Ilocation,
): Promise<Location> => {
  const location = {
    name: locationData.name,
    province: locationData.province,
    community_id: locationData.community_id,
  };
  const newLocation = await locationModule.create(location);
  const results = await locationModule.save(newLocation);
  return results;
};

export const getLocationsService = async (): Promise<Ilocation[]> => {
  const locations = await locationModule.find();
  return locations;
};
export const getLocationsByCommunityService = async (community_id: string) => {
  try {
    const locations = await locationModule.find({
      where: { community_id: community_id },
    });
    return locations;
  } catch (error) {
    return;
  }
};

export const getLocationByIdService = async (id: string) => {
  try {
    const location = await locationModule.findOneBy({ id });
    return location;
  } catch (error) {
    return;
  }
};

export const deleteLocationService = async (id: string) => {
  try {
    const location = locationModule.delete(id);
    return location;
  } catch (error) {
    return;
  }
};

export const updateLocationService = async (
  locationData: Ilocation,
  id: string,
) => {
  const location = await locationModule.findOneBy({ id });
  console.log(location);
  if (location) {
    await locationModule.merge(location, locationData);
    const results = await locationModule.save(location);
    return results;
  }
};
