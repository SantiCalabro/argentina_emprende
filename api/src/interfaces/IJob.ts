interface IJob {
  user_id: string;
  community_id: string;
  category_id: string;
  location_id: string;
  title: string;
  description: string;
  status: string;
  deadline: string | null;
  is_hidden: boolean;
}

export default IJob;
