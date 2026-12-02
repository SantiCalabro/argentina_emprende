interface IRequest {
  category: string;
  status: string;
  title: string;
  description: string;
  locations: string[];
  created_at: string;
  applicants: number;
  username: string;
  deadline: string;
}

export default IRequest;
