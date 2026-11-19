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

// export const getCommunitiesService = async ():Promise<ICommunity[]> => {

// };
