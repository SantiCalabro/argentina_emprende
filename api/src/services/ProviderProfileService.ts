import IProviderProfile from "../interfaces/IProviderProfile";
import { providerModule } from "../helpers/modules";

export const createProviderProfileService = async (
  profileData: IProviderProfile,
) => {
  const profile = {
    user_id: profileData.user_id,
    description: profileData.description,
    is_available: profileData.is_available,
  };

  const profileExists = await providerModule.exists({
    where: {
      user_id: profileData.user_id,
    },
  });
  if (!profileExists) {
    const createProfile = await providerModule.create(profile);
    const results = await providerModule.save(createProfile);
    return results;
  } else {
    throw new Error("Provider profile already exists for this user");
  }
};

export const deleteProviderProfileService = async (id: string) => {
  const deleteProfile = await providerModule.delete(id);
  return deleteProfile;
};

export const updateProviderProfileService = async (
  id: string,
  appData: IProviderProfile,
) => {
  const profile = await providerModule.findOneBy({ id });
  if (profile) {
    const updateProfile = await providerModule.merge(profile, appData);
    const results = await providerModule.save(updateProfile);
    return results;
  }
};
