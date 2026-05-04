import Navbar from "../components/portfolio/Navbar";
import HeroSection from "../components/portfolio/HeroSection";
import AboutSection from "../components/portfolio/AboutSection";
import SkillsSection from "../components/portfolio/SkillsSection";
import ProjectsSection from "../components/portfolio/ProjectsSection";
import ExperienceSection from "../components/portfolio/ExperienceSection";
import EducationSection from "../components/portfolio/EducationSection";
import ContactFooter from "../components/portfolio/ContactFooter";

const HERO_IMAGE =
  "https://media.base44.com/images/public/69f83120277e48fddadeadaa/f22c9bbfc_generated_926899d1.png";

const PROJECTS = [
  {
    title: "Reserve Book System",
    stack: "Go \u00B7 RESTful API \u00B7 SQL \u00B7 MVC Architecture",
    problem:
      "The university needed a centralized system for students to browse, reserve, and manage library book checkouts\u2014replacing a manual, error-prone process that led to scheduling conflicts and lost inventory tracking.",
    solution:
      "Built a backend service in Go using RESTful API conventions with structured route handlers, SQL-backed data persistence, and clear separation of concerns. Implemented user authentication, reservation lifecycle management, and database query optimization for concurrent access.",
    contributions: [
      "Designed and implemented the full RESTful API layer with proper HTTP methods and status codes.",
      "Built database schemas for users, books, and reservations with referential integrity constraints.",
      "Implemented input validation, error handling middleware, and reservation conflict detection.",
      "Gained hands-on experience in UI design and end-to-end system integration.",
    ],
    impact:
      "Delivered a functional full-stack reservation system, demonstrating proficiency in Go backend development, relational database design, and API architecture.",
    image:
      "https://media.base44.com/images/public/69f83120277e48fddadeadaa/6ab85f1d3_generated_887815da.png",
  },
  {
    title: "Codebase Architecture Migration",
    stack:
      "Component-Based Architecture \u00B7 Database Consolidation \u00B7 Agile",
    problem:
      "The existing production codebase at Gofive Co., Ltd. used a monolithic modular structure coupled with a fragmented multi-database setup, creating maintenance overhead, inconsistent data access patterns, and slower onboarding for new developers.",
    solution:
      "Led the transition from a modular architecture to a component-based structure, decoupling shared logic into reusable, independently testable units. Simultaneously migrated from multiple scattered databases to a single centralized data store with unified access layers.",
    contributions: [
      "Mapped the dependency graph of the existing modular codebase and designed a component-based migration plan.",
      "Refactored data access layers to point to the centralized database while maintaining backward compatibility during the transition.",
      "Documented architectural decisions and migration patterns for the engineering knowledge base.",
      "Delivered changes incrementally across Agile sprints, minimizing disruption to ongoing feature work.",
    ],
    impact:
      "Reduced codebase complexity and eliminated redundant data synchronization, resulting in faster development cycles and a cleaner architecture for the team to build upon.",
    image:
      "https://media.base44.com/images/public/69f83120277e48fddadeadaa/f20e7aab4_generated_470b4071.png",
  },
];

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-background text-foreground font-sans">
      <Navbar />
      <HeroSection heroImage={HERO_IMAGE} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection projects={PROJECTS} />
      <ExperienceSection />
      <EducationSection />
      <ContactFooter />
    </main>
  );
}
