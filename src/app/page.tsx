import { Blogs } from '@/components/Blogs';
import { Contact } from '@/components/Contact';
import { Education } from '@/components/Education';
import { Experience } from '@/components/Experience';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { Navbar } from '@/components/Navbar';
import { Projects } from '@/components/Projects';
import { Skills } from '@/components/Skills';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { TechBackground } from '@/components/ui/TechBackground';
import { portfolioData } from '@/data/portfolio';
import { fetchGithubRepos } from '@/lib/github';
import { fetchMediumPosts } from '@/lib/medium';

export default async function Home() {
  // Fetch data
  const repos = await fetchGithubRepos('khushalt10');
  const blogs = await fetchMediumPosts('@khushalthepane2000');

  return (
    <main className="min-h-screen bg-slate-900 text-slate-50 selection:bg-blue-500/30 selection:text-blue-200 cursor-none">
      <TechBackground />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <div className="flex flex-col gap-20 pb-20 relative overflow-hidden">
        <Hero />
        <Experience />
        <Skills />
        <Projects repos={repos} />
        <Blogs blogs={blogs} />
        <Education />
        <Contact />
      </div>
      <Footer />
    </main>
  );
}
