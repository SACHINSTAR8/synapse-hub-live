'use client';

import React, { useState } from 'react';

interface Node {
  id: string;
  title: string;
  type: 'prompt' | 'code' | 'insight';
  content: string;
  x: number;
  y: number;
}

export default function SynapseDashboard() {
  const [nodes, setNodes] = useState<Node[]>([
    {
      id: '1',
      title: 'Initial Concept: Synapse AI',
      type: 'insight',
      content:
        'A node-based, spatial frontend UI where AI responses act as modular interactive canvas blocks.',
      x: 60,
      y: 120,
    },
    {
      id: '2',
      title: 'Component Generation',
      type: 'code',
      content:
        'const Node = ({ title }) => {\n  return <div className="glass">{title}</div>\n};',
      x: 420,
      y: 180,
    },
  ]);

  const [input, setInput] = useState('');
  const [draggingNodeId, setDraggingNodeId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const spawnNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newNode: Node = {
      id: Date.now().toString(),
      title: 'AI Generated Node',
      type: input.toLowerCase().includes('code') ? 'code' : 'prompt',
      content: input,
      x: Math.random() * 150 + 150,
      y: Math.random() * 150 + 100,
    };

    setNodes([...nodes, newNode]);
    setInput('');
  };

  const handleMouseDown = (e: React.MouseEvent, node: Node) => {
    setDraggingNodeId(node.id);
    setDragOffset({
      x: e.clientX - node.x,
      y: e.clientY - node.y,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingNodeId) return;
    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        node.id === draggingNodeId
          ? {
              ...node,
              x: e.clientX - dragOffset.x,
              y: e.clientY - dragOffset.y,
            }
          : node
      )
    );
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseUp={() => setDraggingNodeId(null)}
      className="relative w-screen h-screen bg-[#09090b] text-zinc-100 overflow-hidden font-sans select-none"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40 pointer-events-none" />

      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 h-16 border-b border-zinc-800 bg-zinc-950/40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-indigo-500" />
          <span className="font-bold tracking-wider text-xl text-zinc-100">
            SYNAPSE // AI
          </span>
        </div>
        <div className="flex items-center gap-4 text-xs text-zinc-400">
          <span className="px-2 py-1 rounded border border-zinc-800 bg-zinc-900/50">
            Prototype v1.0
          </span>
          <span className="text-emerald-400">● System Operational</span>
        </div>
      </header>

      <main className="w-full h-full relative overflow-hidden pt-16">
        {nodes.map((node) => (
          <div
            key={node.id}
            onMouseDown={(e) => handleMouseDown(e, node)}
            style={{
              left: `${node.x}px`,
              top: `${node.y}px`,
              cursor: draggingNodeId === node.id ? 'grabbing' : 'grab',
            }}
            className="absolute w-80 z-10 rounded-xl border border-zinc-800 bg-zinc-900/90 backdrop-blur-xl shadow-2xl p-5 hover:border-indigo-500/50 group"
          >
            <div className="flex items-center justify-between mb-3 pointer-events-none">
              <h3 className="text-sm font-semibold tracking-wide text-zinc-200 truncate pr-2">
                {node.title}
              </h3>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-mono uppercase ${
                  node.type === 'code'
                    ? 'bg-amber-500/10 text-amber-400'
                    : 'bg-indigo-500/10 text-indigo-400'
                }`}
              >
                {node.type}
              </span>
            </div>
            <div className="text-xs text-zinc-400 font-mono whitespace-pre-wrap bg-zinc-950/40 p-3 rounded-lg border border-zinc-800/60 pointer-events-none">
              {node.content}
            </div>
          </div>
        ))}
      </main>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-2xl px-4">
        <form
          onSubmit={spawnNode}
          className="flex gap-2 p-2 rounded-xl border border-zinc-800 bg-zinc-950/80 backdrop-blur-lg"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type an idea or ask for code..."
            className="flex-1 bg-transparent px-4 py-3 text-sm text-zinc-100 focus:outline-none"
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-indigo-600 text-xs font-semibold tracking-wide text-white"
          >
            Generate Node
          </button>
        </form>
      </div>
    </div>
  );
}
