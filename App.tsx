
import React, { useState, useCallback } from 'react';
import { generateGameConcept } from './services/geminiService';
import type { GameConcept } from './types';
import Header from './components/Header';
import ConceptCard from './components/ConceptCard';
import LoadingSpinner from './components/LoadingSpinner';
import { WorldIcon, PlayerIcon, CombatIcon, NpcIcon, MissionIcon, UiIcon } from './components/Icons';

const App: React.FC = () => {
  const [gameConcept, setGameConcept] = useState<GameConcept | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateConcept = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setGameConcept(null);
    try {
      const concept = await generateGameConcept();
      setGameConcept(concept);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        <Header />
        
        <div className="text-center my-8">
          <button
            onClick={handleGenerateConcept}
            disabled={isLoading}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-900 disabled:cursor-not-allowed text-white font-bold py-3 px-8 rounded-lg text-xl shadow-lg shadow-purple-500/20 transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-500 focus:ring-opacity-50"
          >
            {isLoading ? 'Generating...' : 'Generate New Game Concept'}
          </button>
        </div>

        {isLoading && (
          <div className="flex justify-center items-center my-10">
            <LoadingSpinner />
          </div>
        )}

        {error && (
          <div className="my-10 text-center bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg">
            <h3 className="font-bold">Generation Failed</h3>
            <p>{error}</p>
          </div>
        )}

        {gameConcept && !isLoading && (
          <div className="animate-fade-in">
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                {gameConcept.title}
              </h1>
              <p className="mt-4 text-xl text-gray-400 max-w-3xl mx-auto">{gameConcept.tagline}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ConceptCard title="World Design" icon={<WorldIcon />} content={gameConcept.worldDesign} />
              <ConceptCard title="Player Mechanics" icon={<PlayerIcon />} content={gameConcept.playerMechanics} />
              <ConceptCard title="Combat System" icon={<CombatIcon />} content={gameConcept.combatSystem} />
              <ConceptCard title="AI & NPCs" icon={<NpcIcon />} content={gameConcept.aiNpcs} />
              <ConceptCard title="Mission Ideas" icon={<MissionIcon />} content={gameConcept.missionIdeas} />
              <ConceptCard title="UI / HUD" icon={<UiIcon />} content={gameConcept.uiHud} />
            </div>
          </div>
        )}

        {!gameConcept && !isLoading && !error && (
            <div className="text-center mt-16 p-8 bg-gray-800/50 rounded-lg max-w-4xl mx-auto border border-gray-700">
                <h2 className="text-3xl font-bold text-gray-200">Welcome to the Game Concept Generator</h2>
                <p className="mt-4 text-lg text-gray-400">
                    Inspired by the depth of open-world classics, this tool uses generative AI to brainstorm rich, detailed game ideas. Click the button above to create a unique concept for a new open-world action game.
                </p>
                <p className="mt-2 text-gray-500 text-sm">
                    Each generation includes a unique title, world, player abilities, combat systems, AI behaviors, mission hooks, and UI/HUD design concepts.
                </p>
            </div>
        )}

      </div>
    </div>
  );
};

export default App;
