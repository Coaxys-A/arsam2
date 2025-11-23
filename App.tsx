import React, { useState } from 'react';
import { ThemeProvider } from './components/theme-provider';
import { ThemeToggle } from './components/ui/theme-toggle';
import { Sidebar, SidebarBody, SidebarLink } from './components/ui/sidebar';
import { 
  LayoutDashboard, 
  UserCog, 
  Settings, 
  LogOut, 
  Mail, 
  Linkedin, 
  Github, 
  Twitter, 
  CheckCircle2, 
  Send, 
  Code2, 
  Briefcase, 
  Award, 
  Cpu,
  Box, 
  Lock, 
  Search, 
  Sparkles 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from './lib/utils';
import { DotScreenShader } from './components/ui/dot-shader-background';
import { AnimatedHero } from './components/ui/animated-hero';
import { ContainerScroll } from './components/ui/container-scroll-animation';
import { GlowingEffect } from './components/ui/glowing-effect';
import { Awards } from './components/ui/award';
import { Footer } from './components/ui/footer-section';
import { Input } from './components/ui/input';
import { Textarea } from './components/ui/textarea';
import { InteractiveHoverButton } from './components/ui/interactive-hover-button';
import AnimatedTextCycle from './components/ui/animated-text-cycle';

// --- Sub-components for Sections ---

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <DotScreenShader />
      </div>
      <div className="relative z-10 w-full">
        <AnimatedHero />
        <div className="mt-8 flex justify-center">
             <h2 className="text-2xl md:text-3xl font-light text-center text-muted-foreground max-w-4xl px-4">
                I am a <AnimatedTextCycle 
                    words={[
                        "Full Stack Developer",
                        "UI/UX Designer",
                        "Problem Solver",
                        "Tech Enthusiast",
                        "React Expert"
                    ]}
                    interval={3000}
                    className="text-primary font-semibold" 
                /> based in San Francisco.
            </h2>
        </div>
      </div>
    </section>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 bg-background relative z-10">
      <div className="container mx-auto px-4">
        <ContainerScroll
          titleComponent={
            <>
              <h1 className="text-4xl font-semibold text-black dark:text-white">
                Featured Project: <br />
                <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">
                  AI Analytics Dashboard
                </span>
              </h1>
            </>
          }
        >
           <div className="w-full h-full bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center text-white">
               <div className="text-center">
                   <Cpu className="w-20 h-20 mx-auto mb-4 opacity-50" />
                   <p className="text-xl">Project Screenshot Placeholder</p>
                   <p className="text-sm text-slate-400">Next.js, Tailwind, Framer Motion</p>
               </div>
           </div>
        </ContainerScroll>
      </div>
    </section>
  );
};

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={cn("min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect
          spread={40}
          glow={true}
          disabled={false}
          proximity={64}
          inactiveZone={0.01}
          borderWidth={3}
        />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-6">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">
              {icon}
            </div>
            <div className="space-y-3">
              <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                {title}
              </h3>
              <h2 className="[&_b]:md:font-semibold [&_strong]:md:font-semibold font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

const SkillsSection = () => {
    return (
        <section id="skills" className="py-20 bg-neutral-50 dark:bg-neutral-900">
            <div className="container mx-auto px-4 max-w-6xl">
                 <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">Technical Expertise</h2>
                 <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[34rem] xl:grid-rows-2">
                    <GridItem
                        area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
                        icon={<Code2 className="h-4 w-4" />}
                        title="Frontend Development"
                        description="Expertise in React, Next.js, TypeScript, and Tailwind CSS to build responsive and accessible interfaces."
                    />
                    <GridItem
                        area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
                        icon={<Box className="h-4 w-4" />}
                        title="Backend Architecture"
                        description="Solid foundation in Node.js, Express, Python, and database management with PostgreSQL and MongoDB."
                    />
                    <GridItem
                        area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
                        icon={<Lock className="h-4 w-4" />}
                        title="Security & Auth"
                        description="Implementing secure authentication flows (OAuth, JWT) and best practices for data protection."
                    />
                    <GridItem
                        area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
                        icon={<Sparkles className="h-4 w-4" />}
                        title="UI/UX Design"
                        description="Creating intuitive and engaging user experiences with a focus on micro-interactions and modern aesthetics."
                    />
                    <GridItem
                        area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
                        icon={<Search className="h-4 w-4" />}
                        title="SEO & Performance"
                        description="Optimizing applications for search engines and ensuring high performance metrics (Core Web Vitals)."
                    />
                </ul>
            </div>
        </section>
    )
}

const AwardsSection = () => {
    return (
        <section className="py-20 bg-background">
             <div className="container mx-auto px-4">
                 <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground">Recognition</h2>
                 <div className="flex flex-wrap justify-center gap-10">
                    <Awards
                        variant="award"
                        title="WINNER"
                        subtitle="Best Developer Portfolio"
                        recipient="Arsam Sabbagh"
                        date="2024" 
                        level="gold" 
                    />
                     <Awards
                        variant="badge"
                        title="CERTIFIED"
                        subtitle="Full Stack Master"
                        recipient="Arsam Sabbagh"
                        date="2023" 
                        level="platinum" 
                    />
                 </div>
             </div>
        </section>
    )
}

const ContactSection = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
      });
      const [errors, setErrors] = useState<any>({});
      const [isSubmitted, setIsSubmitted] = useState(false);
    
      const validateForm = (): boolean => {
        const newErrors: any = {};
        let isValid = true;
    
        if (!formData.name.trim()) {
          newErrors.name = 'Name is required';
          isValid = false;
        }
    
        if (!formData.email.trim()) {
          newErrors.email = 'Email is required';
          isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          newErrors.email = 'Valid email required';
          isValid = false;
        }
    
        if (!formData.message.trim()) {
          newErrors.message = 'Message is required';
          isValid = false;
        }
    
        setErrors(newErrors);
        return isValid;
      };
    
      const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
          setIsSubmitted(true);
          setErrors({});
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => setIsSubmitted(false), 3000);
        }
      };

    return (
        <section id="contact" className="py-20 bg-neutral-50 dark:bg-neutral-900">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold mb-6 text-foreground">Let's create something amazing together.</h2>
                        <p className="text-muted-foreground mb-8 text-lg">
                            Ready to start your next project? Get in touch for a consultation or just to say hi.
                        </p>
                        <div className="flex gap-4">
                             <InteractiveHoverButton text="LinkedIn" className="w-32" />
                             <InteractiveHoverButton text="GitHub" className="w-32" />
                        </div>
                    </div>
                    <div className="bg-background p-8 rounded-2xl border shadow-lg">
                        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                            <div>
                              <Input
                                placeholder="Name"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                className={cn(errors.name && "border-red-500")}
                              />
                               {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                            </div>
                            <div>
                              <Input
                                type="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                className={cn(errors.name && "border-red-500")}
                              />
                               {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                            </div>
                            <div>
                              <Textarea
                                placeholder="Tell me about your project..."
                                value={formData.message}
                                onChange={(e) => setFormData({...formData, message: e.target.value})}
                                className={cn("min-h-[120px]", errors.name && "border-red-500")}
                              />
                               {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                            </div>
                            <button 
                                type="submit"
                                className="w-full bg-primary text-primary-foreground h-10 rounded-md font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                                disabled={isSubmitted}
                            >
                                {isSubmitted ? (
                                    <>Sent <CheckCircle2 className="w-4 h-4" /></>
                                ) : (
                                    <>Send Message <Send className="w-4 h-4" /></>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}


// --- Main Layout ---

const Logo = () => {
  return (
    <div className="font-normal flex space-x-2 items-center text-sm text-black py-1 relative z-20">
      <div className="h-5 w-6 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm flex-shrink-0" />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="font-medium text-black dark:text-white whitespace-pre"
      >
        Arsam Sabbagh
      </motion.span>
    </div>
  );
};

const LogoIcon = () => {
  return (
    <div className="font-normal flex space-x-2 items-center text-sm text-black py-1 relative z-20">
      <div className="h-5 w-6 bg-black dark:bg-white rounded-br-lg rounded-tr-sm rounded-tl-lg rounded-bl-sm flex-shrink-0" />
    </div>
  );
};

export default function App() {
  const [open, setOpen] = useState(false);
  
  const links = [
    {
      label: "Home",
      href: "#home",
      icon: (
        <LayoutDashboard className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: "Skills",
      href: "#skills",
      icon: (
        <Code2 className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: "Projects",
      href: "#projects",
      icon: (
        <Briefcase className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
    {
      label: "Contact",
      href: "#contact",
      icon: (
        <Mail className="text-neutral-700 dark:text-neutral-200 h-5 w-5 flex-shrink-0" />
      ),
    },
  ];

  return (
    <ThemeProvider defaultTheme="dark" storageKey="arsam-portfolio-theme">
      <div className={cn(
        "flex flex-col md:flex-row bg-neutral-100 dark:bg-neutral-900 w-full flex-1 mx-auto border-neutral-200 dark:border-neutral-700 overflow-hidden h-screen"
      )}>
        <Sidebar open={open} setOpen={setOpen}>
          <SidebarBody className="justify-between gap-10 border-r border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-950">
            <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
              {open ? <Logo /> : <LogoIcon />}
              <div className="mt-8 flex flex-col gap-2">
                {links.map((link, idx) => (
                  <SidebarLink key={idx} link={link} onClick={() => setOpen(false)} />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4">
               <ThemeToggle />
               <div className="text-xs text-muted-foreground opacity-50">
                   v2.0.0
               </div>
            </div>
          </SidebarBody>
        </Sidebar>
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-background text-foreground relative">
           <HeroSection />
           <ProjectsSection />
           <SkillsSection />
           <AwardsSection />
           <ContactSection />
           <Footer />
        </main>
      </div>
    </ThemeProvider>
  );
}
