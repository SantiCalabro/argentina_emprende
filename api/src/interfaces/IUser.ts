interface IUser {
  community_id: string;
  location_id: string;
  first_name: string;
  last_name: string;
  whatsapp: string;
  birth_date: string;
  avatar_url: string;
  cv_url: string;
  role: string;
  is_suspended: boolean;
  active: boolean;
  email: string;
}

export default IUser;
