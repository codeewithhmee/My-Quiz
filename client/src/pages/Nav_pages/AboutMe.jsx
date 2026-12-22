
import React from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  CheckCircle2,
  Code2,
  GraduationCap,
  Heart,
  Lightbulb,
  MessageCircle,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  Trophy,
  Zap,
  Globe,
  Library,
  PenSquare,
} from "lucide-react";

import {
  FaGithub,
  FaInstagram,
  FaFacebook,
  FaLinkedin,
} from "react-icons/fa";

const developerImage =
  "https://instagram.fktm23-1.fna.fbcdn.net/v/t51.82787-19/608365689_17845198815664469_390452199674177857_n.jpg?_nc_cat=105&_nc_map=urlgen_bucketless&ig_cache_key=GHnsQiRVmVogHWY-AEFpWfc0KmsFbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMyIn0%3D&_nc_ohc=uToFiWH0SVkQ7kNvwHXX3Fw&_nc_oc=Adrg21GIXcW2cTZiuLLVcztzHvis0nsHISkjmG65GcwL9p4emNXVeKaUYonpOcKlpbjPVYFyr1ahaJgaQ7joGSat&_nc_zt=24&_nc_ht=instagram.fktm23-1.fna&_nc_gid=fm0gh6Afww0aUojplsCoBA&_nc_ss=7b7a8&_nc_ct=FQQlChUILDwVAhUCAAAA&oh=00_AQVYXyaeDov1p3rsenT5ZfgXfDMyH7e8DX-QeHTLD7gt2w&oe=6B303FAB";

const capabilities = [
  {
    icon: PenSquare,
    title: "Create Your Own Quizzes",
    description:
      "Build quizzes around your interests, subjects, and expertise. Create meaningful learning experiences and challenge others.",
  },
  {
    icon: MessageCircle,
    title: "Share Knowledge",
    description:
      "Share posts, ideas, questions, and useful learning resources with a community that loves learning.",
  },
  {
    icon: Users,
    title: "Play Quiz Lobbies",
    description:
      "Create or join quiz lobbies, invite friends, compete in real time, and make learning more interactive.",
  },
  {
    icon: Library,
    title: "Explore Question Banks",
    description:
      "Access organized question collections to practice important topics and strengthen your fundamentals.",
  },
  {
    icon: Brain,
    title: "Personalized Practice",
    description:
      "Practice according to your subjects, topics, and difficulty levels while identifying areas that need improvement.",
  },
  {
    icon: Trophy,
    title: "Learn Together",
    description:
      "Challenge yourself, compete with others, exchange knowledge, and grow through a shared learning experience.",
  },
];

const journey = [
  {
    number: "01",
    title: "Explore",
    description:
      "Discover quizzes, question banks, posts, and learning resources.",
    icon: Globe,
  },
  {
    number: "02",
    title: "Create",
    description:
      "Create quizzes, publish posts, and share what you know.",
    icon: PenSquare,
  },
  {
    number: "03",
    title: "Connect",
    description:
      "Join lobbies, invite friends, and interact with other learners.",
    icon: Users,
  },
  {
    number: "04",
    title: "Improve",
    description:
      "Practice consistently, challenge yourself, and track your progress.",
    icon: Rocket,
  },
];

const examCategories = [
  {
    title: "CEE Preparation",
    subtitle: "Medical Entrance",
    description:
      "Practice science-based questions and strengthen your preparation for medical entrance examinations.",
    icon: Heart,
    subjects: ["Physics", "Chemistry", "Biology"],
  },
  {
    title: "IOE Preparation",
    subtitle: "Engineering Entrance",
    description:
      "Develop problem-solving skills and practice challenging engineering entrance questions.",
    icon: GraduationCap,
    subjects: ["Mathematics", "Physics", "Chemistry"],
  },
  {
    title: "LOKSEWA Preparation",
    subtitle: "Public Service Commission",
    description:
      "Prepare for competitive government examinations with structured question banks and practice.",
    icon: ShieldCheck,
    subjects: ["GK", "IQ", "English", "Nepal"],
  },
];

const socialLinks = [
  {
    name: "GitHub",
    username: "codeewithhmee",
    url: "https://github.com/codeewithhmee",
    icon: FaGithub,
    hoverColor: "hover:bg-slate-900 hover:text-white",
  },
  {
    name: "Instagram",
    username: "@sam.eerbhandari",
    url: "https://www.instagram.com/sam.eerbhandari/",
    icon: FaInstagram,
    hoverColor: "hover:bg-pink-600 hover:text-white",
  },
  {
    name: "Facebook",
    username: "Connect with me",
    url: "https://www.facebook.com/profile.php?id=100088248080646",
    icon: FaFacebook,
    hoverColor: "hover:bg-blue-600 hover:text-white",
  },
  {
    name: "LinkedIn",
    username: "LinkedIn profile",
    url: null,
    icon: FaLinkedin,
    hoverColor: "hover:bg-blue-700 hover:text-white",
    url:"https://www.linkedin.com/in/samir-bhandari-662b49331/"
  },
];

