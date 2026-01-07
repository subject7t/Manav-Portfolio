import React from 'react';
import './index.css';
import {
  Film,
  Layers,
  Sparkles,
  PenTool,
  Palette,
  Video,
  TrendingUp,
  Megaphone
} from 'lucide-react';

const Navbar = () => (
  <header className="nav-wrapper">
    <div className="container nav-container">
      <div className="logo-container">
        <img src="/logo.png" alt="Aperture Motion Logo" className="logo-img" />
      </div>
      <nav className="nav-links">
        <a href="#about">About</a>
        <a href="#portfolio">Portfolio</a>
        <a href="#skills">Skills</a>
      </nav>
    </div>
  </header>
);

const Hero = () => (
  <section id="about" className="hero">
    <div className="container">
      <span className="badge">Video Editor & Motion Designer</span>
      <h1>🎬 <span>Video Editing</span> & <br />Motion Graphics</h1>
      <p>
        I am a video editor and motion graphics creator specializing in explainer videos, marketing content, and short-form storytelling.
        I work with AI animation tools (Kling + ChatGPT) and editing platforms like Canva and Filmora to create engaging, fast-paced videos for brands.
      </p>
    </div>
  </section>
);

const VideoCard = ({ videoId, title, description, roles, isLandscape }) => {
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;
  return (
    <div className="video-card">
      <div className={`video-container ${isLandscape ? 'landscape' : ''}`}>
        <iframe
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div className="video-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="role-tags">
          {roles.map((role, idx) => (
            <span key={idx} className="role-tag">{role}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

const PortfolioSection = ({ id, title, description, videos }) => (
  <section id={id}>
    <div className="container">
      <div className="section-header">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="portfolio-grid">
        {videos.map((vid, idx) => (
          <VideoCard key={idx} {...vid} />
        ))}
      </div>
    </div>
  </section>
);

const Skills = () => {
  const skills = [
    { name: "Video Editing", Icon: Film },
    { name: "Motion Graphics", Icon: Layers },
    { name: "AI Animation (Kling)", Icon: Sparkles },
    { name: "Scripting (ChatGPT)", Icon: PenTool },
    { name: "Canva (Advanced)", Icon: Palette },
    { name: "Filmora", Icon: Video },
    { name: "Shorts Optimization", Icon: TrendingUp },
    { name: "Marketing Content", Icon: Megaphone }
  ];

  return (
    <section id="skills">
      <div className="container">
        <div className="section-header">
          <h2>🛠 Tools & Skills</h2>
          <p>Specialized tools and techniques I use to bring digital stories to life.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill, idx) => (
            <div key={idx} className="skill-card">
              <skill.Icon className="skill-icon" size={32} />
              <h4>{skill.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

function App() {
  const sections = [
    {
      id: "explainer-short",
      title: "🔹 ENGAGING EXPLAINER (Short-Form)",
      description: "A concise and engaging explainer short designed to deliver information quickly through pacing and clear visuals.",
      videos: [
        {
          videoId: "gthsVKSpjfM",
          title: "Explainer Short",
          description: "Engagement optimization for digital platforms.",
          roles: ["Video editing", "Visual flow", "Engagement optimization"],
          isLandscape: false
        }
      ]
    },
    {
      id: "ai-animation",
      title: "🔹 EXPLAINER / MARKETING (AI Animation)",
      description: "AI-assisted marketing videos created using Kling for animation and ChatGPT for scripting support.",
      videos: [
        {
          videoId: "b0THXHH1yvo",
          title: "AI Marketing v1",
          description: "Modern marketing aesthetics for social media.",
          roles: ["Script structuring", "AI animation", "Editing"],
          isLandscape: false
        },
        {
          videoId: "bkTp-N8csOY",
          title: "AI Marketing v2",
          description: "Visual storytelling through AI-assisted workflows.",
          roles: ["Script structuring", "AI animation", "Timing"],
          isLandscape: false
        },
        {
          videoId: "QP_ZrkZ8LNM",
          title: "AI Marketing v3",
          description: "Simplifying complex concepts.",
          roles: ["AI workflow", "Editing", "Pacing"],
          isLandscape: false
        }
      ]
    },
    {
      id: "motion-graphics-canva",
      title: "🔹 MOTION GRAPHIC ANIMATION (Canva)",
      description: "Motion graphic videos created in Canva, focusing on clean typography and animated elements.",
      videos: [
        {
          videoId: "e_TXP2R6Fp0",
          title: "Canva Motion v1",
          description: "Layout animation and visual consistency.",
          roles: ["Motion design", "Typography", "Branding"],
          isLandscape: false
        },
        {
          videoId: "6KkOdDDHCxo",
          title: "Canva Motion v2",
          description: "Clean typography and seamless transitions.",
          roles: ["Motion design", "Layout animation"],
          isLandscape: false
        },
        {
          videoId: "Id8c2ypsQUI",
          title: "Promotional Content",
          description: "Visually appealing layouts for marketing.",
          roles: ["Motion design", "Layout animation"],
          isLandscape: true
        },
        {
          videoId: "zGo3Ihp4wIg",
          title: "Explainer Layout",
          description: "Animation focus for informative content.",
          roles: ["Layout animation", "Typography"],
          isLandscape: true
        },
        {
          videoId: "U9oT1N6KwM0",
          title: "Visual Branding",
          description: "Motion elements for brand storytelling.",
          roles: ["Motion design", "Visual consistency"],
          isLandscape: true
        }
      ]
    },
    {
      id: "motion-graphics-filmora",
      title: "🔹 MOTION GRAPHICS (Filmora)",
      description: "Short-form marketing videos edited in Filmora, using text animation and rhythm-based cuts.",
      videos: [
        {
          videoId: "Ora3M9hc1p8",
          title: "Filmora Edit v1",
          description: "Rhythm-based cuts for promotional messages.",
          roles: ["Editing", "Motion graphics", "Visual pacing"],
          isLandscape: false
        },
        {
          videoId: "5ryulQVPql4",
          title: "Filmora Edit v2",
          description: "Text animation and clear delivery.",
          roles: ["Editing", "Motion graphics", "Short-form"],
          isLandscape: false
        },
        {
          videoId: "AtRbnTkN5vA",
          title: "Filmora Edit v3",
          description: "Optimized for social media engagement.",
          roles: ["Visual pacing", "Short-form optimization"],
          isLandscape: false
        },
        {
          videoId: "ILdptfB2XhE",
          title: "Filmora Edit v4",
          description: "Effective promotional messaging.",
          roles: ["Editing", "Motion graphics"],
          isLandscape: false
        }
      ]
    },
    {
      id: "marketing-advertising",
      title: "🔹 MARKETING / ADVERTISING SHORT",
      description: "Marketing advertisement shorts designed for social media, focusing on quick hooks.",
      videos: [
        {
          videoId: "GrB3_r04BhY",
          title: "Ad Short",
          description: "Quick hooks and brand-friendly presentation.",
          roles: ["Ad editing", "Visual storytelling", "Engagement"],
          isLandscape: false
        }
      ]
    }
  ];

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <main id="portfolio">
        {sections.map(section => (
          <PortfolioSection key={section.id} {...section} />
        ))}
      </main>
      <Skills />
      <footer>
        <div className="container">
          <p>© {new Date().getFullYear()} Video Editor Portfolio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
