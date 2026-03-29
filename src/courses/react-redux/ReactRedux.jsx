import { useState, useRef } from "react";

// ─── CHAPTERS DATA ────────────────────────────────────────────────────────────
const CHAPTERS = [
  {
    id: "intro",
    num: "01",
    icon: "⚛️",
    title: "Introduction to React",
    level: "beginner",
  },
  {
    id: "how",
    num: "02",
    icon: "🔄",
    title: "How React Works",
    level: "beginner",
  },
  {
    id: "setup",
    num: "03",
    icon: "⚙️",
    title: "Setup & Environment",
    level: "beginner",
  },
  {
    id: "jsx",
    num: "04",
    icon: "📝",
    title: "JSX — Deep Dive",
    level: "beginner",
  },
  {
    id: "components",
    num: "05",
    icon: "🧩",
    title: "Components",
    level: "beginner",
  },
  { id: "props", num: "06", icon: "📦", title: "Props", level: "beginner" },
  {
    id: "state",
    num: "07",
    icon: "🗃️",
    title: "State Management",
    level: "beginner",
  },
  {
    id: "events",
    num: "08",
    icon: "🖱️",
    title: "Event Handling",
    level: "beginner",
  },
  {
    id: "conditional",
    num: "09",
    icon: "🔀",
    title: "Conditional Rendering",
    level: "beginner",
  },
  {
    id: "lists",
    num: "10",
    icon: "📋",
    title: "Lists & Keys",
    level: "beginner",
  },
  {
    id: "forms",
    num: "11",
    icon: "📄",
    title: "Forms in React",
    level: "intermediate",
  },
  {
    id: "hooks",
    num: "12",
    icon: "🪝",
    title: "React Hooks — Full Coverage",
    level: "intermediate",
  },
  {
    id: "lifecycle",
    num: "13",
    icon: "🔁",
    title: "Component Lifecycle",
    level: "intermediate",
  },
  {
    id: "context",
    num: "14",
    icon: "🌐",
    title: "Context API",
    level: "intermediate",
  },
  {
    id: "perf",
    num: "15",
    icon: "🚀",
    title: "Performance Optimization",
    level: "intermediate",
  },
  {
    id: "routing",
    num: "16",
    icon: "🗺️",
    title: "React Router",
    level: "intermediate",
  },
  {
    id: "redux",
    num: "17",
    icon: "🏪",
    title: "Redux — Core Concepts",
    level: "advanced",
  },
  {
    id: "toolkit",
    num: "18",
    icon: "🛠️",
    title: "Redux Toolkit",
    level: "advanced",
  },
  {
    id: "integration",
    num: "19",
    icon: "🔗",
    title: "React + Redux Integration",
    level: "advanced",
  },
  {
    id: "async",
    num: "20",
    icon: "⏳",
    title: "Async Operations & Thunk",
    level: "advanced",
  },
  {
    id: "bestpractices",
    num: "21",
    icon: "✅",
    title: "Best Practices",
    level: "advanced",
  },
  {
    id: "realworld",
    num: "22",
    icon: "💼",
    title: "Real World Examples",
    level: "advanced",
  },
  {
    id: "projects",
    num: "23",
    icon: "🛠️",
    title: "Mini Projects",
    level: "pro",
  },
];

const LEVEL_STYLES = {
  beginner: {
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/25",
    label: "Beginner",
  },
  intermediate: {
    badge: "bg-amber-500/15 text-amber-300 border-amber-500/25",
    label: "Intermediate",
  },
  advanced: {
    badge: "bg-rose-500/15 text-rose-300 border-rose-500/25",
    label: "Advanced",
  },
  pro: {
    badge: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    label: "Pro",
  },
};

// ─── UI PRIMITIVES ────────────────────────────────────────────────────────────
function CodeBlock({ code, lang = "jsx" }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="my-5 rounded-xl overflow-hidden border border-slate-700/60 shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800/90 border-b border-slate-700/60">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500/80" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <span className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
          {lang}
        </span>
        <button
          onClick={copy}
          className={`font-mono text-[10px] px-2.5 py-1 rounded border transition-all ${
            copied
              ? "border-emerald-500/50 text-emerald-400"
              : "border-slate-600 text-slate-400 hover:border-cyan-500/50 hover:text-cyan-300"
          }`}
        >
          {copied ? "✓ Copied" : "Copy"}
        </button>
      </div>
      <pre className="bg-[#080d14] text-[13px] leading-relaxed overflow-x-auto p-5 text-slate-200 font-mono whitespace-pre">
        {code.trim()}
      </pre>
    </div>
  );
}

function Callout({ type = "tip", children }) {
  const s = {
    tip: {
      bg: "bg-emerald-950/50 border-emerald-500/30",
      icon: "💡",
      lbl: "Pro Tip",
      tc: "text-emerald-300",
      lc: "text-emerald-400",
    },
    note: {
      bg: "bg-cyan-950/50 border-cyan-500/30",
      icon: "📌",
      lbl: "Note",
      tc: "text-cyan-200",
      lc: "text-cyan-400",
    },
    warning: {
      bg: "bg-amber-950/50 border-amber-500/30",
      icon: "⚠️",
      lbl: "Warning",
      tc: "text-amber-200",
      lc: "text-amber-400",
    },
    info: {
      bg: "bg-blue-950/50 border-blue-500/30",
      icon: "ℹ️",
      lbl: "Important",
      tc: "text-blue-200",
      lc: "text-blue-400",
    },
  }[type];
  return (
    <div className={`flex gap-3 p-4 rounded-xl border ${s.bg} my-4`}>
      <span className="text-lg flex-shrink-0 mt-0.5">{s.icon}</span>
      <div className={`text-sm leading-relaxed ${s.tc}`}>
        <span className={`font-bold uppercase text-xs tracking-wider ${s.lc}`}>
          {s.lbl} —{" "}
        </span>
        {children}
      </div>
    </div>
  );
}