const technologies = [
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "JavaScript",
  "Tailwind CSS",
];

const AboutMe = () => {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-100">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-indigo-100/60 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:px-10 lg:py-32">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-700">
              <Sparkles size={16} />
              A better way to learn together
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Create. Share.
              <span className="block text-indigo-600">Challenge.</span>
              Learn Together.
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Learning becomes more powerful when knowledge is shared.
              Create quizzes, explore questions, connect with learners,
              and challenge yourself through an interactive learning
              community.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
              >
                Get Started
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
              >
                Explore Platform
                <ArrowUpRight size={18} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-indigo-600" />
                Learn at your own pace
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-indigo-600" />
                Learn with others
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-4 rounded-[2rem] bg-indigo-100/70 blur-2xl" />

            <div className="relative rounded-[2rem] border border-slate-200 bg-white p-5 shadow-2xl shadow-indigo-100/70">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div>
                  <p className="text-sm font-semibold text-slate-500">
                    Your learning space
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-slate-900">
                    Learn. Practice. Grow.
                  </h3>
                </div>

                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <GraduationCap size={25} />
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-2xl bg-indigo-50 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-indigo-600">
                        Create and practice
                      </p>
                      <h4 className="mt-1 text-lg font-bold text-slate-900">
                        Your next challenge
                      </h4>
                    </div>
                    <div className="rounded-xl bg-white p-3 text-indigo-600">
                      <Brain size={23} />
                    </div>
                  </div>
                  <div className="mt-5 flex gap-2">
                    <span className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-indigo-700">
                      Mathematics
                    </span>
                    <span className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-indigo-700">
                      Science
                    </span>
                    <span className="rounded-lg bg-white px-3 py-2 text-xs font-semibold text-indigo-700">
                      General
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-slate-100 p-4">
                    <div className="mb-3 w-fit rounded-xl bg-blue-50 p-3 text-blue-600">
                      <Users size={21} />
                    </div>
                    <h4 className="font-bold">Quiz Lobbies</h4>
                    <p className="mt-1 text-sm text-slate-500">
                      Compete together
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-100 p-4">
                    <div className="mb-3 w-fit rounded-xl bg-amber-50 p-3 text-amber-600">
                      <BookOpen size={21} />
                    </div>
                    <h4 className="font-bold">Question Banks</h4>
                    <p className="mt-1 text-sm text-slate-500">
                      Practice smarter
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-100 p-4">
                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                    <Zap size={22} />
                  </div>
                  <div>
                    <h4 className="font-bold">Keep improving</h4>
                    <p className="text-sm text-slate-500">
                      Every question is an opportunity to grow.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PLATFORM INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            About the platform
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            More than just a quiz platform
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            This platform brings learning, knowledge sharing, and
            competition into one place. Whether you want to prepare for
            an examination, create your own quizzes, share educational
            content, or compete with friends, you have the tools to do it.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: BookOpen,
              title: "Learn",
              description: "Explore questions and educational resources.",
            },
            {
              icon: PenSquare,
              title: "Create",
              description: "Build quizzes and share your knowledge.",
            },
            {
              icon: Users,
              title: "Connect",
              description: "Interact with learners and join quiz lobbies.",
            },
            {
              icon: Trophy,
              title: "Compete",
              description: "Challenge yourself and improve your skills.",
            },
          ].map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-100 bg-white p-7 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-50"
              >
                <div className="mb-5 w-fit rounded-xl bg-indigo-50 p-3.5 text-indigo-600">
                  <Icon size={25} />
                </div>

                <h3 className="text-xl font-bold">{item.title}</h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              What you can do
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Everything you need to make learning engaging
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              A collection of tools designed to make learning more
              interactive, collaborative, and accessible.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    <Icon size={27} />
                  </div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
            Your learning journey
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Four steps. Endless possibilities.
          </h2>

          <p className="mt-5 leading-8 text-slate-600">
            Getting started is simple. Explore, create, connect, and
            continue improving.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {journey.map((item, index) => {
            const Icon = item.icon;

            return (
              <div key={index} className="relative">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-4xl font-extrabold text-indigo-100">
                    {item.number}
                  </span>

                  <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                    <Icon size={24} />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* EXAM PREPARATION */}
      <section className="bg-indigo-950 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-300">
              Competitive exam preparation
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Prepare for your next big opportunity
            </h2>

            <p className="mt-5 leading-8 text-indigo-200">
              Practice important subjects, strengthen your fundamentals,
              and prepare with structured question collections.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {examCategories.map((exam, index) => {
              const Icon = exam.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-7 transition hover:-translate-y-1 hover:bg-white/[0.1]"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <div className="rounded-xl bg-indigo-500/20 p-3.5 text-indigo-300">
                      <Icon size={27} />
                    </div>

                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold text-indigo-200">
                      {exam.subtitle}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold">{exam.title}</h3>

                  <p className="mt-4 min-h-20 leading-7 text-indigo-200">
                    {exam.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {exam.subjects.map((subject) => (
                      <span
                        key={subject}
                        className="rounded-lg bg-white/10 px-3 py-2 text-xs font-medium text-indigo-100"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8 md:p-10">
            <div className="mb-6 w-fit rounded-2xl bg-indigo-100 p-4 text-indigo-700">
              <Target size={30} />
            </div>

            <h2 className="text-2xl font-extrabold text-slate-950">
              Our Mission
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              To make learning accessible, interactive, and collaborative
              by providing learners with tools to create, practice, share
              knowledge, and grow together.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8 md:p-10">
            <div className="mb-6 w-fit rounded-2xl bg-amber-100 p-4 text-amber-600">
              <Lightbulb size={30} />
            </div>

            <h2 className="text-2xl font-extrabold text-slate-950">
              Our Vision
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              To build a learning community where anyone can share
              knowledge, discover opportunities, challenge themselves,
              and become better through continuous learning.
            </p>
          </div>
        </div>
      </section>

      {/* DEVELOPER SECTION */}
      <section className="border-y border-slate-100 bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
              Behind the platform
            </span>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Meet the Developer
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Built with curiosity, problem-solving, and a passion for
              creating useful software.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl items-center gap-10 overflow-hidden rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:grid-cols-[300px_1fr] md:p-10">
            {/* Developer Image */}
            <div className="mx-auto w-full max-w-[280px]">
              <div className="relative">
                <div className="absolute -inset-3 rounded-3xl bg-indigo-100 blur-xl" />

                <img
                  src={developerImage}
                  alt="Samir Bhandari"
                  className="relative aspect-square w-full rounded-3xl border-4 border-white object-cover shadow-lg"
                  loading="lazy"
                />
              </div>

              <div className="mt-5 text-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Developer
                </span>
              </div>
            </div>

            {/* Developer Information */}
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-indigo-600">
                The person behind the code
              </span>

              <h3 className="mt-3 text-3xl font-extrabold text-slate-950">
                Samir Bhandari
              </h3>

              <p className="mt-2 font-semibold text-indigo-600">
                Computer Engineering Student | Developer
              </p>

              <p className="mt-6 leading-8 text-slate-600">
                I'm passionate about software development, system
                design, and solving real-world problems through
                technology. I enjoy building practical applications,
                exploring new technologies, and turning ideas into
                working products.
              </p>

              <div className="mt-7">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-500">
                  Technologies I work with
                </h4>

                <div className="mt-4 flex flex-wrap gap-2">
                  {technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-500">
                  Connect with me
                </h4>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    const content = (
                      <>
                        <Icon size={21} />
                        <span className="text-sm font-semibold">
                          {social.name}
                        </span>
                      </>
                    );

                    if (!social.url) {
                      return (
                        <div
                          key={social.name}
                          title="LinkedIn profile not added yet"
                          className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3 text-slate-400"
                        >
                          {content}
                        </div>
                      );
                    }

                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit my ${social.name} profile`}
                        className={`flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-slate-600 transition ${social.hoverColor}`}
                      >
                        {content}
                      </a>
                    );
                  })}
                </div>
              </div>

              <a
                href="https://github.com/codeewithhmee"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-indigo-600"
              >
                <FaGithub size={19} />
                Explore My GitHub
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-white py-24">
        <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-indigo-100/60 blur-3xl" />

        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Rocket size={30} />
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
            Ready to make learning more meaningful?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Start creating, sharing, practicing, and connecting with
            learners. Your next learning experience starts here.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:bg-indigo-700"
            >
              Join the Community
              <ArrowRight size={19} />
            </Link>

            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-700 transition hover:border-indigo-300 hover:text-indigo-600"
            >
              Sign In
              <Play size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutMe;
