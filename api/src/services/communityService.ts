import ICommunity from "../interfaces/ICommunity";
import { communityModule } from "../helpers/modules";
import { Community } from "../entities/Community";
export const createCommunityService = async (
  communityData: ICommunity,
): Promise<Community> => {
  const community = {
    name: communityData.name,
    slug: communityData.slug,
    is_active: communityData.is_active,
  };
  const newCommunity = await communityModule.create(community);
  const results = await communityModule.save(newCommunity);
  return results;
};

export const deleteCommunityService = async (id: string) => {
  const community = await communityModule.delete(id);
  return community;
};
export const getCommunitiesService = async () => {
  const communities = await communityModule.find({
    relations: {
      locations: true,
    },
  });
  return communities;
};
export const getCommunityByIdService = async (id: string) => {
  const community = await communityModule.findOneBy({
    id,
  });

  return community;
};

export const updateCommunityService = async (
  communityData: ICommunity,
  id: string,
) => {
  const community = await communityModule.findOneBy({
    id,
  });
  if (community) {
    await communityModule.merge(community, communityData);
    const results = communityModule.save(community);
    return results;
  } else {
    return;
  }
};
