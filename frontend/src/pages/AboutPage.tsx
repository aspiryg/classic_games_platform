// filepath: frontend/src/pages/AboutPage.tsx
import React from "react";
import { Link } from "react-router-dom";

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-6">
          Research Overview
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
          The Economics of Play
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Understanding human decision-making through the lens of classic arcade
          games — a collaborative research project between Queen's University
          and St. Lawrence College.
        </p>
      </div>

      {/* ===== RESEARCH OVERVIEW ===== */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="text-2xl">🔬</span> Research Overview
        </h2>
        <div className="prose-custom space-y-4 text-gray-300 leading-relaxed">
          <p>
            This platform serves as a research instrument for studying the
            economics of playing — specifically, how people make decisions under
            varying conditions of risk, reward, speed, and uncertainty.
          </p>
          <p>
            By offering classic arcade games with configurable parameters
            (difficulty, speed, scoring systems, random events, reward
            structures), we can observe and analyze how players balance their
            desire to win against their desire to have fun.
          </p>
          <p>
            For example: <em>Will a player prefer a fast-paced game with
            uncertain outcomes, or a slow, predictable game where winning is
            almost guaranteed? What happens when we modify the reward structure
            — does the player take more risks? How do these preferences evolve
            as the player gains experience?</em>
          </p>
        </div>
      </section>

      {/* ===== KEY RESEARCH QUESTIONS ===== */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="text-2xl">❓</span> Key Research Questions
        </h2>
        <div className="space-y-4">
          {[
            {
              question: "Risk vs. Reward Trade-offs",
              detail:
                "How do players balance the desire to win with the desire for excitement? When given a choice between a safe, easy configuration and a risky, thrilling one — which do they choose and why?",
            },
            {
              question: "Impact of Game Configuration on Behavior",
              detail:
                "How do specific factors — speed, predictability, scoring multipliers, random events — change decision-making patterns, error rates, and play duration?",
            },
            {
              question: "Learning Curves & Adaptation",
              detail:
                "How quickly do players improve under different configurations? Do harder configurations produce faster learning or discouragement?",
            },
            {
              question: "Engagement & 'Attachability'",
              detail:
                "What configurations make games most appealing and keep players playing longer? Is there a sweet spot between too easy and too hard?",
            },
            {
              question: "Winning & Losing Patterns",
              detail:
                "How do factors like speed and predictability impact win/loss patterns? What conditions cause players to quit vs. persist?",
            },
            {
              question: "Cooperation & Competition (Multiplayer)",
              detail:
                "In future multiplayer games: how does cooperation emerge in competitive environments? How do collaboration patterns differ across game types?",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="card-glow p-5"
            >
              <h3 className="text-white font-semibold mb-2">{item.question}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== METHODOLOGY ===== */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="text-2xl">📊</span> Methodology
        </h2>
        <div className="space-y-4 text-gray-300 leading-relaxed">
          <p>
            Each game on the platform is instrumented to collect detailed,
            anonymized behavioral data:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
            {[
              {
                icon: "🎮",
                title: "Game Actions",
                description:
                  "Every move, rotation, drop, and placement is recorded with timestamps.",
              },
              {
                icon: "⚡",
                title: "Decision Points",
                description:
                  "Critical moments — pauses, quits, configuration changes — are tagged for analysis.",
              },
              {
                icon: "📈",
                title: "Performance Metrics",
                description:
                  "Score, level, efficiency, pieces-per-minute, and other KPIs are tracked per session.",
              },
              {
                icon: "🎛️",
                title: "Configuration Context",
                description:
                  "All data is tagged with the game configuration used, enabling A/B comparison.",
              },
            ].map((item, i) => (
              <div key={i} className="card-glow p-4">
                <div className="text-xl mb-2">{item.icon}</div>
                <div className="text-white font-medium text-sm mb-1">
                  {item.title}
                </div>
                <div className="text-gray-400 text-xs leading-relaxed">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
          <p>
            Data is aggregated and analyzed to identify patterns across players
            and configurations. Statistical methods including regression
            analysis, clustering, and time-series analysis are used to draw
            conclusions about behavioral tendencies.
          </p>
        </div>
      </section>

      {/* ===== PRIVACY & DATA ===== */}
      <section id="privacy" className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="text-2xl">🔒</span> Privacy & Data Policy
        </h2>
        <div className="card-glow p-6 border-emerald-500/20">
          <div className="space-y-4 text-gray-300 leading-relaxed">
            <div className="flex items-start gap-3">
              <span className="text-emerald-400 mt-1 text-lg">✓</span>
              <p>
                <strong className="text-white">Fully Anonymous.</strong> No
                personal information is collected. Players are identified only by
                a random, auto-generated anonymous ID stored locally in their
                browser.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-emerald-400 mt-1 text-lg">✓</span>
              <p>
                <strong className="text-white">No Account Required.</strong>{" "}
                There is no sign-up, login, or registration. Just open the
                platform and start playing.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-emerald-400 mt-1 text-lg">✓</span>
              <p>
                <strong className="text-white">Behavioral Data Only.</strong> We
                collect gameplay data (moves, scores, timing) and device metadata
                (browser type). No names, emails, IP addresses, or personally
                identifiable information.
              </p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-emerald-400 mt-1 text-lg">✓</span>
              <p>
                <strong className="text-white">Research Purposes Only.</strong>{" "}
                All data is used exclusively for academic research. It will
                never be sold, shared with third parties, or used for
                advertising.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TEAM ===== */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
          <span className="text-2xl">👥</span> Project Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card-glow p-6">
            <div className="text-3xl mb-3">🏛️</div>
            <h3 className="text-white font-bold text-lg mb-1">
              Queen's University
            </h3>
            <p className="text-indigo-400 text-sm font-medium mb-3">
              Department of Economics
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing the theoretical framework and economic analysis
              expertise. The research design is guided by established methodology
              in behavioral economics and game theory.
            </p>
          </div>

          <div className="card-glow p-6">
            <div className="text-3xl mb-3">💻</div>
            <h3 className="text-white font-bold text-lg mb-1">
              St. Lawrence College
            </h3>
            <p className="text-indigo-400 text-sm font-medium mb-3">
              Computer Programming & Analysis
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Platform design, development, and engineering. Built by Ahmad
              Spierij as part of the Computer Programming & Analysis program,
              combining technical expertise with research goals.
            </p>
          </div>
        </div>

        <div className="mt-6 card-glow p-6 text-center">
          <div className="text-3xl mb-3">👨‍💻</div>
          <h3 className="text-white font-bold text-lg">Ahmad Spierij</h3>
          <p className="text-indigo-400 text-sm font-medium mb-3">
            Lead Developer & Researcher
          </p>
          <p className="text-gray-400 text-sm leading-relaxed max-w-lg mx-auto">
            Designing and building the entire platform — from backend APIs and
            data models to the frontend gaming interfaces. Bridging computer
            science and economics to create a unique research tool.
          </p>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="text-center py-10 border-t border-gray-800/50">
        <h2 className="text-2xl font-bold text-white mb-4">
          Contribute to the Research
        </h2>
        <p className="text-gray-400 mb-8 max-w-lg mx-auto">
          Every game you play helps us understand human decision-making better.
          It's simple: just play and have fun.
        </p>
        <Link to="/games" className="btn-primary text-lg px-10 py-3.5">
          Start Playing
        </Link>
      </section>
    </div>
  );
};

export default AboutPage;
