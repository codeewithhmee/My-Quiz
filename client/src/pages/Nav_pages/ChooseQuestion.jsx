
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Banner from "../../components/Banner";

const subjects = {
  cee: {
    zoology: [
      "evolutionary biology",
      "animal diversity and classification",
      "animal tissues and histology",
      "study of selected animals",
      "human biology and physiology",
      "microbial diseases and immunology",
      "medical technology and applied biology",
      "biota, environment and conservation",
    ],

    botany: [
      "basic component of life",
      "biodiversity",
      "ecology and vegetation",
      "cell biology",
      "genetics",
      "plant anatomy",
      "plant physiology",
      "developmental botany",
      "applied botany",
    ],

    physics: [
      "mechanics",
      "heat and thermodynamics",
      "geometric and physical optics",
      "waves and sound",
      "electricity & magnetism",
      "modern physics",
    ],

    chemistry: [
      "physical chemistry",
      "inorganic chemistry",
      "organic chemistry",
    ],

    mat: [
      "verbal reasoning",
      "numerical reasoning",
      "logical sequencing",
      "spatial relation / abstract reasoning",
    ],
  },

  ioe: {
    physics: [
      "mechanics",
      "heat and thermodynamics",
      "geometric and physical optics",
      "waves and sound",
      "electricity & magnetism",
      "modern physics",
    ],

    chemistry: [
      "physical chemistry",
      "inorganic chemistry",
      "organic chemistry",
    ],

    math: [
      "set logic and functions",
      "algebra",
      "trigonometry",
      "coordinate geometry",
      "calculus",
      "vectors and their products",
      "statistics and probability",
    ],

    english: [
      "grammar i",
      "grammar ii",
      "phonetics",
      "comprehension",
    ],
  },

  loksewa: {
    kharidar: [
      "solar system and geography",
      "history of nepal and world",
      "social and cultural aspects of nepal",
      "economic condition of nepal",
      "constitution and governance of nepal",
      "science and technology",
      "public health and nutrition",
      "environment and biodiversity",
      "international relations and organizations",
      "national and international current affairs",
      "office management",
      "office procedures and correspondence",
      "filing and record management",
      "public service delivery",
      "good governance and right to information",
      "public administration",
      "civil service management",
      "public procurement and inventory management",
      "accounting and public finance",
      "auditing and financial administration",
      "law and justice",
      "general mathematics",
      "basic office skills and reasoning",
      "computer fundamentals and information technology",
    ],
  },
};

