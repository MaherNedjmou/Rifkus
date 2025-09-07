import { Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#2F2F2E] via-[#1a1a19] to-[#2F2F2E] text-white py-12 px-6 w-screen relative overflow-hidden flex justify-center items-center">
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Main content */}
        <div className="mb-6">
          <p className="text-lg font-light leading-relaxed">
            Made with{" "}
            <span className="inline-block animate-pulse text-red-400 text-xl">❤️</span>{" "}
            by 
          </p>
        </div>
        
        {/* Team credits */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-8">
          <div className="group">
            <a 
              href="https://www.linkedin.com/in/mahernedjmou" 
              className="flex items-center gap-3 hover:scale-105 transition-transform duration-300"
            >
              <Linkedin 
                size={20} 
                className="group-hover:text-blue-300 transition-colors duration-300" 
              />
              <div className="text-center">
                <h3 className="text-white group-hover:text-blue-300 transition-colors">
                  Maher Nedjmou
                </h3>
                <p className="text-sm text-gray-300 mt-1">Web Developer</p>
                <div className="w-8 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
            </a>
          </div>
          
          <div className="hidden md:block w-px h-16 bg-gradient-to-b from-transparent via-white/30 to-transparent"></div>
          <div className="md:hidden w-16 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
          
          <div className="group">
            <a 
              href="https://www.linkedin.com/in/hadil-guidoum-6445b6372" 
              className="flex items-center gap-3 hover:scale-105 transition-transform duration-300"
            >
              <Linkedin 
                size={20} 
                className="group-hover:text-pink-300 transition-colors duration-300" 
              />
              <div className="text-center">
                <h3 className="text-white group-hover:text-pink-300 transition-colors">
                  Hadil Guidoum
                </h3>
                <p className="text-sm text-gray-300 mt-1">Graphic Designer</p>
                <div className="w-8 h-0.5 bg-gradient-to-r from-pink-400 to-orange-300 mx-auto mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
              </div>
            </a>
          </div>
        </div>
        
      </div>
      
      {/* Subtle glow effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-gradient-to-r from-transparent via-lime-400/30 to-transparent blur-sm"></div>
    </footer>
  );
};

export default Footer;