
import React from "react";

const developerImage =
  "https://instagram.fktm23-1.fna.fbcdn.net/v/t51.82787-19/608365689_17845198815664469_390452199674177857_n.jpg?_nc_cat=105&_nc_map=urlgen_bucketless&ig_cache_key=GHnsQiRVmVogHWY-AEFpWfc0KmsFbmNDAQAB0j-ccb7-5&ccb=7-5&_nc_sid=669407&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMyIn0%3D&_nc_ohc=uToFiWH0SVkQ7kNvwHXX3Fw&_nc_oc=Adrg21GIXcW2cTZiuLLVcztzHvis0nsHISkjmG65GcwL9p4emNXVeKaUYonpOcKlpbjPVYFyr1ahaJgaQ7joGSat&_nc_zt=24&_nc_ht=instagram.fktm23-1.fna&_nc_gid=fm0gh6Afww0aUojplsCoBA&_nc_ss=7b7a8&_nc_ct=FQQlChUILDwVAhUCAAAA&oh=00_AQVYXyaeDov1p3rsenT5ZfgXfDMyH7e8DX-QeHTLD7gt2w&oe=6B303FAB";

const exams = [
  {
    name: "LOKSEWA",
    subtitle: "Public Service Commission",
    description: "Prepare for your government career and serve the nation.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQX7rGAYWCwMzkoJZMhMK5rUf0M9pibYwxJD2Rp0N1kg&s=10",
    color: "from-emerald-500 to-green-600",
    tag: "Government Careers",
  },
  {
    name: "IOE",
    subtitle: "Institute of Engineering",
    description: "Master engineering entrance concepts and solve smarter.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFMSgOP-Yjc3AGhpBq8nVLQVJZFu-L13R-VI8JjN26tg&s=10",
    color: "from-blue-500 to-indigo-600",
    tag: "Engineering Entrance",
  },
  {
    name: "CEE",
    subtitle: "Common Entrance Examination",
    description:
      "Your journey towards a successful medical career starts here.",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBVtgC9IJhIXmGgPU1LL2_v4iO129JCzjTLBpcPOyJjg&s=10",
    color: "from-rose-500 to-red-600",
    tag: "Medical Entrance",
  },
];

