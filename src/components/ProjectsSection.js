import React from "react";

const projects = [
  {
    title: "CityFlow | Urban Mobility Simulation",
    url: "https://github.com/sasinkg/cityflow",
    description: "CityFlow is a Python research project that models how people choose where to go in a city. In a synthetic Seattle grocery-shopping scenario, it combines household preferences, store features, and travel times to estimate trips between neighborhoods and stores. The model compares a baseline with a proposed store opening to show how 6,000 daily trips could shift across destinations.",
    technologies: <>Python, NumPy for vectorized modeling, pandas for tabular data, Matplotlib and seaborn for visualization, Jupyter Notebook for experimentation, and <code>unittest</code> for regression tests.</>,
  },
  { title: "Blurb", url: "https://github.com/sasinkg/blurb", description: "A private social app that gives friend groups one thoughtful prompt a day. Designed with Apple-native interactions, group feeds, streaks, badges, and monthly reflection reports." },
  { title: "What Are They In?", url: "https://what-are-they-in-2.vercel.app/", description: "Search for actors and map the films and shows where you've seen them into a visual tree that grows over time." },
  { title: "Premier League Challenge", url: "https://premier-league-challenge.web.app/", description: "A social prediction game for guessing the final Premier League table and comparing results with friends." },
  { title: "Am I a Casual?", url: "https://sasinkg.github.io/am-i-a-casual/", description: "Responsive daily sports trivia with rotating questions, answer validation, and real-time scoring." },
  { title: "ourmind", url: "https://github.com/sasinkg/ourmind", description: "A social journaling app where groups share daily responses and track reflection habits across devices." },
];

const ProjectsSection = () => (
  <section id="projects" aria-labelledby="projects-heading">
    <h2 id="projects-heading">Projects</h2>
    <ul className="resume-projects">
      {projects.map(({ title, url, description, technologies }) => (
        <li key={title}>
          <a href={url} target="_blank" rel="noopener noreferrer">{title}</a>
          <span> · {description}</span>
          {technologies && <div><strong>Technologies:</strong> {technologies}</div>}
        </li>
      ))}
    </ul>
  </section>
);

export default ProjectsSection;
