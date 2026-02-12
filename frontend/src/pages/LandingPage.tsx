// filepath: frontend/src/pages/LandingPage.tsx
import React from "react";
import { Link } from "react-router-dom";
import GameCard from "../components/GameCard/GameCard";
import { GAMES, getAvailableGames } from "../data/games";

const LandingPage: React.FC = () => {
  const availableGames = getAvailableGames();
  const featuredGame = GAMES[0]; // Tetris

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="max-w-3xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></div>
              Research Platform &middot; Queen's Economics Department
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
              Studying the{" "}
              <span className="text-gradient from-indigo-400 to-purple-400">
                Economics of Play
              </span>
            </h1>

            <p className="text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto">
              A research platform that explores decision-making, risk tolerance,
              and behavioral patterns through classic arcade games. Play games.
              Advance science.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/games" className="btn-primary text-lg px-8 py-3.5">
                Explore Games
              </Link>
              <Link to="/about" className="btn-ghost text-lg px-8 py-3.5">
                About the Research
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== KEY RESEARCH QUESTIONS ===== */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading text-white">
              What We're Studying
            </h2>
            <p className="section-subheading mx-auto">
              Using gameplay data to understand fundamental questions about human
              decision-making and economic behavior.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "⚖️",
                title: "Risk vs. Reward",
                description:
                  "When do players choose a fast, uncertain game over a safe, predictable one? How do reward structures change risk appetite?",
              },
              {
                icon: "🧠",
                title: "Decision Under Pressure",
                description:
                  "How does increasing speed, complexity, or stakes affect the quality and style of decisions players make?",
              },
              {
                icon: "📈",
                title: "Learning & Adaptation",
                description:
                  "How quickly do players improve? What configurations accelerate or hinder the learning curve?",
              },
              {
                icon: "🎯",
                title: "Preference & Engagement",
                description:
                  "Which game configurations do players prefer and why? What makes a game 'sticky' vs. frustrating?",
              },
              {
                icon: "🔄",
                title: "Behavioral Patterns",
                description:
                  "How do playing patterns change over time? Do players become more conservative or more daring as they gain experience?",
              },
              {
                icon: "🤝",
                title: "Cooperation & Competition",
                description:
                  "In multiplayer settings, when does cooperation arise naturally? How do competitive environments shape strategy?",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="card-glow p-6 group"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED GAME ===== */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading text-white">Featured Game</h2>
            <p className="section-subheading mx-auto">
              Start with our flagship research game, fully configured for
              behavioral analysis.
            </p>
          </div>

          <div className="max-w-lg mx-auto">
            <GameCard game={featuredGame} />
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading text-white">How It Works</h2>
            <p className="section-subheading mx-auto">
              Simple for players, powerful for researchers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Choose a Game",
                description:
                  "Browse our library of classic arcade games, each designed to surface different aspects of decision-making.",
              },
              {
                step: "02",
                title: "Select Configuration",
                description:
                  "Each game offers multiple configurations — different speeds, difficulties, and reward structures for diverse research scenarios.",
              },
              {
                step: "03",
                title: "Play & Enjoy",
                description:
                  "Play the game as you normally would. Your gameplay is recorded anonymously in the background — no personal data collected.",
              },
              {
                step: "04",
                title: "Advance Research",
                description:
                  "Your anonymized data helps researchers understand economic behavior, risk tolerance, and decision patterns.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-indigo-500/15 text-indigo-400 font-bold text-lg mb-4 border border-indigo-500/30">
                  {item.step}
                </div>
                <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COLLABORATORS ===== */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="section-heading text-white">A Collaboration</h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-12 sm:gap-20">
            <div className="text-center">
              <div className="text-4xl mb-3">🏛️</div>
              <div className="text-white font-semibold">Queen's University</div>
              <div className="text-gray-500 text-sm">
                Department of Economics
              </div>
            </div>
            <div className="hidden sm:block text-gray-600 text-3xl">&times;</div>
            <div className="text-center">
              <div className="text-4xl mb-3">💻</div>
              <div className="text-white font-semibold">
                St. Lawrence College
              </div>
              <div className="text-gray-500 text-sm">
                Computer Programming & Analysis
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <p className="text-gray-500 text-sm">
              Developed by{" "}
              <span className="text-gray-300 font-medium">Ahmad Spierij</span>
            </p>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-20 border-t border-gray-800/50">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Play?
          </h2>
          <p className="text-gray-400 mb-8">
            Every game you play contributes to a better understanding of how
            people make decisions. Jump in and start playing.
          </p>
          <Link to="/games" className="btn-primary text-lg px-10 py-3.5">
            Browse All Games
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
