import { AppDataSource } from "../config/data-source";
import { Community } from "../entities/Community";
import ICommunity from "../interfaces/ICommunity";
export const createCommunityService = async (
  communityData: ICommunity,
): Promise<ICommunity> => {
  const community = {
    name: communityData.name,
    slug: communityData.slug,
    is_active: communityData.is_active,
  };
  const newCommunity =
    await AppDataSource.getRepository(Community).create(community);
  const results =
    await AppDataSource.getRepository(Community).save(newCommunity);
  return results;
};

export const deleteCommunityService = async (id: string) => {
  const community = await AppDataSource.getRepository(Community).delete(id);
  return community;
};
export const getCommunitiesService = async () => {
  const communities = await AppDataSource.getRepository(Community).find();
  return communities;
};

export const updateCommunityService = async (
  communityData: ICommunity,
  id: string,
) => {
  const community = await AppDataSource.getRepository(Community).findOneBy({
    id,
  });
  if (community) {
    AppDataSource.getRepository(Community).merge(community, communityData);
    const results = AppDataSource.getRepository(Community).save(community);
    return results;
  } else {
    return;
  }
};
