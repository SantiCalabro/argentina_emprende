interface IService {
  user_id: string;
  community_id: string;
  category_id: string;
  location_ids: string[];
  title: string;
  description: string;
  price_from: number;
  is_active: boolean;
  is_hidden: boolean;
}

export default IService;