const Banner = ({ onClose }) => {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-slate-50 px-5 py-16 text-slate-900 sm:px-8 lg:py-24">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-blue-200/60 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-purple-200/50 blur-[120px]" />

      {/* Continue Button */}
    {/* Continue Button */}
<button
  onClick={onClose}
  className="group absolute right-5 top-5 z-30 overflow-hidden rounded-full border border-indigo-500 bg-indigo-600 px-6 py-3 text-sm font-bold tracking-wide text-white shadow-[0_0_15px_rgba(79,70,229,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-[0_0_22px_rgba(79,70,229,0.5)] active:scale-95"
>
  <span className="absolute inset-0 -translate-x-full -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

  <span className="relative flex items-center gap-2">
    Continue Practise
    <span className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  </span>
</button>

      <div className="relative mx-auto max-w-7xl">
        {/* HERO */}
        <div className="mx-auto mb-16 max-w-3xl pt-10 text-center sm:pt-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-indigo-700 sm:text-sm">
            🇳🇵 Made for Nepal
          </span>

          <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-7xl">
            Your Dreams.
            <span className="block bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Your Preparation.
            </span>
            Your Future.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Whether you're preparing for CEE, IOE, or Loksewa, everything you
            need to achieve your goals starts here. Built for ambitious students
            of Nepal.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["Learn", "Practice", "Improve"].map((item, index) => (
              <span
                key={item}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm"
              >
                <span
                  className={`mr-2 ${
                    index === 0
                      ? "text-emerald-500"
                      : index === 1
                        ? "text-blue-500"
                        : "text-purple-500"
                  }`}
                >
                  ●
                </span>
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* EXAM CARDS */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {exams.map((exam) => (
            <div
              key={exam.name}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-100/60"
            >
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                  src={exam.image}
                  alt={exam.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                <span className="absolute bottom-4 left-5 rounded-full border border-white/40 bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm backdrop-blur-md">
                  {exam.tag}
                </span>
              </div>

              <div className="p-7">
                <div
                  className={`mb-4 h-1.5 w-14 rounded-full bg-gradient-to-r ${exam.color}`}
                />

                <h2 className="text-2xl font-black tracking-wide text-slate-950">
                  {exam.name}
                </h2>

                <p className="mt-1 text-sm font-semibold text-indigo-600">
                  {exam.subtitle}
                </p>

                <p className="mt-4 min-h-12 text-sm leading-7 text-slate-500">
                  {exam.description}
                </p>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 transition group-hover:text-indigo-800">
                    Start preparing →
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DEVELOPER SECTION */}
        <section className="mt-28">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold uppercase tracking-widest text-indigo-700">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Behind the Platform
            </span>

            <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
              Meet the Developer
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Every platform starts with an idea, a passion for solving
              problems, and the determination to build something meaningful.
            </p>
          </div>

          <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
            <div className="grid md:grid-cols-5">
              {/* Developer Photo */}
              <div className="relative flex min-h-[350px] items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-100 via-blue-50 to-purple-100 p-8 md:col-span-2">
                <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-indigo-300/40 blur-3xl" />
                <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-purple-300/40 blur-3xl" />

                <div className="relative">
                  <div className="absolute -inset-3 rounded-full border-2 border-dashed border-indigo-300" />

                  <div className="h-52 w-52 overflow-hidden rounded-full border-8 border-white shadow-2xl sm:h-60 sm:w-60">
                    <img
                      src={developerImage}
                      alt="Platform Developer"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-bold text-emerald-700 shadow-lg">
                    <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-500" />
                    Building & Learning
                  </div>
                </div>
              </div>

              {/* Developer Details */}
              <div className="flex flex-col justify-center p-8 sm:p-10 md:col-span-3">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">
                  Founder & Developer
                </span>

                <h3 className="mt-4 text-3xl font-black text-slate-950">
                  Built with Passion.
                </h3>

                <p className="mt-5 leading-8 text-slate-600">
                  I'm a developer passionate about technology, problem-solving,
                  and building products that make a real difference.
                </p>

                <p className="mt-4 leading-8 text-slate-600">
                  This platform is built with the vision of making quality exam
                  preparation and collaborative learning more accessible to
                  students across Nepal.
                </p>

                {/* Tech Stack */}
                <div className="mt-7">
                  <p className="mb-3 text-xs font-bold uppercase tracking-widest text-slate-400">
                    Technology Behind the Platform
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "React",
                      "Node.js",
                      "Express",
                      "MongoDB",
                      "JavaScript",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-100 pt-6">
                  <p className="text-sm font-semibold text-slate-500">
                    "Great things are built one problem at a time."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM MESSAGE */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-black text-slate-950 sm:text-3xl">
            One Platform. Multiple Opportunities.
          </h2>

          <p className="mt-3 text-sm font-medium text-slate-500 sm:text-base">
            Learn smarter. Practice harder. Achieve more.
          </p>

          <p className="mt-5 text-xs font-bold tracking-[0.2em] text-indigo-600">
            PROUDLY BUILT FOR THE STUDENTS OF NEPAL 🇳🇵
          </p>
        </div>

        {/* EXPLORE BUTTON */}
        <div className="mt-10 text-center">
          <button
            onClick={onClose}
            className="rounded-xl bg-indigo-600 px-9 py-4 font-bold text-white shadow-lg shadow-indigo-200 transition duration-300 hover:-translate-y-1 hover:bg-indigo-700 hover:shadow-xl active:scale-95"
          >
            Explore Question Bank →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Banner;
