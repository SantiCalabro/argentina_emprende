interface IUser {
  id: string;
  community_id: string;
  location_id: string;
  first_name: string;
  last_name: string;
  email: string;
  whatsapp: string;
  birth_date: string;
  avatar_url: string | null;
  cv_url: string | null;
  role: string;
  is_suspended: boolean;
  createdAt: string;
  updatedAt: string;
}

export default IUser;
