import { useState, useEffect, useMemo } from 'react';
import { ArrowDown, Download, Mail, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBackground from '@/assets/hero-background.jpg';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Generate particle positions once so they don't jump on re-render
  const particles = useMemo(
    () =>
      [...Array(24)].map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 4 + Math.random() * 6,
        delay: Math.random() * 6,
        duration: 8 + Math.random() * 8,
      })),
    []
  );

  const revealClass = `transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-8 blur-sm'}`;

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1)), url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Animated background overlay */}
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      
      {/* Soft drifting glow blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-blob" />
        <div className="absolute -bottom-24 -right-24 w-[28rem] h-[28rem] rounded-full bg-secondary/20 blur-3xl animate-blob [animation-delay:-6s]" />
      </div>

      {/* Floating particles animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute animate-float-particle"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              animationDelay: `-${p.delay}s`,
              animationDuration: `${p.duration}s`
            }}
          >
            <div className="bg-primary/30 rounded-full" style={{ width: p.size, height: p.size }} />
          </div>
        ))}
      </div>

      {/* Small rocket flying across the hero */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute left-0 bottom-[15%] opacity-0 animate-rocket-fly [animation-delay:2s]">
          <div className="flex items-center -rotate-[30deg]">
            <div className="h-0.5 w-12 rounded-full bg-gradient-to-r from-transparent to-primary/60" />
            <div className="h-1.5 w-1.5 rounded-full bg-secondary/80 blur-[1px] animate-pulse" />
            <Rocket className="h-5 w-5 text-primary rotate-45 drop-shadow-md" />
          </div>
        </div>
      </div>

      <div className="section-container relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main content */}
          <div>
            <h1 className={`text-5xl md:text-7xl font-bold mb-6 leading-tight ${revealClass}`} style={{ transitionDelay: '100ms' }}>
              <span className="gradient-text animate-gradient-shift">
                Lits Bandiala
              </span>
            </h1>
            
            <h2 className={`text-2xl md:text-3xl font-medium text-muted-foreground mb-8 ${revealClass}`} style={{ transitionDelay: '300ms' }}>
              Graphic Designer | Multimedia |
            </h2>
            
            <p className={`text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed ${revealClass}`} style={{ transitionDelay: '500ms' }}>
              I am a Graphic Designer. Currently working as a Marketing Specialist in Multimedia 
              in the first billionaire cooperative in Bukidnon, Bukidnon
              Government Employees Multi-purpose Cooperative (BUGEMCO).
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center ${revealClass}`} style={{ transitionDelay: '700ms' }}>
              <Button 
                onClick={scrollToContact}
                className="btn-hero group"
                size="lg"
              >
                <Mail className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Hire Me
              </Button>
              
              <a 
                href="https://drive.google.com/file/d/1ubzKAfffrbD2V6ehUsj8hx8OqICErgFw/view?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button 
                  variant="outline" 
                  size="lg"
                  className="group border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Download className="mr-2 h-5 w-5 group-hover:translate-y-0.5 transition-transform" />
                  View/Download Resume
                </Button>
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <button 
              onClick={scrollToAbout}
              className="animate-bounce hover:text-primary transition-colors duration-300"
              aria-label="Scroll down to about section"
            >
              <ArrowDown className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;