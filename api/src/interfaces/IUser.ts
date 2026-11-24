interface IUser {
  community_id: string | null;
  location_id: string | null;
  first_name: string;
  last_name: string;
  whatsapp: string;
  birth_date: string | null;
  avatar_url: string | null;
  cv_url: string | null;
  role: string;
  is_suspended: boolean;
  email: string;
}

export default IUser;
