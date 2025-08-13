import { Facebook, Twitter, Linkedin, Github } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-primary text-white py-6 px-4 mt-12">
      <div className="container mx-auto max-w-5xl flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm">
          © {new Date().getFullYear()} Aniket Kole. All Rights Reserved.
        </p>

        <div className="flex gap-4">
          <a href="#" className="hover:text-gray-300">
            <Facebook className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <Twitter className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <Linkedin className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <Github className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