const ChooseQuestion = () => {
  const navigate = useNavigate();

  const [showBanner, setShowBanner] = useState(false);

  const [section, setSection] = useState("cee");
  const [selected, setSelected] = useState({});
  const [loading, setLoading] = useState(false);

  // Check first visit
  useEffect(() => {
    const shown = localStorage.getItem("showd");

    if (!shown) {
      setShowBanner(true);
    }
  }, []);

  // Close banner and save preference
  const closeBanner = () => {
    localStorage.setItem("showd", "true");
    setShowBanner(false);
  };

  // Toggle individual topic
  const toggleTopic = (subject, name) => {
    setSelected((prev) => {
      const updated = { ...prev };

      if (updated[subject]?.[name]) {
        const { [name]: removed, ...rest } = updated[subject];

        if (Object.keys(rest).length === 0) {
          delete updated[subject];
        } else {
          updated[subject] = rest;
        }
      } else {
        updated[subject] = {
          ...updated[subject],
          [name]: {
            name,
            numberofqn: 10,
            difficulty: "",
          },
        };
      }

      return updated;
    });
  };

  // Update topic settings
  const updateTopic = (subject, name, field, value) => {
    setSelected((prev) => ({
      ...prev,
      [subject]: {
        ...prev[subject],
        [name]: {
          ...prev[subject][name],
          [field]: value,
        },
      },
    }));
  };

  // Select or deselect multiple topics
  const toggleAllTopics = (topics) => {
    setSelected((prev) => {
      const allSelected = topics.every(
        ({ subject, name }) => !!prev[subject]?.[name]
      );

      const updated = { ...prev };

      topics.forEach(({ subject, name }) => {
        if (allSelected) {
          if (updated[subject]) {
            const { [name]: removed, ...rest } = updated[subject];

            if (Object.keys(rest).length === 0) {
              delete updated[subject];
            } else {
              updated[subject] = rest;
            }
          }
        } else {
          updated[subject] = {
            ...updated[subject],
            [name]: prev[subject]?.[name] || {
              name,
              numberofqn: 10,
              difficulty: "",
            },
          };
        }
      });

      return updated;
    });
  };

  // All topics in currently selected exam
  const allTopics = Object.entries(subjects[section]).flatMap(
    ([subject, topics]) =>
      topics.map((name) => ({ subject, name }))
  );

  const allSelected =
    allTopics.length > 0 &&
    allTopics.every(
      ({ subject, name }) => !!selected[subject]?.[name]
    );

  // Total selected topics
  const selectedCount = allTopics.filter(
    ({ subject, name }) => !!selected[subject]?.[name]
  ).length;

  // Generate questions
  const generateQuestions = async () => {
    const topics = {};

    Object.keys(selected).forEach((subject) => {
      topics[subject] = Object.values(selected[subject]);
    });

    if (selectedCount === 0) {
      alert("Please select at least one topic");
      return;
    }

    for (const subject of Object.values(topics)) {
      for (const topic of subject) {
        if (
          !Number.isInteger(topic.numberofqn) ||
          topic.numberofqn < 1
        ) {
          alert("Question count must be a positive integer");
          return;
        }
      }
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/quiz/get-specific",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ topics }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to generate questions"
        );
      }

      navigate("/dashboard/coustom-text", {
        state: {
          questions: data.question,
        },
      });
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Show banner on first visit
  if (showBanner) {
    return <Banner onClose={closeBanner} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-slate-50 to-white px-4 py-8">
      <div className="mx-auto max-w-4xl space-y-6">

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Choose Your Questions
        </h1>

        {/* Exam selection */}
        <div className="flex flex-wrap gap-2">
          {["cee", "ioe", "loksewa"].map((item) => (
            <button
              key={item}
              onClick={() => {
                setSection(item);
                setSelected({});
              }}
              className={`rounded-xl px-5 py-2 text-sm font-semibold uppercase transition ${
                section === item
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-indigo-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Global Select All */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-indigo-100 bg-white p-4 shadow-sm">
          <div>
            <h2 className="font-bold text-slate-900">
              Select all topics
            </h2>

            <p className="text-sm text-slate-500">
              {selectedCount} of {allTopics.length} topics selected
            </p>
          </div>

          <button
            onClick={() => toggleAllTopics(allTopics)}
            className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            {allSelected ? "Deselect All" : "Select All Topics"}
          </button>
        </div>

        {/* Subjects */}
        {Object.keys(subjects[section]).length > 0 ? (
          Object.entries(subjects[section]).map(
            ([subject, topics]) => {
              const subjectAllSelected = topics.every(
                (topic) => !!selected[subject]?.[topic]
              );

              const subjectSelectedCount = topics.filter(
                (topic) => !!selected[subject]?.[topic]
              ).length;

              return (
                <div
                  key={subject}
                  className="space-y-1 rounded-3xl border border-slate-100 bg-white p-5 shadow-md shadow-slate-200/50"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-xl font-bold capitalize text-slate-900">
                        {subject}
                      </h2>

                      <p className="text-xs text-slate-400">
                        {subjectSelectedCount} of {topics.length} selected
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        toggleAllTopics(
                          topics.map((name) => ({
                            subject,
                            name,
                          }))
                        )
                      }
                      className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-100"
                    >
                      {subjectAllSelected
                        ? "Deselect All"
                        : "Select All"}
                    </button>
                  </div>

                  {topics.map((topic) => {
                    const isSelected =
                      !!selected[subject]?.[topic];

                    return (
                      <div
                        key={topic}
                        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition ${
                          isSelected
                            ? "bg-indigo-50"
                            : "hover:bg-slate-50"
                        }`}
                      >
                        <label className="flex cursor-pointer items-center gap-3 text-sm font-medium capitalize text-slate-700">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() =>
                              toggleTopic(subject, topic)
                            }
                            className="h-4 w-4 accent-indigo-600"
                          />

                          {topic}
                        </label>

                        {isSelected && (
                          <div className="flex gap-2">
                            <input
                              type="number"
                              min="1"
                              value={
                                selected[subject][topic].numberofqn
                              }
                              onChange={(e) =>
                                updateTopic(
                                  subject,
                                  topic,
                                  "numberofqn",
                                  Number(e.target.value)
                                )
                              }
                              className="w-20 rounded-lg border border-indigo-100 bg-white px-2 py-1.5 text-sm outline-none focus:border-indigo-400"
                            />

                            <select
                              value={
                                selected[subject][topic].difficulty
                              }
                              onChange={(e) =>
                                updateTopic(
                                  subject,
                                  topic,
                                  "difficulty",
                                  e.target.value
                                )
                              }
                              className="rounded-lg border border-indigo-100 bg-white px-2 py-1.5 text-sm outline-none focus:border-indigo-400"
                            >
                              <option value="">All</option>
                              <option value="easy">Easy</option>
                              <option value="medium">Medium</option>
                              <option value="hard">Hard</option>
                            </select>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            }
          )
        ) : (
          <div className="rounded-3xl border border-slate-100 bg-white p-10 text-center shadow-md shadow-slate-200/50">
            <h2 className="text-xl font-bold uppercase text-slate-900">
              {section} Questions
            </h2>

            <p className="mt-2 text-slate-500">
              Coming Soon!
            </p>
          </div>
        )}

        {/* Generate Questions */}
        {Object.keys(subjects[section]).length > 0 && (
          <button
            onClick={generateQuestions}
            disabled={loading || selectedCount === 0}
            className="rounded-2xl bg-indigo-600 px-8 py-3.5 font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
          >
            {loading ? "Generating..." : "Generate Questions"}
          </button>
        )}

      </div>
    </div>
  );
};

export default ChooseQuestion;