function STitle({ children }) {
  return (
    <h3 className="flex items-center gap-2.5 text-lg font-bold text-white mt-8 mb-3">
      <span className="w-1 h-5 rounded-full bg-gradient-to-b from-cyan-400 to-violet-500 flex-shrink-0" />
      {children}
    </h3>
  );
}
function SSubTitle({ children }) {
  return (
    <h4 className="text-sm font-bold text-cyan-400 mt-5 mb-2">{children}</h4>
  );
}
function P({ children }) {
  return <p className="text-slate-300 text-sm leading-7 mb-3">{children}</p>;
}
function Ref({ children }) {
  return (
    <code className="font-mono text-[12px] bg-slate-800 text-cyan-300 px-1.5 py-0.5 rounded border border-slate-700">
      {children}
    </code>
  );
}
function Grid({ children }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">{children}</div>
  );
}
function Card({ title, color = "cyan", children }) {
  const c = {
    cyan: "border-cyan-500/30 bg-cyan-950/20",
    violet: "border-violet-500/30 bg-violet-950/20",
    emerald: "border-emerald-500/30 bg-emerald-950/20",
    amber: "border-amber-500/30 bg-amber-950/20",
    rose: "border-rose-500/30 bg-rose-950/20",
  }[color];
  const t = {
    cyan: "text-cyan-400",
    violet: "text-violet-400",
    emerald: "text-emerald-400",
    amber: "text-amber-400",
    rose: "text-rose-400",
  }[color];
  return (
    <div className={`rounded-xl border ${c} p-4`}>
      {title && (
        <p className={`text-xs font-bold uppercase tracking-wider ${t} mb-2`}>
          {title}
        </p>
      )}
      {children}
    </div>
  );
}
function DataTable({ headers, rows }) {
  return (
    <div className="overflow-x-auto my-4 rounded-xl border border-slate-700">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-800/80 border-b border-slate-700">
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-cyan-400"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={`${i % 2 === 0 ? "bg-slate-900" : "bg-slate-800/40"} border-b border-slate-700/50`}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="px-4 py-3 text-slate-300 text-xs font-mono"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
function BulletList({ items, color = "cyan" }) {
  const dot = {
    cyan: "text-cyan-400",
    emerald: "text-emerald-400",
    violet: "text-violet-400",
    amber: "text-amber-400",
  }[color];
  return (
    <ul className="space-y-1.5 mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
          <span className={`${dot} mt-1 flex-shrink-0 text-xs`}>▹</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

// ─── CHAPTER CONTENT ─────────────────────────────────────────────────────────

function C01() {
  return (
    <div>
      <STitle>What is React?</STitle>
      <P>
        React is an{" "}
        <strong className="text-white">open-source JavaScript library</strong>{" "}
        built by Facebook (now Meta) for creating{" "}
        <em className="text-cyan-300 not-italic font-semibold">
          User Interfaces (UI)
        </em>
        . It lets you build complex, interactive UIs by breaking them into
        small, reusable pieces called{" "}
        <strong className="text-white">components</strong>.
      </P>
      <P>
        Think of React like LEGO bricks — each brick (component) is independent
        and reusable. You combine bricks to build an entire page.
      </P>
      <Callout type="info">
        React is NOT a framework — it's a library. It only handles the View (UI)
        layer. For routing, state management, etc. you need extra tools (React
        Router, Redux, etc.).
      </Callout>

      <STitle>History — Why Was React Created?</STitle>
      <P>
        Before React (around 2010-2012), Facebook was building a massive,
        complex app. The problem? When data changed on one part of the page,
        other parts broke or didn't update correctly. Updating the DOM (the
        webpage) manually was slow and buggy.
      </P>
      <DataTable
        headers={["Year", "What Happened"]}
        rows={[
          [
            "2011",
            "Jordan Walke at Facebook creates an early React prototype called 'FaxJS'",
          ],
          [
            "2013",
            "React is open-sourced at JSConf US — developers were skeptical at first",
          ],
          ["2015", "React Native released — build mobile apps with React"],
          ["2017", "React 16 (Fiber) — complete rewrite, much faster"],
          ["2019", "React Hooks introduced — no more class components needed"],
          [
            "2022",
            "React 18 — Concurrent Features, automatic batching, Suspense",
          ],
          [
            "Today",
            "Most popular UI library in the world — used by Facebook, Netflix, Airbnb, Uber...",
          ],
        ]}
      />

      <STitle>Problems React Solves</STitle>
      <Grid>
        <Card title="❌ Problem: DOM is Slow" color="rose">
          <P>
            Directly changing the webpage (DOM) is very slow. Old apps did this
            constantly, causing lag and bugs.
          </P>
        </Card>
        <Card title="✅ React Solution: Virtual DOM" color="emerald">
          <P>
            React keeps a fast in-memory copy of the DOM. It only updates what
            ACTUALLY changed. Blazing fast.
          </P>
        </Card>
        <Card title="❌ Problem: Spaghetti Code" color="rose">
          <P>
            Big apps had messy, tangled code where changing one thing broke ten
            others.
          </P>
        </Card>
        <Card title="✅ React Solution: Components" color="emerald">
          <P>
            Each piece of UI is isolated in its own component. Change one,
            nothing else breaks.
          </P>
        </Card>
      </Grid>

      <STitle>What is a SPA (Single Page Application)?</STitle>
      <P>
        A traditional website loads a brand new HTML page every time you click a
        link. This causes a full page reload — slow and jarring.
      </P>
      <P>
        A <strong className="text-white">Single Page Application (SPA)</strong>{" "}
        loads ONE HTML page and then dynamically updates content using
        JavaScript — no full reloads. This makes apps feel fast and smooth, like
        a desktop app.
      </P>
      <CodeBlock
        lang="text"
        code={`Traditional Website:
  Click "About" → Browser fetches /about.html → Full page reload 🐌

React SPA:
  Click "About" → React swaps only the content section → Instant ⚡
  URL changes, but the page never fully reloads`}
      />
      <BulletList
        color="cyan"
        items={[
          "Gmail, Facebook, Twitter, Netflix — all SPAs",
          "URL still changes (React Router handles this)",
          "First load may be slightly slower, but navigation is instant after",
          "Better user experience — no blank white screen between pages",
        ]}
      />
    </div>
  );
}

function C02() {
  return (
    <div>
      <STitle>The Virtual DOM</STitle>
      <P>
        The <strong className="text-white">DOM (Document Object Model)</strong>{" "}
        is the browser's tree representation of your webpage. Directly
        manipulating it is slow — especially when done frequently.
      </P>
      <P>
        React maintains a <strong className="text-white">Virtual DOM</strong> —
        a lightweight JavaScript object that is a copy of the real DOM. When
        state changes, React first updates the Virtual DOM (very fast), then
        compares it with the previous Virtual DOM, and finally updates only the
        changed parts in the real DOM.
      </P>
      <CodeBlock
        lang="text"
        code={`HOW VIRTUAL DOM WORKS:

1. State changes in your component
        ↓
2. React creates a NEW Virtual DOM tree
        ↓
3. React compares NEW vs OLD Virtual DOM (this is called "diffing")
        ↓
4. React calculates the minimum number of changes needed
        ↓
5. React updates ONLY those changed parts in the real DOM
        ↓
6. Browser repaints ONLY what changed → Fast! ⚡`}
      />
      <Callout type="tip">
        The Virtual DOM is NOT a browser feature — it's a React concept
        implemented in JavaScript. It's what makes React fast even with complex
        UIs.
      </Callout>

      <STitle>Reconciliation</STitle>
      <P>
        <strong className="text-white">Reconciliation</strong> is the process
        React uses to figure out what changed between renders. React uses a{" "}
        <em className="text-cyan-300 not-italic font-semibold">
          diffing algorithm
        </em>{" "}
        that compares two Virtual DOM trees and finds the differences (diffs).
      </P>
      <BulletList
        color="violet"
        items={[
          "React assumes elements of different types produce different trees — so if <div> becomes <section>, it destroys and rebuilds",
          "For lists, React uses the key prop to track which item is which",
          "React batches multiple state updates and processes them together for efficiency",
          "Only the components that ACTUALLY changed get re-rendered",
        ]}
      />

      <STitle>The Rendering Process</STitle>
      <CodeBlock
        lang="text"
        code={`RENDERING PHASES:

Phase 1 — RENDER (pure, no side effects)
  React calls your component function
  Component returns JSX (what to display)
  React builds the Virtual DOM tree

Phase 2 — COMMIT (DOM updates)
  React compares old vs new Virtual DOM
  Updates the real DOM with minimal changes
  Runs effects (useEffect) after painting

WHEN DOES A COMPONENT RE-RENDER?
  1. Its state changes (useState)
  2. Its parent re-renders (and passes new props)
  3. A context value it uses changes (useContext)
  4. You force it with forceUpdate (avoid this)`}
      />

      <STitle>Component-Based Architecture</STitle>
      <P>
        React apps are built entirely from components. Every piece of UI —
        buttons, forms, headers, lists — is its own component. Components can
        contain other components, forming a tree.
      </P>
      <CodeBlock
        lang="jsx"
        code={`// A React app is a TREE of components:

<App>                          ← Root component
  <Header>                     ← Header component
    <Logo />                   ← Logo component (child of Header)
    <Nav />                    ← Nav component
  </Header>
  <Main>
    <Sidebar />
    <ArticleList>
      <ArticleCard />          ← Reused for each article
      <ArticleCard />
      <ArticleCard />
    </ArticleList>
  </Main>
  <Footer />
</App>`}
      />
      <Callout type="info">
        Data flows DOWN (parent → child via props). Events flow UP (child →
        parent via callback functions). This is called "one-way data flow" — it
        makes apps predictable and easier to debug.
      </Callout>
    </div>
  );
}

function C03() {
  return (
    <div>
      <STitle>Option 1: Vite (Recommended — Modern & Fast)</STitle>
      <P>
        Vite is the current best way to create React apps. It's extremely fast
        because it uses native ES modules. This is what you should use in 2024+.
      </P>
      <CodeBlock
        lang="bash"
        code={`# Step 1: Create a new Vite + React project
npm create vite@latest my-app -- --template react

# Step 2: Navigate into the folder
cd my-app

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev

# Your app is now running at http://localhost:5173`}
      />

      <STitle>Option 2: Create React App (Legacy)</STitle>
      <CodeBlock
        lang="bash"
        code={`# Older way — slower, but still works
npx create-react-app my-app
cd my-app
npm start
# Runs at http://localhost:3000`}
      />
      <Callout type="warning">
        Create React App (CRA) is now in maintenance mode. Use Vite for new
        projects. CRA is much slower than Vite.
      </Callout>

      <STitle>Option 3: CDN (No Install — Quick Practice)</STitle>
      <CodeBlock
        lang="html"
        code={`<!-- For quick demos only — NOT for production -->
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
<script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>`}
      />

      <STitle>Project Structure (Vite)</STitle>
      <CodeBlock
        lang="text"
        code={`my-app/
├── node_modules/        ← All installed packages (don't touch)
├── public/              ← Static files (favicon, images)
│   └── vite.svg
├── src/                 ← YOUR CODE LIVES HERE
│   ├── assets/          ← Images, fonts, etc.
│   ├── components/      ← Reusable components
│   │   ├── Button/
│   │   │   ├── Button.jsx
│   │   │   └── Button.css
│   │   └── Header/
│   │       └── Header.jsx
│   ├── pages/           ← Page-level components
│   │   ├── Home.jsx
│   │   └── About.jsx
│   ├── hooks/           ← Custom hooks
│   │   └── useFetch.js
│   ├── store/           ← Redux store (added later)
│   │   ├── store.js
│   │   └── slices/
│   ├── App.jsx          ← Root component
│   ├── main.jsx         ← Entry point
│   └── index.css        ← Global styles
├── index.html           ← The ONE html file (React injects here)
├── package.json         ← Project metadata & scripts
└── vite.config.js       ← Vite configuration`}
      />

      <STitle>The Entry Point — main.jsx</STitle>
      <CodeBlock
        lang="jsx"
        code={`// src/main.jsx — This is where React starts
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// React takes over the <div id="root"> in index.html
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`}
      />
      <Callout type="tip">
        React.StrictMode runs your components twice in development to catch bugs
        early. It has no effect in production builds.
      </Callout>
    </div>
  );
}

function C04() {
  return (
    <div>
      <STitle>What is JSX?</STitle>
      <P>
        <strong className="text-white">JSX (JavaScript XML)</strong> lets you
        write HTML-like syntax directly inside JavaScript. It's the most
        important syntax to understand in React.
      </P>
      <P>
        JSX is NOT real HTML — it's syntactic sugar that gets transformed into
        regular JavaScript function calls by Babel (a compiler).
      </P>
      <CodeBlock
        lang="jsx"
        code={`// JSX (what you write):
const element = <h1 className="title">Hello, World!</h1>;

// What Babel compiles it to (what the browser actually runs):
const element = React.createElement(
  'h1',
  { className: 'title' },
  'Hello, World!'
);`}
      />

      <STitle>JSX Rules — VERY IMPORTANT</STitle>
      <DataTable
        headers={["Rule", "Wrong ❌", "Correct ✅"]}
        rows={[
          ["One root element", "<h1/><p/>", "<><h1/><p/></>"],
          ["class → className", 'class="box"', 'className="box"'],
          ["for → htmlFor", 'for="name"', 'htmlFor="name"'],
          ["Self-close empty tags", "<br>  <img>", "<br />  <img />"],
          ["camelCase events", "onclick  onmouseout", "onClick  onMouseOut"],
          [
            "camelCase styles",
            "font-size  background-color",
            "fontSize  backgroundColor",
          ],
          ["JS in curly braces", "<p>name</p>", "<p>{name}</p>"],
        ]}
      />
      <CodeBlock
        lang="jsx"
        code={`// ✅ CORRECT JSX Examples:

// 1. Always one root element — use Fragment <> </> if needed
function App() {
  return (
    <>
      <h1>Title</h1>
      <p>Paragraph</p>
    </>
  );
}

// 2. className instead of class
<div className="container hero-section">

// 3. Self-closing tags for empty elements
<input type="text" />
<img src="photo.jpg" alt="photo" />
<br />

// 4. JavaScript expressions in { }
const name = "Alice";
const age = 25;
<p>My name is {name} and I am {age * 2} in dog years.</p>

// 5. camelCase for CSS-in-JS
<div style={{ backgroundColor: 'red', fontSize: '16px' }}>

// 6. htmlFor instead of for (for label)
<label htmlFor="email">Email</label>
<input id="email" type="email" />`}
      />

      <STitle>Embedding JavaScript in JSX</STitle>
      <P>
        Any valid JavaScript{" "}
        <em className="text-cyan-300 not-italic">expression</em> can go inside{" "}
        <Ref>{"{}"}</Ref>. An expression is anything that produces a value.
      </P>
      <CodeBlock
        lang="jsx"
        code={`function UserCard() {
  const user = { name: "Rohan", age: 22, isPremium: true };
  const getGreeting = (name) => \`Hello, \${name}!\`;

  return (
    <div>
      {/* Comments look like this in JSX */}

      {/* String */}
      <h2>{user.name}</h2>

      {/* Expression */}
      <p>Age: {user.age + 1} next year</p>

      {/* Function call */}
      <p>{getGreeting(user.name)}</p>

      {/* Ternary (conditional) */}
      <span>{user.isPremium ? "⭐ Premium" : "Free User"}</span>

      {/* Short-circuit (AND operator) */}
      {user.isPremium && <button>Access Pro Features</button>}

      {/* Template literal */}
      <p className={\`badge \${user.isPremium ? 'badge-gold' : 'badge-gray'}\`}>
        Member
      </p>
    </div>
  );
}

// ❌ These DON'T work in JSX (statements, not expressions):
// { if (x) {} }        ← use ternary instead
// { for (let i...) }  ← use .map() instead`}
      />
      <Callout type="tip">
        Remember: JSX only accepts EXPRESSIONS (values), not STATEMENTS
        (if/for/while). Use ternary operators and .map() for conditionals and
        loops inside JSX.
      </Callout>
    </div>
  );
}

function C05() {
  return (
    <div>
      <STitle>What is a Component?</STitle>
      <P>
        A <strong className="text-white">component</strong> is a reusable,
        self-contained piece of UI. Think of it as a custom HTML tag you define
        yourself.
      </P>
      <P>
        Every React component is just a{" "}
        <em className="text-cyan-300 not-italic font-semibold">
          JavaScript function
        </em>{" "}
        that returns JSX. That's it.
      </P>
      <CodeBlock
        lang="jsx"
        code={`// Simplest possible component:
function Greeting() {
  return <h1>Hello, World!</h1>;
}

// Arrow function version (same thing):
const Greeting = () => <h1>Hello, World!</h1>;

// Using the component — treat it like an HTML tag:
function App() {
  return (
    <div>
      <Greeting />     {/* This renders: <h1>Hello, World!</h1> */}
      <Greeting />     {/* Reused! Renders again */}
      <Greeting />     {/* Reused again! */}
    </div>
  );
}`}
      />
      <Callout type="warning">
        Component names MUST start with a capital letter.{" "}
        <Ref>{"<greeting />"}</Ref> would be treated as an HTML tag.{" "}
        <Ref>{"<Greeting />"}</Ref> is a React component.
      </Callout>

      <STitle>Functional Components — The Modern Way</STitle>
      <CodeBlock
        lang="jsx"
        code={`// A realistic component:
function UserCard({ name, role, avatar }) {
  return (
    <div className="card">
      <img src={avatar} alt={name} className="avatar" />
      <div className="info">
        <h3>{name}</h3>
        <p>{role}</p>
      </div>
    </div>
  );
}

// Parent using UserCard multiple times:
function UserList() {
  return (
    <section>
      <h2>Team Members</h2>
      <UserCard name="Alice" role="Developer" avatar="/alice.jpg" />
      <UserCard name="Bob"   role="Designer"  avatar="/bob.jpg" />
      <UserCard name="Carol" role="Manager"   avatar="/carol.jpg" />
    </section>
  );
}`}
      />

      <STitle>Component Composition</STitle>
      <P>
        The real power of React is{" "}
        <strong className="text-white">composition</strong> — building complex
        UIs from small, simple components. A component can render other
        components, creating a tree.
      </P>
      <CodeBlock
        lang="jsx"
        code={`// Small, focused components:
function Avatar({ src, alt }) {
  return <img src={src} alt={alt} className="w-10 h-10 rounded-full" />;
}

function Badge({ children, type }) {
  return (
    <span className={\`badge badge-\${type}\`}>{children}</span>
  );
}

function Button({ children, onClick, variant = 'primary' }) {
  return (
    <button onClick={onClick} className={\`btn btn-\${variant}\`}>
      {children}
    </button>
  );
}

// Compose them into a bigger component:
function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      <Avatar src={user.photo} alt={user.name} />
      <h3>{user.name}</h3>
      <Badge type={user.isAdmin ? 'admin' : 'user'}>
        {user.isAdmin ? 'Admin' : 'User'}
      </Badge>
      <Button onClick={() => alert(\`Following \${user.name}\`)}>
        Follow
      </Button>
    </div>
  );
}`}
      />
      <Callout type="tip">
        Keep components small and focused. If a component does more than one
        thing, split it. A good rule: if your component file is getting long,
        it's time to extract sub-components.
      </Callout>

      <STitle>The children Prop — Special Built-in Prop</STitle>
      <CodeBlock
        lang="jsx"
        code={`// children lets you pass JSX between opening & closing tags
function Card({ children, title }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-body">
        {children}    {/* Whatever you put between <Card> tags */}
      </div>
    </div>
  );
}

// Usage:
<Card title="Welcome">
  <p>This paragraph is the "children" prop.</p>
  <button>Click me</button>
  <img src="logo.png" alt="Logo" />
</Card>`}
      />
    </div>
  );
}

function C06() {
  return (
    <div>
      <STitle>What are Props?</STitle>
      <P>
        <strong className="text-white">Props (properties)</strong> are how you
        pass data from a parent component to a child component. They're like
        function arguments — the parent gives data, the child uses it.
      </P>
      <P>
        Props are{" "}
        <em className="text-cyan-300 not-italic font-semibold">read-only</em>. A
        child component can NEVER modify its own props. This is a core React
        rule.
      </P>
      <CodeBlock
        lang="jsx"
        code={`// Parent passes props:
function App() {
  return (
    <ProductCard
      name="iPhone 15 Pro"
      price={1299}
      inStock={true}
      tags={['Apple', 'Smartphone', '5G']}
      onBuy={() => alert('Purchasing!')}
    />
  );
}

// Child receives props as an object:
function ProductCard(props) {
  console.log(props);
  // { name: "iPhone 15 Pro", price: 1299, inStock: true, ... }

  return (
    <div>
      <h2>{props.name}</h2>
      <p>₹{props.price.toLocaleString()}</p>
      {props.inStock && <span>✅ In Stock</span>}
      <button onClick={props.onBuy}>Buy Now</button>
    </div>
  );
}

// Destructuring props (cleaner, more common):
function ProductCard({ name, price, inStock, tags, onBuy }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>₹{price.toLocaleString()}</p>
      {inStock && <span>✅ In Stock</span>}
      <ul>{tags.map(t => <li key={t}>{t}</li>)}</ul>
      <button onClick={onBuy}>Buy Now</button>
    </div>
  );
}`}
      />

      <STitle>Default Props</STitle>
      <CodeBlock
        lang="jsx"
        code={`// Method 1: Default values in destructuring (recommended)
function Button({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick = () => {}
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={\`btn btn-\${variant} btn-\${size}\`}
    >
      {children}
    </button>
  );
}

// Usage — some props use defaults:
<Button>Click Me</Button>                    // variant=primary, size=medium
<Button variant="secondary" size="large">Go</Button>
<Button disabled>Unavailable</Button>`}
      />

      <STitle>Props Drilling (Problem)</STitle>
      <P>
        <strong className="text-white">Props drilling</strong> is when you pass
        props through many layers of components just to get data to a deeply
        nested child. It's a pain.
      </P>
      <CodeBlock
        lang="jsx"
        code={`// ❌ Props Drilling Problem:
// User is needed in Avatar (3 levels deep) — must pass through everything

function App() {
  const user = { name: "Alice", photo: "/alice.jpg" };
  return <Layout user={user} />;   // Passes user down
}

function Layout({ user }) {
  return <Header user={user} />;   // Just passing it along, doesn't use it!
}

function Header({ user }) {
  return <Avatar user={user} />;   // Just passing it along!
}

function Avatar({ user }) {
  return <img src={user.photo} alt={user.name} />; // Finally uses it!
}

// ✅ Solutions:
// 1. Context API (Chapter 14) — share data without drilling
// 2. Redux (Chapter 17) — global state for the whole app`}
      />

      <STitle>PropTypes — Runtime Type Checking</STitle>
      <CodeBlock
        lang="jsx"
        code={`import PropTypes from 'prop-types';

function UserCard({ name, age, isAdmin }) {
  return <div>{name} ({age}) {isAdmin ? '👑' : ''}</div>;
}

// Define expected prop types:
UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
  isAdmin: PropTypes.bool,
};

UserCard.defaultProps = {
  isAdmin: false,
};

// If wrong type is passed, React shows a warning in console`}
      />
      <Callout type="tip">
        In modern projects with TypeScript, you use TypeScript interfaces
        instead of PropTypes. PropTypes is for JavaScript projects that want
        type safety.
      </Callout>
    </div>
  );
}

function C07() {
  return (
    <div>
      <STitle>What is State?</STitle>
      <P>
        <strong className="text-white">State</strong> is data that belongs to a
        component and can change over time. When state changes, React
        automatically re-renders the component to show the updated UI.
      </P>
      <P>The difference between props and state:</P>
      <DataTable
        headers={["", "Props", "State"]}
        rows={[
          ["Owned by", "Parent component", "The component itself"],
          ["Can change?", "No (read-only in child)", "Yes (via setState)"],
          ["Purpose", "Pass data into component", "Data the component manages"],
          ["Examples", "username, color, onClick", "counter, isOpen, formData"],
        ]}
      />

      <STitle>useState — The Core Hook</STitle>
      <CodeBlock
        lang="jsx"
        code={`import { useState } from 'react';

function Counter() {
  // useState returns [currentValue, setterFunction]
  const [count, setCount] = useState(0);   // 0 is the initial value
  //     ↑              ↑              ↑
  //  state var    function to       starting
  //               update it         value

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Each time setCount is called:
// 1. React updates the count variable
// 2. React re-renders the Counter component
// 3. The new count value appears in the UI`}
      />

      <STitle>State with Objects and Arrays</STitle>
      <CodeBlock
        lang="jsx"
        code={`// ❌ WRONG — mutating state directly:
const [user, setUser] = useState({ name: "Alice", age: 25 });
user.age = 26;          // Direct mutation — React won't re-render!
setUser(user);          // Same reference, React skips re-render

// ✅ CORRECT — always create a NEW object:
setUser({ ...user, age: 26 });   // Spread old, override changed field

// ─────────────────────────────────────────────
// Array state examples:

const [items, setItems] = useState(['apple', 'banana']);

// ✅ Add item:
setItems([...items, 'cherry']);

// ✅ Remove item (filter out):
setItems(items.filter(item => item !== 'banana'));

// ✅ Update item at index:
setItems(items.map((item, i) => i === 1 ? 'mango' : item));

// ❌ NEVER do this:
items.push('cherry');   // Mutates — React won't detect the change!`}
      />

      <STitle>Functional Updates — Important!</STitle>
      <CodeBlock
        lang="jsx"
        code={`// When new state depends on old state, use the function form:
const [count, setCount] = useState(0);

// ❌ Problem — stale closure:
setTimeout(() => {
  setCount(count + 1);   // "count" might be stale (old value)
}, 1000);

// ✅ Solution — functional update:
setTimeout(() => {
  setCount(prevCount => prevCount + 1);  // Always uses latest value
}, 1000);

// Same for objects:
setUser(prevUser => ({
  ...prevUser,
  age: prevUser.age + 1    // Uses latest prevUser, not stale closure
}));`}
      />

      <STitle>State Batching (React 18)</STitle>
      <CodeBlock
        lang="jsx"
        code={`// React 18 automatically batches multiple state updates
// into ONE re-render (even in timeouts, promises, event handlers)

function handleClick() {
  setCount(c => c + 1);    // }
  setName("Bob");           // } These three updates cause
  setIsOpen(true);          // } only ONE re-render in React 18 ✅

  // In React 17 and below, only batched inside React event handlers
}

// This is great for performance — fewer re-renders!`}
      />
      <Callout type="info">
        State updates are <strong>asynchronous</strong>. After calling{" "}
        <Ref>setCount(5)</Ref>, the <Ref>count</Ref> variable still has the old
        value on the same line. The new value is available on the NEXT render.
      </Callout>
    </div>
  );
}

function C08() {
  return (
    <div>
      <STitle>Event Handling in React</STitle>
      <P>
        React uses <strong className="text-white">Synthetic Events</strong> — a
        cross-browser wrapper around native browser events. They work the same
        in every browser.
      </P>
      <P>Key differences from HTML events:</P>
      <DataTable
        headers={["HTML", "React JSX"]}
        rows={[
          ['onclick="handleClick()"', "onClick={handleClick}"],
          ['onchange="handleChange()"', "onChange={handleChange}"],
          ["onsubmit", "onSubmit"],
          ["onmouseover", "onMouseOver"],
          ['<button onclick="fn()">'],
          ["<button onClick={fn}>"],
        ]}
      />
      <CodeBlock
        lang="jsx"
        code={`import { useState } from 'react';

function EventExamples() {
  const [text, setText] = useState('');

  // Event handler functions:
  const handleClick = () => {
    alert('Button clicked!');
  };

  const handleChange = (event) => {
    setText(event.target.value);    // event.target.value = input value
  };

  const handleSubmit = (event) => {
    event.preventDefault();          // Prevents page reload!
    console.log('Form submitted:', text);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      console.log('Enter pressed!');
    }
    if (event.key === 'Escape') {
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Passing event handler reference (no parentheses!): */}
      <button onClick={handleClick}>Click Me</button>

      {/* ❌ WRONG — this calls the function IMMEDIATELY on render: */}
      {/* <button onClick={handleClick()}>Click Me</button> */}

      <input
        value={text}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        onFocus={() => console.log('Input focused')}
        onBlur={() => console.log('Input blurred')}
      />

      {/* Pass arguments using arrow function: */}
      <button onClick={() => handleDelete(item.id)}>Delete</button>

      <button type="submit">Submit</button>
    </form>
  );
}`}
      />

      <STitle>The Synthetic Event Object</STitle>
      <CodeBlock
        lang="jsx"
        code={`function InputDemo() {
  const handleChange = (e) => {
    // e is the Synthetic Event object — same API in all browsers
    console.log(e.target.value);        // Current input value
    console.log(e.target.name);         // Input name attribute
    console.log(e.target.type);         // "text", "checkbox", etc.
    console.log(e.target.checked);      // For checkboxes
    console.log(e.target.files);        // For file inputs

    e.preventDefault();                 // Stop default behavior
    e.stopPropagation();                // Stop event bubbling up
  };

  return <input name="username" onChange={handleChange} />;
}

// Common events in React:
// onClick, onDoubleClick, onMouseEnter, onMouseLeave, onMouseMove
// onChange, onInput, onFocus, onBlur, onSubmit
// onKeyDown, onKeyUp, onKeyPress
// onScroll, onWheel
// onDragStart, onDrop
// onTouchStart, onTouchEnd`}
      />
      <Callout type="tip">
        Always pass the function reference to event handlers:{" "}
        <Ref>onClick={"{handleClick}"}</Ref>, NOT{" "}
        <Ref>onClick={"{handleClick()}"}</Ref>. The parentheses call the
        function immediately during render!
      </Callout>
    </div>
  );
}

function C09() {
  return (
    <div>
      <STitle>Conditional Rendering — 3 Ways</STitle>
      <P>
        React renders JSX based on conditions. There's no special template
        syntax — you use plain JavaScript.
      </P>

      <SSubTitle>Method 1: if/else (outside JSX)</SSubTitle>
      <CodeBlock
        lang="jsx"
        code={`function UserStatus({ isLoggedIn, isAdmin }) {
  // Simple if/else — use for complex conditions
  if (!isLoggedIn) {
    return <LoginPage />;      // Return early — completely different UI
  }

  if (isAdmin) {
    return <AdminDashboard />;
  }

  return <UserDashboard />;
}`}
      />

      <SSubTitle>Method 2: Ternary Operator (inside JSX)</SSubTitle>
      <CodeBlock
        lang="jsx"
        code={`function Notification({ hasMessages, count }) {
  return (
    <div>
      <h1>Welcome!</h1>

      {/* Simple ternary: condition ? show_if_true : show_if_false */}
      {hasMessages
        ? <p>You have {count} new messages 📨</p>
        : <p>No new messages</p>
      }

      {/* Ternary for className: */}
      <span className={isOnline ? 'status-green' : 'status-gray'}>
        {isOnline ? 'Online' : 'Offline'}
      </span>

      {/* Nested ternary (use sparingly — gets confusing): */}
      <p>
        {score > 90 ? 'A Grade'
         : score > 70 ? 'B Grade'
         : score > 50 ? 'C Grade'
         : 'Fail'}
      </p>
    </div>
  );
}`}
      />

      <SSubTitle>Method 3: Short-Circuit && (AND Operator)</SSubTitle>
      <CodeBlock
        lang="jsx"
        code={`function Dashboard({ isAdmin, notifications, cart }) {
  return (
    <div>
      {/* && — only renders if condition is TRUE */}
      {isAdmin && <AdminPanel />}

      {/* Renders notification badge only if there are notifications */}
      {notifications.length > 0 && (
        <span className="badge">{notifications.length}</span>
      )}

      {/* ⚠️ GOTCHA — never use 0 as condition! */}
      {/* 0 && <Cart /> renders the number 0 on screen! */}
      {cart.length > 0 && <Cart />}      // ✅ Use > 0 comparison
      {cart.length && <Cart />}          // ❌ Renders "0" when empty!

      {/* ✅ Fix: Boolean conversion */}
      {!!cart.length && <Cart />}        // !! converts to boolean
      {Boolean(cart.length) && <Cart />} // Same fix
    </div>
  );
}

// Null renders nothing (useful for hiding):
function ErrorMessage({ error }) {
  if (!error) return null;   // Nothing renders
  return <p className="error">{error}</p>;
}`}
      />
      <Callout type="warning">
        The <Ref>&&</Ref> short-circuit trick has a famous gotcha: if the left
        side is <Ref>0</Ref>, React renders <Ref>0</Ref> on the page. Always
        compare explicitly: <Ref>count &gt; 0 && ...</Ref>
      </Callout>
    </div>
  );
}

function C10() {
  return (
    <div>
      <STitle>Rendering Lists with .map()</STitle>
      <P>
        In React, you render lists by using JavaScript's <Ref>.map()</Ref>{" "}
        method to convert an array of data into an array of JSX elements.
      </P>
      <CodeBlock
        lang="jsx"
        code={`function FruitList() {
  const fruits = ['Apple', 'Banana', 'Mango', 'Orange'];

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
        // key={index} works but is NOT recommended (see below)
      ))}
    </ul>
  );
}

// Rendering array of objects (most common in real apps):
function UserList() {
  const users = [
    { id: 1, name: 'Alice',   role: 'Developer' },
    { id: 2, name: 'Bob',     role: 'Designer' },
    { id: 3, name: 'Charlie', role: 'Manager' },
  ];

  return (
    <div>
      {users.map(user => (
        <UserCard
          key={user.id}          {/* key must be unique & stable */}
          name={user.name}
          role={user.role}
        />
      ))}
    </div>
  );
}`}
      />

      <STitle>The key Prop — Why It Matters</STitle>
      <P>
        The <Ref>key</Ref> prop is a{" "}
        <strong className="text-white">special hint to React</strong> that helps
        it identify which items in a list have changed, been added, or removed.
        Without it, React re-renders the entire list on every update.
      </P>
      <CodeBlock
        lang="jsx"
        code={`// ❌ BAD — using array index as key:
// If items are reordered, React gets confused — bugs!
{items.map((item, index) => (
  <Item key={index} data={item} />
))}

// ✅ GOOD — use a stable, unique ID:
{items.map(item => (
  <Item key={item.id} data={item} />
))}

// ✅ If no ID exists, generate one (e.g., with crypto.randomUUID())
// But NEVER generate keys during render — they must be stable!

// WHY keys matter — example:
// List: [Alice(key=1), Bob(key=2), Carol(key=3)]
// Delete Bob → [Alice(key=1), Carol(key=3)]
// React knows to remove key=2 node and keep others untouched ✅

// Without keys:
// React compares by position — it thinks item 2 (Carol) changed
// and item 3 (Bob) was deleted → incorrect DOM updates ❌`}
      />

      <STitle>Filtering and Transforming Lists</STitle>
      <CodeBlock
        lang="jsx"
        code={`function ProductList({ products, category, searchTerm }) {
  // Chain .filter() and .map() together:
  const filteredProducts = products
    .filter(p => category === 'all' || p.category === category)
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));  // Sort alphabetically

  if (filteredProducts.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <div className="product-grid">
      {filteredProducts.map(product => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          image={product.image}
        />
      ))}
      <p>{filteredProducts.length} products found</p>
    </div>
  );
}`}
      />
      <Callout type="tip">
        Keys only need to be unique among siblings in the same list — not
        globally unique across your whole app. Two different lists can have the
        same key values.
      </Callout>
    </div>
  );
}

function C11() {
  return (
    <div>
      <STitle>Controlled vs Uncontrolled Inputs</STitle>
      <Grid>
        <Card title="Controlled Input ✅ (React Way)" color="emerald">
          <P>
            React state is the single source of truth. Input value is always
            synced with state.
          </P>
          <CodeBlock
            lang="jsx"
            code={`const [name, setName] = useState('');

<input
  value={name}
  onChange={e => setName(e.target.value)}
/>`}
          />
        </Card>
        <Card title="Uncontrolled Input" color="amber">
          <P>
            DOM manages its own value. Use a ref to read it. Less common in
            React.
          </P>
          <CodeBlock
            lang="jsx"
            code={`const inputRef = useRef();

<input ref={inputRef} />

// Read value when needed:
inputRef.current.value`}
          />
        </Card>
      </Grid>

      <STitle>Complete Form Example with Validation</STitle>
      <CodeBlock
        lang="jsx"
        code={`import { useState } from 'react';

function RegisterForm() {
  const [form, setForm] = useState({
    name: '', email: '', password: '', role: 'user', agreed: false
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Single handler for all text inputs:
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user types:
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.includes('@')) newErrors.email = 'Valid email required';
    if (form.password.length < 6) newErrors.password = 'Min 6 characters';
    if (!form.agreed) newErrors.agreed = 'You must agree to terms';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();                    // Prevent page reload
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);         // Show errors
      return;
    }
    setSubmitted(true);
    console.log('Form data:', form);       // Send to API
  };

  if (submitted) return <p>Registration successful! ✅</p>;

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="name">Full Name</label>
        <input
          id="name" name="name" type="text"
          value={form.name} onChange={handleChange}
          placeholder="John Doe"
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email" name="email" type="email"
          value={form.email} onChange={handleChange}
        />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>

      <div>
        <label htmlFor="password">Password</label>
        <input
          id="password" name="password" type="password"
          value={form.password} onChange={handleChange}
        />
        {errors.password && <span className="error">{errors.password}</span>}
      </div>

      <div>
        <label htmlFor="role">Role</label>
        <select id="role" name="role" value={form.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
          <option value="editor">Editor</option>
        </select>
      </div>

      <div>
        <input
          id="agreed" name="agreed" type="checkbox"
          checked={form.agreed} onChange={handleChange}
        />
        <label htmlFor="agreed">I agree to Terms & Conditions</label>
        {errors.agreed && <span className="error">{errors.agreed}</span>}
      </div>

      <button type="submit">Register</button>
    </form>
  );
}`}
      />
    </div>
  );
}

function C12() {
  return (
    <div>
      <STitle>What are Hooks?</STitle>
      <P>
        Hooks are special functions introduced in React 16.8 that let you use
        state and other React features inside functional components. Before
        hooks, you needed class components for state — hooks eliminated that
        need.
      </P>
      <Callout type="warning">
        Rules of Hooks: (1) Only call hooks at the TOP LEVEL of your component —
        never inside loops, conditions, or nested functions. (2) Only call hooks
        from React function components or custom hooks.
      </Callout>

      <SSubTitle>Hook 1: useState</SSubTitle>
      <P>Already covered deeply in Chapter 7. Quick recap:</P>
      <CodeBlock
        lang="jsx"
        code={`const [value, setValue] = useState(initialValue);
// - value: current state
// - setValue: function to update state (triggers re-render)
// - initialValue: starting value (only used on first render)`}
      />

      <SSubTitle>Hook 2: useEffect — The Most Important Hook</SSubTitle>
      <P>
        <strong className="text-white">useEffect</strong> lets you perform{" "}
        <em className="text-cyan-300 not-italic font-semibold">side effects</em>{" "}
        in components. Side effects = anything that reaches outside the
        component: API calls, subscriptions, DOM manipulation, timers.
      </P>
      <CodeBlock
        lang="jsx"
        code={`import { useState, useEffect } from 'react';

// SIGNATURE:
useEffect(
  () => {
    // Side effect code here
    return () => {
      // Cleanup function (optional) — runs before effect re-runs or on unmount
    };
  },
  [dependency1, dependency2]   // Dependency array
);

// ─── DEPENDENCY ARRAY CONTROLS WHEN IT RUNS ─────────────

// 1. No dependency array → runs after EVERY render:
useEffect(() => {
  console.log('Runs after every render');
});

// 2. Empty array [] → runs ONCE after first render only:
useEffect(() => {
  console.log('Runs once — like componentDidMount');
  fetchData();      // Good for initial data fetching
}, []);

// 3. With dependencies → runs when those values change:
useEffect(() => {
  console.log('userId changed, fetch new data');
  fetchUser(userId);
}, [userId]);     // Runs when userId changes

// ─── REAL EXAMPLES ──────────────────────────────────────

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch user when userId changes:
  useEffect(() => {
    setLoading(true);
    fetch(\`https://api.example.com/users/\${userId}\`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [userId]);   // Dependency: userId

  // Update page title:
  useEffect(() => {
    if (user) document.title = \`Profile: \${user.name}\`;
    return () => { document.title = 'My App'; };   // Cleanup on unmount
  }, [user]);

  // Timer with cleanup:
  useEffect(() => {
    const timer = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
    return () => clearInterval(timer);    // ← CLEANUP! Prevents memory leak
  }, []);

  if (loading) return <p>Loading...</p>;
  return <div>{user?.name}</div>;
}`}
      />

      <SSubTitle>Hook 3: useRef</SSubTitle>
      <P>
        <Ref>useRef</Ref> returns a mutable ref object whose <Ref>.current</Ref>{" "}
        property persists across renders. Two main uses: accessing DOM elements
        directly, and storing values that don't trigger re-renders.
      </P>
      <CodeBlock
        lang="jsx"
        code={`import { useRef, useEffect } from 'react';

// USE 1: Direct DOM access
function AutoFocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();    // Focus the input on mount
  }, []);

  return <input ref={inputRef} placeholder="Auto-focused!" />;
}

// USE 2: Store previous value (no re-render on change)
function PreviousValue({ count }) {
  const prevCountRef = useRef();

  useEffect(() => {
    prevCountRef.current = count;    // Update ref (no re-render!)
  });

  return (
    <p>Now: {count}, Before: {prevCountRef.current}</p>
  );
}

// USE 3: Store interval/timeout IDs
function Timer() {
  const [count, setCount] = useState(0);
  const intervalRef = useRef(null);

  const start = () => {
    intervalRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(intervalRef.current);   // Use ref to clear it
  };

  return (
    <div>
      <p>{count}</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}`}
      />

      <SSubTitle>Hook 4: useMemo — Memoize Expensive Calculations</SSubTitle>
      <CodeBlock
        lang="jsx"
        code={`import { useMemo, useState } from 'react';

function ProductList({ products, searchTerm }) {
  // This filtering runs on EVERY render without useMemo:
  // const filtered = products.filter(p => p.name.includes(searchTerm));

  // With useMemo — only recalculates when products or searchTerm changes:
  const filteredProducts = useMemo(() => {
    console.log('Recalculating filtered products...');
    return products
      .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => a.price - b.price);
  }, [products, searchTerm]);   // ← Only recalculate when these change

  return (
    <div>
      <p>Showing {filteredProducts.length} products</p>
      {filteredProducts.map(p => <ProductCard key={p.id} {...p} />)}
    </div>
  );
}

// WHEN TO USE useMemo:
// ✅ Expensive calculations (sorting, filtering large arrays)
// ✅ Complex object creation that would break referential equality
// ❌ Don't use for simple calculations — premature optimization!`}
      />

      <SSubTitle>Hook 5: useCallback — Memoize Functions</SSubTitle>
      <CodeBlock
        lang="jsx"
        code={`import { useCallback, useState } from 'react';

// Problem: Every render creates a NEW function reference
// This causes child components (using React.memo) to re-render unnecessarily

function ParentComponent() {
  const [count, setCount] = useState(0);

  // ❌ New function on every render:
  // const handleDelete = (id) => deleteItem(id);

  // ✅ Same function reference unless [items] changes:
  const handleDelete = useCallback((id) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);   // Empty deps = created once

  const handleUpdate = useCallback((id, newName) => {
    setItems(prev => prev.map(item =>
      item.id === id ? { ...item, name: newName } : item
    ));
  }, []);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>{count}</button>
      {/* ExpensiveChild won't re-render when count changes */}
      <ExpensiveChild onDelete={handleDelete} onUpdate={handleUpdate} />
    </div>
  );
}

const ExpensiveChild = React.memo(({ onDelete, onUpdate }) => {
  console.log('Child rendered');  // Only logs when onDelete/onUpdate change
  return <div>...</div>;
});`}
      />

      <SSubTitle>Hook 6: useContext</SSubTitle>
      <CodeBlock
        lang="jsx"
        code={`import { createContext, useContext, useState } from 'react';

// Step 1: Create context
const ThemeContext = createContext('light');  // 'light' is default

// Step 2: Provide it (wrap your component tree)
function App() {
  const [theme, setTheme] = useState('dark');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <Layout />      {/* Layout and all its children can access theme */}
    </ThemeContext.Provider>
  );
}

// Step 3: Consume it anywhere in the tree
function ThemeButton() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <button
      className={\`btn-\${theme}\`}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      Current: {theme} — Click to toggle
    </button>
  );
}`}
      />

      <SSubTitle>Custom Hooks — Create Your Own!</SSubTitle>
      <CodeBlock
        lang="jsx"
        code={`// Custom hooks are just functions starting with "use"
// They can use other hooks inside them

// Hook 1: useFetch — for API calls
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    fetch(url, { signal: controller.signal })
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => { setData(data); setLoading(false); })
      .catch(err => {
        if (err.name !== 'AbortError') {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();   // Cancel on cleanup
  }, [url]);

  return { data, loading, error };
}

// Hook 2: useLocalStorage
function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch { return initialValue; }
  });

  const setStoredValue = (newValue) => {
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  };

  return [value, setStoredValue];
}

// Hook 3: useDebounce
function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

// Using custom hooks — just like built-in hooks:
function SearchPage() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 400);
  const { data, loading, error } = useFetch(
    \`/api/search?q=\${debouncedQuery}\`
  );
  const [savedResults, setSavedResults] = useLocalStorage('search', []);

  return (
    <div>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      {loading && <p>Searching...</p>}
      {error && <p>Error: {error}</p>}
      {data && <ResultList items={data} />}
    </div>
  );
}`}
      />
    </div>
  );
}

function C13() {
  return (
    <div>
      <STitle>Component Lifecycle with Hooks</STitle>
      <P>
        In class components, lifecycle was explicit:{" "}
        <Ref>componentDidMount</Ref>, <Ref>componentDidUpdate</Ref>,{" "}
        <Ref>componentWillUnmount</Ref>. With hooks, <Ref>useEffect</Ref>{" "}
        handles all three phases.
      </P>
      <DataTable
        headers={["Class Lifecycle", "Hooks Equivalent", "When it runs"]}
        rows={[
          [
            "componentDidMount",
            "useEffect(() => {}, [])",
            "After first render (once)",
          ],
          [
            "componentDidUpdate",
            "useEffect(() => {}, [dep])",
            "After every render where dep changed",
          ],
          [
            "componentWillUnmount",
            "useEffect(() => { return cleanup }, [])",
            "When component leaves the DOM",
          ],
          [
            "shouldComponentUpdate",
            "React.memo + useMemo",
            "Controls when re-renders happen",
          ],
          ["constructor", "useState(initialValue)", "Initial state setup"],
        ]}
      />
      <CodeBlock
        lang="jsx"
        code={`import { useState, useEffect } from 'react';

function LifecycleDemo({ userId }) {
  const [user, setUser] = useState(null);

  // ── MOUNT (runs once after first render) ──
  useEffect(() => {
    console.log('Component mounted!');
    // Good for: initial data fetch, subscriptions, event listeners
    const subscription = subscribeToService();

    // ── UNMOUNT (cleanup when component leaves DOM) ──
    return () => {
      console.log('Component unmounted!');
      subscription.unsubscribe();    // Cleanup subscription
    };
  }, []);   // ← Empty array = mount/unmount only

  // ── UPDATE (runs when userId changes) ──
  useEffect(() => {
    console.log('userId changed:', userId);
    fetchUser(userId).then(setUser);
  }, [userId]);   // ← Dependency = runs when this changes

  // ── EVERY RENDER ──
  useEffect(() => {
    console.log('Rendered!');   // No dependency array = every render
  });

  return <div>{user?.name}</div>;
}

// Lifecycle flow:
// 1. Component function runs (render)
// 2. React updates DOM
// 3. useEffect callbacks run (in order)
// 4. On next render: cleanup functions run first, then effects again
// 5. On unmount: cleanup functions run`}
      />
      <Callout type="tip">
        The cleanup function in useEffect is crucial for preventing{" "}
        <strong>memory leaks</strong>. Always clean up: timers (
        <Ref>clearInterval</Ref>), event listeners (
        <Ref>removeEventListener</Ref>), subscriptions, and fetch requests
        (AbortController).
      </Callout>
    </div>
  );
}

function C14() {
  return (
    <div>
      <STitle>What is Context API?</STitle>
      <P>
        The <strong className="text-white">Context API</strong> lets you share
        data across your component tree without passing props manually at every
        level. It solves props drilling for truly global data like: current
        user, theme, language, cart.
      </P>

      <STitle>Full Context Example — Theme System</STitle>
      <CodeBlock
        lang="jsx"
        code={`// src/context/ThemeContext.jsx
import { createContext, useContext, useState } from 'react';

// 1. CREATE: Define the context with a default value
const ThemeContext = createContext({
  theme: 'dark',
  toggleTheme: () => {}
});

// 2. PROVIDER: Custom provider component (keeps logic clean)
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. CUSTOM HOOK: Makes consuming context clean (no imports needed)
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
}

// ─────────────────────────────────────────────
// src/main.jsx — Wrap app with provider:
import { ThemeProvider } from './context/ThemeContext';

<ThemeProvider>
  <App />
</ThemeProvider>

// ─────────────────────────────────────────────
// Anywhere in the component tree:
function Navbar() {
  const { theme, toggleTheme } = useTheme();   // Clean!

  return (
    <nav className={\`nav nav-\${theme}\`}>
      <button onClick={toggleTheme}>
        {theme === 'dark' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </nav>
  );
}

// Works in deeply nested components too — no prop drilling!
function DeepButton() {
  const { theme } = useTheme();
  return <button className={theme}>I know the theme!</button>;
}`}
      />

      <STitle>Auth Context — Real World Example</STitle>
      <CodeBlock
        lang="jsx"
        code={`// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (token in localStorage)
    const token = localStorage.getItem('token');
    if (token) {
      verifyToken(token).then(userData => {
        setUser(userData);
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const { user, token } = await loginAPI(email, password);
    localStorage.setItem('token', token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

// Usage:
function App() {
  const { isLoggedIn, logout, user } = useAuth();
  return isLoggedIn
    ? <Dashboard user={user} onLogout={logout} />
    : <LoginPage />;
}`}
      />
      <Callout type="info">
        Context is great for low-frequency updates (theme, auth, language). For
        high-frequency state changes (like a real-time counter), it can cause
        performance issues — use Redux or Zustand instead.
      </Callout>
    </div>
  );
}

function C15() {
  return (
    <div>
      <STitle>React.memo — Prevent Unnecessary Re-renders</STitle>
      <P>
        <Ref>React.memo</Ref> is a Higher Order Component (HOC) that memoizes a
        component. It only re-renders if its props actually changed.
      </P>
      <CodeBlock
        lang="jsx"
        code={`import { memo, useState, useCallback, useMemo } from 'react';

// Without memo — re-renders every time parent re-renders:
function ExpensiveComponent({ items, onDelete }) {
  console.log('ExpensiveComponent rendered!');
  return <ul>{items.map(item => <li key={item.id}>{item.name}</li>)}</ul>;
}

// With memo — only re-renders if items or onDelete changes:
const ExpensiveComponent = memo(function({ items, onDelete }) {
  console.log('ExpensiveComponent rendered!');
  return <ul>{items.map(item => <li key={item.id}>{item.name}</li>)}</ul>;
});

// Parent component:
function Parent() {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([...]);

  // Without useCallback — new function every render → memo useless!
  const handleDelete = useCallback((id) => {
    setItems(prev => prev.filter(i => i.id !== id));
  }, []);

  // Without useMemo — new array every render → memo useless!
  const expensiveItems = useMemo(() => {
    return items.filter(i => i.active).sort((a, b) => a.name.localeCompare(b.name));
  }, [items]);

  return (
    <div>
      <button onClick={() => setCount(c => c + 1)}>Count: {count}</button>
      {/* ExpensiveComponent won't re-render when count changes ✅ */}
      <ExpensiveComponent items={expensiveItems} onDelete={handleDelete} />
    </div>
  );
}`}
      />

      <STitle>Code Splitting & Lazy Loading</STitle>
      <CodeBlock
        lang="jsx"
        code={`import { lazy, Suspense } from 'react';

// ❌ Normal import — loads everything upfront (big bundle):
import AdminDashboard from './pages/AdminDashboard';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';

// ✅ Lazy import — loads only when needed (smaller initial bundle):
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const Analytics = lazy(() => import('./pages/Analytics'));
const Reports = lazy(() => import('./pages/Reports'));

// Wrap lazy components in Suspense with a fallback:
function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Routes>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
    </Suspense>
  );
}

// Each page is now a SEPARATE chunk — only downloaded when visited!`}
      />

      <STitle>Performance Checklist</STitle>
      <BulletList
        color="emerald"
        items={[
          "Use React.memo on pure components that receive stable props",
          "Use useCallback for event handler functions passed as props",
          "Use useMemo for expensive computations (filtering, sorting large arrays)",
          "Use lazy() + Suspense for route-level code splitting",
          "Use the key prop correctly in lists — stable IDs, not array index",
          "Avoid creating objects/arrays in JSX (creates new reference every render)",
          "Use the React DevTools Profiler to find what's actually slow",
          "Virtualize long lists with react-virtual or react-window (1000+ items)",
        ]}
      />
      <Callout type="warning">
        Don't over-optimize! First make it work, then make it fast. useMemo and
        useCallback have their own overhead — they're not free. Only use them
        when you've identified an actual performance problem.
      </Callout>
    </div>
  );
}

function C16() {
  return (
    <div>
      <STitle>React Router v6 — Setup</STitle>
      <CodeBlock lang="bash" code={`npm install react-router-dom`} />
      <CodeBlock
        lang="jsx"
        code={`// src/main.jsx — Wrap app with BrowserRouter:
import { BrowserRouter } from 'react-router-dom';

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);`}
      />

      <STitle>Defining Routes</STitle>
      <CodeBlock
        lang="jsx"
        code={`// src/App.jsx
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

function App() {
  const { isLoggedIn } = useAuth();

  return (
    <div>
      <Navbar />   {/* Always visible */}
      <main>
        <Routes>
          {/* Basic routes */}
          <Route path="/"        element={<HomePage />} />
          <Route path="/about"   element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />

          {/* Dynamic route — :id is a URL parameter */}
          <Route path="/users/:id"           element={<UserProfile />} />
          <Route path="/products/:id/reviews" element={<ProductReviews />} />

          {/* Protected route — redirect if not logged in */}
          <Route
            path="/dashboard"
            element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" replace />}
          />

          {/* Nested routes */}
          <Route path="/settings" element={<Settings />}>
            <Route index         element={<GeneralSettings />} />
            <Route path="profile" element={<ProfileSettings />} />
            <Route path="privacy" element={<PrivacySettings />} />
          </Route>

          {/* 404 - catch all */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  );
}`}
      />

      <STitle>Navigation — useNavigate, Link, NavLink</STitle>
      <CodeBlock
        lang="jsx"
        code={`import { Link, NavLink, useNavigate, useParams, useSearchParams } from 'react-router-dom';

// Link — basic navigation (like <a> but no page reload)
<Link to="/about">About Us</Link>
<Link to={\`/users/\${userId}\`}>View Profile</Link>

// NavLink — like Link but adds "active" class when route matches
<NavLink
  to="/home"
  className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}
>
  Home
</NavLink>

// useNavigate — programmatic navigation
function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = async () => {
    await login(credentials);
    navigate('/dashboard');            // Go to dashboard after login
    navigate(-1);                      // Go back (like browser back button)
    navigate('/home', { replace: true }); // Replace history entry
  };
}

// useParams — read URL parameters
function UserProfile() {
  const { id } = useParams();         // From route path="/users/:id"
  // id = "123" for URL /users/123
  useEffect(() => { fetchUser(id); }, [id]);
}

// useSearchParams — read query string (?key=value)
function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const page = Number(searchParams.get('page') || 1);

  // Update URL search params:
  setSearchParams({ q: 'react', page: 2 });
  // URL becomes: /search?q=react&page=2
}`}
      />

      <STitle>Outlet — For Nested Routes</STitle>
      <CodeBlock
        lang="jsx"
        code={`// When using nested routes, use <Outlet /> where children should render:
import { Outlet, NavLink } from 'react-router-dom';

function Settings() {
  return (
    <div className="settings-layout">
      <aside>
        <NavLink to="/settings">General</NavLink>
        <NavLink to="/settings/profile">Profile</NavLink>
        <NavLink to="/settings/privacy">Privacy</NavLink>
      </aside>
      <main>
        <Outlet />  {/* Child route renders here */}
      </main>
    </div>
  );
}`}
      />
    </div>
  );
}

function C17() {
  return (
    <div>
      <STitle>What is Redux?</STitle>
      <P>
        <strong className="text-white">Redux</strong> is a predictable state
        management library. It stores all your application's state in a single
        JavaScript object called the{" "}
        <em className="text-cyan-300 not-italic font-semibold">store</em>. Any
        component can read from or update this store.
      </P>

      <STitle>Why Redux? When to Use It?</STitle>
      <Grid>
        <Card title="Use Redux When:" color="emerald">
          <BulletList
            color="emerald"
            items={[
              "Many components need the same data",
              "State needs to be shared across distant components",
              "Complex state logic with many updates",
              "Large team — need predictable state changes",
              "Need time-travel debugging",
            ]}
          />
        </Card>
        <Card title="DON'T Need Redux When:" color="amber">
          <BulletList
            color="amber"
            items={[
              "Small app (use useState + Context)",
              "State is only local to one component",
              "Simple parent-child relationship",
              "Under 5 people working on it",
            ]}
          />
        </Card>
      </Grid>

      <STitle>Core Redux Concepts</STitle>
      <CodeBlock
        lang="text"
        code={`THE REDUX FLOW:

  Component              Store
     │                    │
     │──── dispatch ───→  │  Action: { type: 'counter/increment', payload: 5 }
     │      (Action)      │
     │                    │  Reducer: Pure function
     │                    │  (state, action) → newState
     │                    │
     │ ←── useSelector ── │  State updated → UI re-renders
     │       (data)       │

1. STORE     = Single source of truth. Holds ALL app state.
2. ACTION    = Plain JS object describing WHAT happened: { type, payload }
3. REDUCER   = Pure function: takes (state, action), returns NEW state
4. DISPATCH  = Function to send actions to the store
5. SELECTOR  = Function to read specific data from the store`}
      />

      <STitle>Redux Without Toolkit (Classic — Understand This First)</STitle>
      <CodeBlock
        lang="jsx"
        code={`// STEP 1: Define action types (constants)
const INCREMENT = 'counter/INCREMENT';
const DECREMENT = 'counter/DECREMENT';
const RESET     = 'counter/RESET';

// STEP 2: Action creators (functions that return actions)
const increment = (amount) => ({ type: INCREMENT, payload: amount });
const decrement = ()       => ({ type: DECREMENT });
const reset     = ()       => ({ type: RESET });

// STEP 3: Reducer (pure function — no side effects!)
const initialState = { count: 0, history: [] };

function counterReducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT:
      return {
        ...state,
        count: state.count + action.payload,
        history: [...state.history, \`+\${action.payload}\`]
      };
    case DECREMENT:
      return { ...state, count: state.count - 1 };
    case RESET:
      return initialState;
    default:
      return state;   // ← Always return state for unknown actions!
  }
}

// STEP 4: Create store
import { createStore } from 'redux';  // Classic Redux (for understanding)
const store = createStore(counterReducer);

// STEP 5: Use it
store.getState();            // { count: 0, history: [] }
store.dispatch(increment(5)); // Dispatch action
store.getState();            // { count: 5, history: ['+5'] }

// Subscribe to changes:
store.subscribe(() => {
  console.log('State changed:', store.getState());
});`}
      />

      <STitle>Three Rules of Redux</STitle>
      <BulletList
        color="violet"
        items={[
          "Single Source of Truth — One store holds all state. Easy to debug.",
          "State is Read-Only — Never modify state directly. Only dispatch actions.",
          "Changes via Pure Functions — Reducers must be pure: same input always gives same output. No API calls, no Math.random(), no Date.now() inside reducers.",
        ]}
      />
      <Callout type="warning">
        Reducers must be <strong>PURE FUNCTIONS</strong>. Never mutate state
        directly in a reducer. Always return a new object. No API calls, no side
        effects inside reducers!
      </Callout>
    </div>
  );
}

function C18() {
  return (
    <div>
      <STitle>What is Redux Toolkit?</STitle>
      <P>
        <strong className="text-white">Redux Toolkit (RTK)</strong> is the
        official, recommended way to write Redux code. It drastically reduces
        boilerplate code and comes with best practices built-in.
      </P>
      <CodeBlock
        lang="bash"
        code={`npm install @reduxjs/toolkit react-redux`}
      />

      <STitle>createSlice — The Heart of RTK</STitle>
      <P>
        <Ref>createSlice</Ref> automatically generates action creators and
        action types from your reducer functions. No more switch statements or
        separate action files!
      </P>
      <CodeBlock
        lang="jsx"
        code={`// src/store/slices/counterSlice.js
import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',          // Used in action type: 'counter/increment'
  initialState: {
    count: 0,
    step: 1,
  },
  reducers: {
    // RTK uses Immer internally — you CAN mutate state directly here!
    increment: (state) => {
      state.count += state.step;   // Looks like mutation but it's safe!
    },
    decrement: (state) => {
      state.count -= state.step;
    },
    incrementByAmount: (state, action) => {
      state.count += action.payload;   // payload from dispatch
    },
    setStep: (state, action) => {
      state.step = action.payload;
    },
    reset: (state) => {
      state.count = 0;
      state.step = 1;
    },
  },
});

// Auto-generated action creators:
export const { increment, decrement, incrementByAmount, setStep, reset }
  = counterSlice.actions;

// The reducer:
export default counterSlice.reducer;`}
      />

      <STitle>configureStore — Setting Up the Store</STitle>
      <CodeBlock
        lang="jsx"
        code={`// src/store/store.js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import cartReducer    from './slices/cartSlice';
import userReducer    from './slices/userSlice';

const store = configureStore({
  reducer: {
    counter: counterReducer,   // Access via state.counter
    cart:    cartReducer,      // Access via state.cart
    user:    userReducer,      // Access via state.user
  },
  // Redux DevTools Extension enabled automatically in development!
  // Immer included automatically — safe mutations in reducers!
  // Redux Thunk middleware included automatically!
});

export default store;`}
      />

      <STitle>A Complete Cart Slice Example</STitle>
      <CodeBlock
        lang="jsx"
        code={`// src/store/slices/cartSlice.js
import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],          // [{ id, name, price, quantity }]
    isOpen: false,
  },
  reducers: {
    addToCart: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find(i => i.id === product.id);

      if (existingItem) {
        existingItem.quantity += 1;   // Immer makes this safe!
      } else {
        state.items.push({ ...product, quantity: 1 });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(i => i.id === id);
      if (item) item.quantity = quantity;
    },
    clearCart: (state) => {
      state.items = [];
    },
    toggleCart: (state) => {
      state.isOpen = !state.isOpen;
    },
  },
});

// Selectors — derived data from state:
export const selectCartItems    = state => state.cart.items;
export const selectCartTotal    = state =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectCartCount    = state =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectIsCartOpen   = state => state.cart.isOpen;

export const { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart }
  = cartSlice.actions;
export default cartSlice.reducer;`}
      />
    </div>
  );
}

function C19() {
  return (
    <div>
      <STitle>Connecting React to Redux</STitle>
      <CodeBlock
        lang="jsx"
        code={`// src/main.jsx — Wrap app with Provider:
import { Provider } from 'react-redux';
import store from './store/store';

ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>    {/* Makes store available everywhere */}
    <App />
  </Provider>
);`}
      />

      <STitle>useSelector — Read from Store</STitle>
      <CodeBlock
        lang="jsx"
        code={`import { useSelector } from 'react-redux';
import { selectCartItems, selectCartTotal, selectCartCount } from '../store/slices/cartSlice';

function CartIcon() {
  // useSelector subscribes to store — re-renders when selected value changes
  const itemCount = useSelector(selectCartCount);

  return (
    <button>
      🛒 Cart {itemCount > 0 && <span className="badge">{itemCount}</span>}
    </button>
  );
}

function CartSummary() {
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  return (
    <div>
      <p>{items.length} items in cart</p>
      <p>Total: ₹{total.toFixed(2)}</p>
    </div>
  );
}

// ❌ Avoid selecting entire state — causes unnecessary re-renders:
const everything = useSelector(state => state);   // Re-renders on ANY change!

// ✅ Select only what you need:
const count = useSelector(state => state.counter.count);   // Only re-renders when count changes`}
      />

      <STitle>useDispatch — Update Store</STitle>
      <CodeBlock
        lang="jsx"
        code={`import { useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity } from '../store/slices/cartSlice';
import { increment, decrement, incrementByAmount } from '../store/slices/counterSlice';

function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));    // Dispatch action with payload
  };

  return (
    <div>
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <button onClick={handleAddToCart}>Add to Cart</button>
    </div>
  );
}

function Counter() {
  const dispatch = useDispatch();
  const count = useSelector(state => state.counter.count);

  return (
    <div>
      <button onClick={() => dispatch(decrement())}>-</button>
      <span>{count}</span>
      <button onClick={() => dispatch(increment())}>+</button>
      <button onClick={() => dispatch(incrementByAmount(10))}>+10</button>
    </div>
  );
}`}
      />

      <STitle>The Complete Flow — Visualized</STitle>
      <CodeBlock
        lang="text"
        code={`USER CLICKS "Add to Cart"
        │
        ▼
  dispatch(addToCart({ id: 5, name: 'Laptop', price: 50000 }))
        │
        ▼
  Redux Store receives action:
  { type: 'cart/addToCart', payload: { id: 5, name: 'Laptop', price: 50000 } }
        │
        ▼
  cartSlice reducer runs:
  (currentState, action) → newState
  → Finds no existing item with id:5
  → Pushes { id:5, name:'Laptop', price:50000, quantity:1 } to items array
        │
        ▼
  Store state updated:
  { cart: { items: [{ id:5, name:'Laptop', price:50000, quantity:1 }], isOpen:false } }
        │
        ▼
  All useSelector subscribers re-check their selected values
  → CartIcon: itemCount changed from 0 to 1 → re-renders
  → CartSummary: items and total changed → re-renders
  → ProductCard: not subscribed to cart → does NOT re-render ✅`}
      />
    </div>
  );
}

function C20() {
  return (
    <div>
      <STitle>The Problem — Reducers Must Be Pure</STitle>
      <P>
        Reducers cannot contain async code (no API calls, no Promises). But real
        apps need to fetch data! Solution:{" "}
        <strong className="text-white">Redux Thunk</strong> — included
        automatically in Redux Toolkit.
      </P>

      <STitle>createAsyncThunk — RTK's Async Solution</STitle>
      <CodeBlock
        lang="jsx"
        code={`// src/store/slices/usersSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// createAsyncThunk(actionName, asyncFunction)
// It auto-creates 3 actions: pending, fulfilled, rejected

export const fetchUsers = createAsyncThunk(
  'users/fetchAll',        // action type prefix
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Server error');
      return await response.json();    // This becomes action.payload in fulfilled
    } catch (error) {
      return rejectWithValue(error.message);   // This becomes payload in rejected
    }
  }
);

export const createUser = createAsyncThunk(
  'users/create',
  async (userData, { rejectWithValue }) => {
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    list: [],
    loading: false,
    error: null,
    selectedUser: null,
  },
  reducers: {
    selectUser: (state, action) => {
      state.selectedUser = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },

  // Handle async thunk actions:
  extraReducers: (builder) => {
    builder
      // fetchUsers:
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;   // Data from API
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;  // Error message
      })

      // createUser:
      .addCase(createUser.fulfilled, (state, action) => {
        state.list.push(action.payload);   // Add new user to list
      });
  },
});

export const { selectUser, clearError } = usersSlice.actions;
export default usersSlice.reducer;`}
      />

      <STitle>Using Async Thunks in Components</STitle>
      <CodeBlock
        lang="jsx"
        code={`import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, createUser } from '../store/slices/usersSlice';

function UsersPage() {
  const dispatch = useDispatch();
  const { list: users, loading, error } = useSelector(state => state.users);

  // Fetch users on mount:
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleCreateUser = async () => {
    const result = await dispatch(createUser({ name: 'New User' }));

    // Check if it succeeded:
    if (createUser.fulfilled.match(result)) {
      console.log('User created!', result.payload);
    } else {
      console.log('Failed:', result.payload);
    }
  };

  if (loading) return <div className="spinner">Loading...</div>;
  if (error)   return <div className="error">Error: {error}</div>;

  return (
    <div>
      <button onClick={handleCreateUser}>Add User</button>
      {users.map(user => (
        <div key={user.id}>{user.name} — {user.email}</div>
      ))}
    </div>
  );
}`}
      />
      <Callout type="tip">
        <Ref>createAsyncThunk</Ref> automatically handles the
        pending/fulfilled/rejected states for you. This is the standard pattern
        for all API calls in RTK apps. The three lifecycle states let you show
        loading spinners, success data, and error messages easily.
      </Callout>
    </div>
  );
}

function C21() {
  return (
    <div>
      <STitle>Folder Structure — The Feature-First Pattern</STitle>
      <CodeBlock
        lang="text"
        code={`src/
├── app/
│   └── store.js              ← Redux store configuration
│
├── features/                 ← Feature-based organization
│   ├── auth/
│   │   ├── authSlice.js
│   │   ├── AuthContext.jsx
│   │   ├── LoginForm.jsx
│   │   └── useAuth.js
│   ├── cart/
│   │   ├── cartSlice.js
│   │   ├── Cart.jsx
│   │   ├── CartItem.jsx
│   │   └── cartSelectors.js
│   └── products/
│       ├── productsSlice.js
│       ├── ProductList.jsx
│       ├── ProductCard.jsx
│       └── useProducts.js
│
├── components/               ← Shared/reusable UI components
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   └── Spinner.jsx
│   └── layout/
│       ├── Navbar.jsx
│       └── Footer.jsx
│
├── hooks/                    ← Shared custom hooks
│   ├── useFetch.js
│   ├── useLocalStorage.js
│   └── useDebounce.js
│
├── pages/                    ← Route-level components
│   ├── HomePage.jsx
│   ├── ProductsPage.jsx
│   └── CheckoutPage.jsx
│
├── utils/                    ← Helper functions
│   ├── formatCurrency.js
│   ├── validateEmail.js
│   └── apiClient.js
│
└── App.jsx`}
      />

      <STitle>Component Best Practices</STitle>
      <CodeBlock
        lang="jsx"
        code={`// ✅ GOOD: Single Responsibility
// Each component does ONE thing well

function UserAvatar({ src, name, size = 40 }) {
  return <img src={src} alt={name} width={size} height={size} className="rounded-full" />;
}

function UserName({ name, role }) {
  return (
    <div>
      <strong>{name}</strong>
      <span className="text-gray-500">{role}</span>
    </div>
  );
}

function UserCard({ user }) {
  return (
    <div className="user-card">
      <UserAvatar src={user.photo} name={user.name} />
      <UserName name={user.name} role={user.role} />
    </div>
  );
}

// ✅ GOOD: Consistent naming:
// - Components:     PascalCase (UserCard, ProductList)
// - Hooks:          camelCase starting with 'use' (useFetch, useAuth)
// - Event handlers: handle + Event (handleClick, handleSubmit)
// - Files:          Match component name (UserCard.jsx)
// - Redux slices:   camelCase + Slice (cartSlice.js)

// ✅ GOOD: Selector functions keep components clean:
// In slice file:
export const selectActiveProducts = state =>
  state.products.list.filter(p => p.isActive);

// In component:
const products = useSelector(selectActiveProducts);  // Clean!
// Not: state => state.products.list.filter(p => p.isActive) — messy inline`}
      />

      <STitle>API Client — Centralize All API Calls</STitle>
      <CodeBlock
        lang="jsx"
        code={`// src/utils/apiClient.js
const BASE_URL = import.meta.env.VITE_API_URL || 'https://api.example.com';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: \`Bearer \${token}\` }),
    ...options.headers,
  };

  const response = await fetch(\`\${BASE_URL}\${endpoint}\`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'API request failed');
  }

  return response.json();
}

export const api = {
  get:    (url)          => request(url),
  post:   (url, data)    => request(url, { method: 'POST', body: JSON.stringify(data) }),
  put:    (url, data)    => request(url, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (url)          => request(url, { method: 'DELETE' }),
};

// Usage in thunks:
export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  return await api.get('/products');
});`}
      />
    </div>
  );
}

function C22() {
  return (
    <div>
      <STitle>Example 1: Counter App</STitle>
      <CodeBlock
        lang="jsx"
        code={`// Complete Counter with Redux Toolkit

// counterSlice.js
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0, step: 1, history: [] },
  reducers: {
    increment:  s => { s.value += s.step; s.history.push(\`+\${s.step}\`); },
    decrement:  s => { s.value -= s.step; s.history.push(\`-\${s.step}\`); },
    setStep:    (s, a) => { s.step = Number(a.payload); },
    reset:      s => { s.value = 0; s.history = []; },
  },
});

// Counter.jsx
function Counter() {
  const dispatch = useDispatch();
  const { value, step, history } = useSelector(s => s.counter);

  return (
    <div className="counter-app">
      <h1 className="text-6xl font-bold">{value}</h1>

      <div className="controls">
        <button onClick={() => dispatch(decrement())}>− {step}</button>
        <button onClick={() => dispatch(increment())}>+ {step}</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>

      <div className="step-control">
        <label>Step: </label>
        <input
          type="range" min="1" max="10" value={step}
          onChange={e => dispatch(setStep(e.target.value))}
        />
        <span>{step}</span>
      </div>

      <div className="history">
        <h3>History</h3>
        {history.map((h, i) => <span key={i} className="tag">{h}</span>)}
      </div>
    </div>
  );
}`}
      />

      <STitle>Example 2: Todo App with Redux</STitle>
      <CodeBlock
        lang="jsx"
        code={`// todosSlice.js
const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: [],
    filter: 'all',   // 'all' | 'active' | 'completed'
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.push({
        id: Date.now(),
        text: action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      });
    },
    toggleTodo: (state, action) => {
      const todo = state.items.find(t => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    editTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.items.find(t => t.id === id);
      if (todo) todo.text = text;
    },
    clearCompleted: state => {
      state.items = state.items.filter(t => !t.completed);
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
  },
});

// Selectors:
export const selectFilteredTodos = state => {
  const { items, filter } = state.todos;
  if (filter === 'active')    return items.filter(t => !t.completed);
  if (filter === 'completed') return items.filter(t =>  t.completed);
  return items;
};
export const selectTodoStats = state => ({
  total:     state.todos.items.length,
  active:    state.todos.items.filter(t => !t.completed).length,
  completed: state.todos.items.filter(t =>  t.completed).length,
});`}
      />

      <STitle>Example 3: API Fetch UI</STitle>
      <CodeBlock
        lang="jsx"
        code={`// postsSlice.js
export const fetchPosts = createAsyncThunk('posts/fetch', async (page = 1) => {
  const res = await fetch(\`https://jsonplaceholder.typicode.com/posts?_page=\${page}&_limit=10\`);
  return res.json();
});

const postsSlice = createSlice({
  name: 'posts',
  initialState: { items: [], loading: false, error: null, page: 1, hasMore: true },
  reducers: {
    nextPage: state => { state.page += 1; }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchPosts.pending,   state => { state.loading = true; state.error = null; })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = [...state.items, ...action.payload];
        state.hasMore = action.payload.length === 10;
      })
      .addCase(fetchPosts.rejected,  (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// PostsPage.jsx
function PostsPage() {
  const dispatch = useDispatch();
  const { items, loading, error, page, hasMore } = useSelector(s => s.posts);

  useEffect(() => { dispatch(fetchPosts(page)); }, [page]);

  return (
    <div>
      {items.map(post => (
        <article key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </article>
      ))}
      {loading && <div className="spinner">Loading...</div>}
      {error && <p className="error">{error}</p>}
      {hasMore && !loading && (
        <button onClick={() => dispatch(nextPage())}>Load More</button>
      )}
    </div>
  );
}`}
      />
    </div>
  );
}

function C23() {
  return (
    <div>
      <STitle>Project 1: Todo App (Full Redux)</STitle>
      <P>
        A complete production-ready Todo app with Redux Toolkit, filtering, and
        local persistence.
      </P>
      <CodeBlock
        lang="jsx"
        code={`// Complete Todo App — All files shown together for clarity

// ── store/store.js ──────────────────────────────────────
import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';

export const store = configureStore({
  reducer: { todos: todosReducer }
});

// ── store/todosSlice.js ─────────────────────────────────
import { createSlice } from '@reduxjs/toolkit';

const saved = localStorage.getItem('todos');

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    items: saved ? JSON.parse(saved) : [],
    filter: 'all',
    editingId: null,
  },
  reducers: {
    addTodo: (state, { payload }) => {
      if (!payload.trim()) return;
      state.items.unshift({ id: crypto.randomUUID(), text: payload.trim(), done: false });
      localStorage.setItem('todos', JSON.stringify(state.items));
    },
    toggleTodo: (state, { payload }) => {
      const t = state.items.find(t => t.id === payload);
      if (t) { t.done = !t.done; localStorage.setItem('todos', JSON.stringify(state.items)); }
    },
    deleteTodo: (state, { payload }) => {
      state.items = state.items.filter(t => t.id !== payload);
      localStorage.setItem('todos', JSON.stringify(state.items));
    },
    editTodo: (state, { payload: { id, text } }) => {
      const t = state.items.find(t => t.id === id);
      if (t && text.trim()) { t.text = text.trim(); localStorage.setItem('todos', JSON.stringify(state.items)); }
      state.editingId = null;
    },
    setEditingId: (state, { payload }) => { state.editingId = payload; },
    setFilter: (state, { payload }) => { state.filter = payload; },
    clearDone: state => {
      state.items = state.items.filter(t => !t.done);
      localStorage.setItem('todos', JSON.stringify(state.items));
    },
  },
});
export const { addTodo, toggleTodo, deleteTodo, editTodo, setEditingId, setFilter, clearDone } = todosSlice.actions;
export const selectFiltered = state => {
  const { items, filter } = state.todos;
  if (filter === 'active') return items.filter(t => !t.done);
  if (filter === 'done')   return items.filter(t =>  t.done);
  return items;
};
export default todosSlice.reducer;

// ── App.jsx ─────────────────────────────────────────────
import { useState } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';

function TodoApp() {
  const dispatch = useDispatch();
  const [input, setInput] = useState('');
  const [editText, setEditText] = useState('');
  const todos = useSelector(selectFiltered);
  const { filter, items, editingId } = useSelector(s => s.todos);
  const activeCount = items.filter(t => !t.done).length;

  const handleAdd = (e) => {
    e.preventDefault();
    dispatch(addTodo(input));
    setInput('');
  };

  const startEdit = (todo) => {
    dispatch(setEditingId(todo.id));
    setEditText(todo.text);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-start justify-center pt-16 px-4">
      <div className="w-full max-w-lg">
        <h1 className="text-3xl font-bold text-white mb-2">📝 Todo App</h1>
        <p className="text-slate-400 mb-6">{activeCount} task{activeCount !== 1 ? 's' : ''} remaining</p>

        {/* Add form */}
        <form onSubmit={handleAdd} className="flex gap-2 mb-4">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 bg-slate-800 text-white px-4 py-2 rounded-lg border border-slate-600 focus:border-cyan-500 outline-none"
          />
          <button type="submit" className="bg-cyan-500 text-black px-4 py-2 rounded-lg font-bold hover:bg-cyan-400">
            Add
          </button>
        </form>

        {/* Filters */}
        <div className="flex gap-2 mb-4">
          {['all', 'active', 'done'].map(f => (
            <button
              key={f}
              onClick={() => dispatch(setFilter(f))}
              className={\`px-3 py-1 rounded text-sm font-medium transition-colors \${filter === f ? 'bg-cyan-500 text-black' : 'text-slate-400 hover:text-white'}\`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
          {items.some(t => t.done) && (
            <button onClick={() => dispatch(clearDone())} className="ml-auto text-rose-400 text-sm hover:text-rose-300">
              Clear done
            </button>
          )}
        </div>

        {/* Todo list */}
        <ul className="space-y-2">
          {todos.map(todo => (
            <li key={todo.id} className="flex items-center gap-3 bg-slate-800 px-4 py-3 rounded-lg border border-slate-700">
              <input type="checkbox" checked={todo.done} onChange={() => dispatch(toggleTodo(todo.id))} className="accent-cyan-500 w-4 h-4" />
              {editingId === todo.id ? (
                <input
                  value={editText}
                  onChange={e => setEditText(e.target.value)}
                  onBlur={() => dispatch(editTodo({ id: todo.id, text: editText }))}
                  onKeyDown={e => e.key === 'Enter' && dispatch(editTodo({ id: todo.id, text: editText }))}
                  className="flex-1 bg-slate-700 text-white px-2 py-1 rounded outline-none border border-cyan-500"
                  autoFocus
                />
              ) : (
                <span className={\`flex-1 \${todo.done ? 'line-through text-slate-500' : 'text-white'}\`} onDoubleClick={() => startEdit(todo)}>
                  {todo.text}
                </span>
              )}
              <button onClick={() => startEdit(todo)} className="text-slate-400 hover:text-cyan-400 text-sm">✏️</button>
              <button onClick={() => dispatch(deleteTodo(todo.id))} className="text-slate-400 hover:text-rose-400 text-sm">🗑️</button>
            </li>
          ))}
          {todos.length === 0 && <li className="text-center text-slate-500 py-8">No tasks found</li>}
        </ul>
      </div>
    </div>
  );
}

// Wrap with Provider in main.jsx:
// <Provider store={store}><TodoApp /></Provider>`}
      />

      <STitle>Project 2: Shopping Cart</STitle>
      <CodeBlock
        lang="jsx"
        code={`// Shopping Cart — Key parts shown:

// cartSlice.js (same as Chapter 18 example)
// See Chapter 18 for the full cartSlice

// ProductsPage.jsx
function ProductsPage() {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);

  const products = [
    { id: 1, name: 'React Hoodie', price: 1499, emoji: '👕' },
    { id: 2, name: 'Redux Mug',    price: 399,  emoji: '☕' },
    { id: 3, name: 'JS Notebook',  price: 299,  emoji: '📓' },
    { id: 4, name: 'Dev Stickers', price: 149,  emoji: '🎨' },
  ];

  return (
    <div className="p-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-white">Dev Store</h1>
        <button className="relative" onClick={() => dispatch(toggleCart())}>
          🛒 <span className="badge">{cartCount}</span>
        </button>
      </header>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-slate-800 p-4 rounded-xl text-center border border-slate-700">
            <div className="text-5xl mb-3">{p.emoji}</div>
            <h3 className="text-white font-semibold mb-1">{p.name}</h3>
            <p className="text-cyan-400 font-bold mb-3">₹{p.price}</p>
            <button
              onClick={() => dispatch(addToCart(p))}
              className="w-full bg-cyan-500 text-black py-2 rounded-lg font-semibold hover:bg-cyan-400 text-sm"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart sidebar — shown when isOpen */}
      <CartSidebar />
    </div>
  );
}

// CartSidebar.jsx
function CartSidebar() {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsCartOpen);
  const items  = useSelector(selectCartItems);
  const total  = useSelector(selectCartTotal);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="bg-black/50 flex-1" onClick={() => dispatch(toggleCart())} />
      <div className="w-80 bg-slate-900 h-full p-6 border-l border-slate-700 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Your Cart</h2>
          <button onClick={() => dispatch(toggleCart())} className="text-slate-400 text-xl">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3">
          {items.length === 0
            ? <p className="text-slate-500 text-center pt-8">Cart is empty</p>
            : items.map(item => (
              <div key={item.id} className="flex items-center gap-3 bg-slate-800 p-3 rounded-lg">
                <span className="text-2xl">{item.emoji}</span>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">{item.name}</p>
                  <p className="text-cyan-400 text-xs">₹{item.price} × {item.quantity}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 < 1 ? 1 : item.quantity - 1 }))} className="text-slate-400 hover:text-white w-6 h-6 flex items-center justify-center bg-slate-700 rounded">-</button>
                  <span className="text-white w-6 text-center text-sm">{item.quantity}</span>
                  <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))} className="text-slate-400 hover:text-white w-6 h-6 flex items-center justify-center bg-slate-700 rounded">+</button>
                </div>
                <button onClick={() => dispatch(removeFromCart(item.id))} className="text-rose-400 hover:text-rose-300 text-sm">🗑️</button>
              </div>
            ))
          }
        </div>

        {items.length > 0 && (
          <div className="border-t border-slate-700 pt-4 mt-4">
            <div className="flex justify-between text-white font-bold mb-4">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
            <button className="w-full bg-cyan-500 text-black py-3 rounded-xl font-bold hover:bg-cyan-400">
              Checkout →
            </button>
            <button onClick={() => dispatch(clearCart())} className="w-full text-slate-400 mt-2 text-sm hover:text-white">
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}`}
      />

      <STitle>Project 3: Dashboard UI</STitle>
      <CodeBlock
        lang="jsx"
        code={`// Dashboard with Redux + async data fetching

// dashboardSlice.js
export const fetchDashboard = createAsyncThunk('dashboard/fetch', async () => {
  // Simulate API call:
  await new Promise(r => setTimeout(r, 1200));
  return {
    stats: [
      { label: 'Total Users',    value: '24,891', change: '+12%', up: true },
      { label: 'Revenue',        value: '₹8.4L',  change: '+8%',  up: true },
      { label: 'Active Sessions',value: '1,429',  change: '-3%',  up: false },
      { label: 'Conversion',     value: '3.24%',  change: '+0.5%',up: true },
    ],
    recentUsers: [
      { id: 1, name: 'Rohan Sharma',  email: 'rohan@mail.com',  plan: 'Pro',  joined: '2 hrs ago' },
      { id: 2, name: 'Priya Patel',   email: 'priya@mail.com',  plan: 'Free', joined: '5 hrs ago' },
      { id: 3, name: 'Amit Singh',    email: 'amit@mail.com',   plan: 'Pro',  joined: '1 day ago' },
      { id: 4, name: 'Neha Gupta',    email: 'neha@mail.com',   plan: 'Team', joined: '2 days ago' },
    ],
  };
});

// Dashboard.jsx
function Dashboard() {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector(s => s.dashboard);

  useEffect(() => { dispatch(fetchDashboard()); }, []);

  if (loading) return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="text-center">
        <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-400">Loading dashboard...</p>
      </div>
    </div>
  );

  if (error) return <div className="text-rose-400 p-8">Error: {error}</div>;
  if (!data) return null;

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 text-sm">Welcome back! Here's what's happening.</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {data.stats.map(stat => (
            <div key={stat.label} className="bg-slate-800 p-4 rounded-xl border border-slate-700">
              <p className="text-slate-400 text-xs mb-1">{stat.label}</p>
              <p className="text-white text-2xl font-bold">{stat.value}</p>
              <span className={\`text-xs font-semibold \${stat.up ? 'text-emerald-400' : 'text-rose-400'}\`}>
                {stat.up ? '↑' : '↓'} {stat.change}
              </span>
            </div>
          ))}
        </div>

        {/* Recent users table */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-700">
            <h2 className="text-white font-semibold">Recent Users</h2>
          </div>
          <table className="w-full">
            <thead className="bg-slate-900/50">
              <tr>
                {['Name', 'Email', 'Plan', 'Joined'].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700">
              {data.recentUsers.map(user => (
                <tr key={user.id} className="hover:bg-slate-700/50 transition-colors">
                  <td className="px-6 py-4 text-white text-sm">{user.name}</td>
                  <td className="px-6 py-4 text-slate-400 text-sm">{user.email}</td>
                  <td className="px-6 py-4">
                    <span className={\`text-xs px-2 py-1 rounded-full font-semibold \${
                      user.plan === 'Pro'  ? 'bg-cyan-500/20 text-cyan-300' :
                      user.plan === 'Team' ? 'bg-violet-500/20 text-violet-300' :
                      'bg-slate-600/50 text-slate-300'
                    }\`}>{user.plan}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-sm">{user.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}`}
      />

      <Callout type="tip">
        These three projects cover everything in the course. Build them
        yourself, deploy them to Vercel or Netlify (both free), and add them to
        your portfolio. Real projects on your GitHub are what get you hired!
      </Callout>

      <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-cyan-950/60 to-violet-950/60 border border-cyan-500/20 text-center">
        <div className="text-4xl mb-3">🎉</div>
        <h2 className="text-2xl font-bold text-white mb-2">
          You've Completed the Course!
        </h2>
        <p className="text-slate-300 text-sm mb-4">
          You now know React, Redux Toolkit, Hooks, Routing, Context API, Async
          operations, and real-world project patterns.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {[
            "React 18",
            "Redux Toolkit",
            "Custom Hooks",
            "React Router v6",
            "Async Thunks",
            "Context API",
            "Performance",
            "Best Practices",
          ].map((t) => (
            <span
              key={t}
              className="bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold px-3 py-1 rounded-full"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const CHAPTER_CONTENT = {
  intro: <C01 />,
  how: <C02 />,
  setup: <C03 />,
  jsx: <C04 />,
  components: <C05 />,
  props: <C06 />,
  state: <C07 />,
  events: <C08 />,
  conditional: <C09 />,
  lists: <C10 />,
  forms: <C11 />,
  hooks: <C12 />,
  lifecycle: <C13 />,
  context: <C14 />,
  perf: <C15 />,
  routing: <C16 />,
  redux: <C17 />,
  toolkit: <C18 />,
  integration: <C19 />,
  async: <C20 />,
  bestpractices: <C21 />,
  realworld: <C22 />,
  projects: <C23 />,
};

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function ReactRedux() {
  const [active, setActive] = useState("intro");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("rr-progress") || "{}");
    } catch {
      return {};
    }
  });
  const contentRef = useRef(null);

  const save = (id) => {
    const next = { ...progress, [id]: true };
    setProgress(next);
    try {
      localStorage.setItem("rr-progress", JSON.stringify(next));
    } catch {}
  };

  const idx = CHAPTERS.findIndex((c) => c.id === active);
  const chapter = CHAPTERS[idx];
  const done = Object.values(progress).filter(Boolean).length;

  const go = (id) => {
    setActive(id);
    setSidebarOpen(false);
    if (contentRef.current)
      contentRef.current.scrollTo({ top: 0, behavior: "smooth" });
  };

  const levelGroups = [
    {
      label: "Beginner",
      ids: CHAPTERS.filter((c) => c.level === "beginner").map((c) => c.id),
    },
    {
      label: "Intermediate",
      ids: CHAPTERS.filter((c) => c.level === "intermediate").map((c) => c.id),
    },
    {
      label: "Advanced",
      ids: CHAPTERS.filter((c) => c.level === "advanced").map((c) => c.id),
    },
    {
      label: "Pro",
      ids: CHAPTERS.filter((c) => c.level === "pro").map((c) => c.id),
    },
  ];

  return (
    <div
      className="flex h-screen bg-slate-950 text-white overflow-hidden"
      style={{ fontFamily: "'system-ui', sans-serif" }}
    >
      {/* ── SIDEBAR ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Logo */}
        <div className="px-5 py-5 border-b border-slate-800 flex-shrink-0">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center text-white font-black text-sm flex-shrink-0">
              ⚛️
            </div>
            <div>
              <p className="font-black text-white text-sm leading-tight">
                React + Redux
              </p>
              <p className="text-xs text-slate-500 font-semibold">
                Master Course · Zero → Pro
              </p>
            </div>
          </div>
          {/* Progress */}
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-slate-500">Progress</span>
              <span className="text-cyan-400 font-bold">
                {done}/{CHAPTERS.length}
              </span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full transition-all duration-700"
                style={{ width: `${(done / CHAPTERS.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          {levelGroups.map(({ label, ids }) => (
            <div key={label}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 px-2 py-2 mt-1">
                {label}
              </p>
              {CHAPTERS.filter((c) => ids.includes(c.id)).map((ch) => {
                const isActive = ch.id === active;
                const isDone = progress[ch.id];
                return (
                  <button
                    key={ch.id}
                    onClick={() => go(ch.id)}
                    className={`w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-lg mb-0.5 transition-all text-xs border ${
                      isActive
                        ? "bg-cyan-500/10 border-cyan-500/20 text-cyan-300"
                        : "hover:bg-slate-800 text-slate-400 hover:text-slate-200 border-transparent"
                    }`}
                  >
                    <span className="flex-shrink-0 text-sm">{ch.icon}</span>
                    <span className="flex-1 font-medium leading-tight">
                      {ch.title}
                    </span>
                    <span
                      className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-[9px] ${isDone ? "bg-emerald-500 text-black" : "bg-slate-800 text-slate-600 border border-slate-700"}`}
                    >
                      {isDone ? "✓" : ch.num}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── MAIN ── */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Topbar */}
        <header className="flex items-center gap-3 px-5 py-3 bg-slate-900/90 border-b border-slate-800 flex-shrink-0 backdrop-blur">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-white"
          >
            ☰
          </button>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] text-slate-500 font-mono">
              Chapter {chapter.num}
            </p>
            <h2 className="text-white font-bold text-sm truncate">
              {chapter.icon} {chapter.title}
            </h2>
          </div>
          <div className="flex-shrink-0">
            {chapter.level === "beginner" && (
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border bg-emerald-500/15 text-emerald-300 border-emerald-500/25">
                Beginner
              </span>
            )}
            {chapter.level === "intermediate" && (
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border bg-amber-500/15 text-amber-300 border-amber-500/25">
                Intermediate
              </span>
            )}
            {chapter.level === "advanced" && (
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border bg-rose-500/15 text-rose-300 border-rose-500/25">
                Advanced
              </span>
            )}
            {chapter.level === "pro" && (
              <span className="text-[10px] font-bold px-2.5 py-1 rounded-full border bg-violet-500/20 text-violet-300 border-violet-500/30">
                Pro
              </span>
            )}
          </div>
        </header>

        {/* Content */}
        <main ref={contentRef} className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8">
            {/* Hero */}
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-gradient-to-br from-slate-800/80 to-slate-900/80 border border-slate-700/60 mb-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-cyan-500/5 to-transparent rounded-full pointer-events-none" />
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 border border-cyan-500/20">
                {chapter.icon}
              </div>
              <div>
                <p className="font-mono text-[11px] text-cyan-400 mb-1 tracking-wider">
                  CHAPTER {chapter.num}
                </p>
                <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight mb-2">
                  {chapter.title}
                </h1>
                <div className="flex flex-wrap gap-2">
                  {chapter.id.includes("hook") ||
                  chapter.id === "state" ||
                  chapter.id === "redux" ||
                  chapter.id === "toolkit" ? (
                    <span className="text-[10px] bg-rose-500/15 text-rose-300 border border-rose-500/25 px-2 py-0.5 rounded-full font-bold">
                      ⭐ Core Concept
                    </span>
                  ) : null}
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${LEVEL_STYLES[chapter.level].badge}`}
                  >
                    {LEVEL_STYLES[chapter.level].label}
                  </span>
                </div>
              </div>
            </div>

            {/* Chapter body */}
            <div>{CHAPTER_CONTENT[active]}</div>

            {/* Bottom nav */}
            <div className="mt-12 pt-6 border-t border-slate-800">
              {!progress[active] ? (
                <button
                  onClick={() => save(active)}
                  className="w-full mb-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  ✓ Mark Chapter Complete
                </button>
              ) : (
                <div className="w-full mb-4 py-3 rounded-xl border border-emerald-700/40 bg-emerald-900/20 text-emerald-400 font-bold text-sm text-center">
                  ✓ Chapter Completed!
                </div>
              )}
              <div className="flex gap-3">
                {idx > 0 && (
                  <button
                    onClick={() => go(CHAPTERS[idx - 1].id)}
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-medium transition-colors flex items-center gap-2 min-w-0"
                  >
                    <span className="text-slate-500 flex-shrink-0">←</span>
                    <span className="truncate">{CHAPTERS[idx - 1].title}</span>
                  </button>
                )}
                {idx < CHAPTERS.length - 1 ? (
                  <button
                    onClick={() => go(CHAPTERS[idx + 1].id)}
                    className="flex-1 py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold transition-colors flex items-center justify-end gap-2 min-w-0"
                  >
                    <span className="truncate">{CHAPTERS[idx + 1].title}</span>
                    <span className="flex-shrink-0">→</span>
                  </button>
                ) : (
                  <div className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-cyan-600 to-violet-600 text-white text-sm font-bold text-center flex items-center justify-center">
                    🎓 Course Complete — You're a Pro!
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
