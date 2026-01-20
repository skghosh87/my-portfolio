export interface Project {
  id: number;
  title: string;
  category: "Web Application" | "Mobile Application";
  description: string;
  image: string;
  github: string;
  demo: string;
}
