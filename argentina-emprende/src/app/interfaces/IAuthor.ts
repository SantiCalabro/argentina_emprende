interface IAuthor {
  id: string;
  community_id: string;
  location_id: string;
  first_name: string;
  last_name: string;
  email: string;
  whatsapp: string;
  birth_date: string;
  avatar_url: string;
  cv_url: string;
  role: string;
  is_suspended: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export default IAuthor;
