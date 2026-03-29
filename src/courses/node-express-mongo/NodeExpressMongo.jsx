import { useState, useEffect, useRef } from "react";

// ─── REUSABLE COMPONENTS ──────────────────────────────────────────────────────

function Intro({ icon, title, subtitle }) {
  return (
    <div className="flex items-start gap-4 py-4 border-b border-slate-700/50 mb-4">
      <span className="text-4xl">{icon}</span>
      <div>
        <h2 className="text-xl font-extrabold text-white">{title}</h2>
        <p className="text-slate-400 text-sm mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}

function CodeBlock({ code, label, lang = "js" }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };
  return (
    <div className="rounded-xl overflow-hidden border border-slate-700/50 shadow-lg my-3">
      <div className="flex items-center justify-between bg-slate-900 px-4 py-2 border-b border-slate-700/50">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <span className="w-3 h-3 rounded-full bg-green-500/70" />
          <span className="ml-2 text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
            {label}
          </span>
        </div>
        <button
          onClick={copy}
          className="text-xs text-slate-500 hover:text-white transition-colors"
        >
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-[#0d1117] p-5 overflow-x-auto">
        <code className="text-sm text-slate-300 font-mono leading-relaxed whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}

function Callout({ type = "tip", title, children }) {
  const s = {
    tip: {
      bg: "bg-emerald-900/30 border-emerald-500/40",
      icon: "💡",
      tc: "text-emerald-300",
    },
    warn: {
      bg: "bg-amber-900/30  border-amber-500/40",
      icon: "⚠️",
      tc: "text-amber-300",
    },
    info: {
      bg: "bg-sky-900/30    border-sky-500/40",
      icon: "ℹ️",
      tc: "text-sky-300",
    },
    danger: {
      bg: "bg-red-900/30    border-red-500/40",
      icon: "🚨",
      tc: "text-red-300",
    },
    pro: {
      bg: "bg-violet-900/30 border-violet-500/40",
      icon: "🚀",
      tc: "text-violet-300",
    },
  }[type];
  return (
    <div className={`${s.bg} border rounded-xl p-4 flex gap-3 my-3`}>
      <span className="text-xl shrink-0">{s.icon}</span>
      <div>
        <p
          className={`text-xs font-bold uppercase tracking-wider mb-1 ${s.tc}`}
        >
          {title}
        </p>
        <div className="text-slate-300 text-sm leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

function RefTable({ headers, rows }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-700/50 my-3">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-slate-800">
            {headers.map((h) => (
              <th
                key={h}
                className="text-left py-2.5 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider whitespace-nowrap"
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
              className={i % 2 === 0 ? "bg-slate-900/40" : "bg-slate-900/20"}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  className="py-2.5 px-4 text-slate-300 text-xs font-mono"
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

function StepList({ steps }) {
  return (
    <div className="space-y-3 my-3">
      {steps.map(({ num, title, desc }) => (
        <div
          key={num}
          className="flex gap-3 bg-slate-800/50 rounded-xl p-3 border border-slate-700/30"
        >
          <span className="w-7 h-7 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
            {num}
          </span>
          <div>
            <p className="text-white text-sm font-semibold">{title}</p>
            <p className="text-slate-400 text-xs mt-0.5">{desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

const LevelBadge = ({ level }) => {
  const s =
    {
      Beginner: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      Intermediate: "bg-amber-500/20   text-amber-300   border-amber-500/30",
      Advanced: "bg-orange-500/20  text-orange-300  border-orange-500/30",
      Pro: "bg-violet-500/20  text-violet-300  border-violet-500/30",
    }[level] || "";
  return (
    <span
      className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${s}`}
    >
      {level}
    </span>
  );
};

// ─── CHAPTERS DATA ────────────────────────────────────────────────────────────

const chapters = [
  // ── 01 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch1",
    num: "01",
    icon: "🌐",
    title: "Introduction to Backend Development",
    level: "Beginner",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🌐"
          title="What is Backend Development?"
          subtitle="The engine behind every web application"
        />

        <p className="text-slate-300 text-sm leading-relaxed">
          When you open Instagram and see your feed, or buy something on Amazon
          — all that data is fetched, processed, and sent back by a{" "}
          <strong className="text-white">backend</strong>. The backend is the
          part of an application that runs on a{" "}
          <strong className="text-white">server</strong>, away from the user's
          device.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              icon: "🖥️",
              title: "Frontend",
              desc: "What the user sees — HTML, CSS, JavaScript in the browser. React, Vue, Angular.",
            },
            {
              icon: "⚙️",
              title: "Backend",
              desc: "The server logic — handles data, authentication, business rules. Node.js, Python, Java.",
            },
            {
              icon: "🗄️",
              title: "Database",
              desc: "Where data is stored permanently — MongoDB, PostgreSQL, MySQL, Redis.",
            },
            {
              icon: "🔌",
              title: "API",
              desc: "The bridge between frontend and backend — sends data back and forth (usually JSON).",
            },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-slate-800/60 border border-slate-700/40 rounded-xl p-3"
            >
              <p className="text-lg mb-1">
                {icon}{" "}
                <span className="text-white font-bold text-sm">{title}</span>
              </p>
              <p className="text-slate-400 text-xs">{desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-base font-bold text-white mt-4">
          🔄 Client-Server Architecture
        </h3>
        <p className="text-slate-300 text-sm">
          The web works on a{" "}
          <strong className="text-white">request-response model</strong>. Here
          is the full flow:
        </p>
        <StepList
          steps={[
            {
              num: 1,
              title: "User action",
              desc: "User clicks 'Login' button in the browser (client).",
            },
            {
              num: 2,
              title: "HTTP Request",
              desc: "Browser sends POST /api/login with email + password to the server.",
            },
            {
              num: 3,
              title: "Server receives",
              desc: "Node.js / Express server receives the request.",
            },
            {
              num: 4,
              title: "Business logic",
              desc: "Server checks the email/password against the database.",
            },
            {
              num: 5,
              title: "Database query",
              desc: "MongoDB returns the user document (or error if not found).",
            },
            {
              num: 6,
              title: "HTTP Response",
              desc: "Server sends back JSON: { token: '...', user: {...} } with status 200.",
            },
            {
              num: 7,
              title: "Browser updates",
              desc: "Frontend reads the response and shows the user dashboard.",
            },
          ]}
        />

        <Callout type="tip" title="Why Learn Backend?">
          Without backend, apps can't store data, authenticate users, process
          payments, or serve personalized content. A full-stack or backend
          developer is one of the highest-paid roles in software.
        </Callout>
      </div>
    ),
  },

  // ── 02 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch2",
    num: "02",
    icon: "🟢",
    title: "Node.js Introduction",
    level: "Beginner",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🟢"
          title="What is Node.js?"
          subtitle="JavaScript — but on the server"
        />

        <p className="text-slate-300 text-sm leading-relaxed">
          <strong className="text-white">Node.js</strong> is a runtime
          environment that lets you run JavaScript <em>outside the browser</em>{" "}
          — on a server. Before Node.js (2009), JavaScript only ran in browsers.
          Ryan Dahl created Node.js to build fast, scalable network
          applications.
        </p>

        <h3 className="text-base font-bold text-white mt-3">
          ⚡ How Node.js Works — The Event Loop
        </h3>
        <p className="text-slate-300 text-sm">
          Node.js is <strong className="text-white">single-threaded</strong> but
          handles thousands of requests simultaneously using the{" "}
          <strong className="text-white">Event Loop</strong> and{" "}
          <strong className="text-white">non-blocking I/O</strong>.
        </p>

        <CodeBlock
          label="Blocking vs Non-blocking"
          code={`// ❌ BLOCKING (traditional approach — bad for servers)
const data = fs.readFileSync('file.txt'); // STOPS everything until done
console.log(data);
doNextThing(); // waits...

// ✅ NON-BLOCKING (Node.js way — handles thousands of requests!)
fs.readFile('file.txt', (err, data) => {
  console.log(data); // runs WHEN READY, doesn't block
});
doNextThing(); // runs IMMEDIATELY, doesn't wait`}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3">
          {[
            {
              icon: "🔧",
              title: "V8 Engine",
              desc: "Google's JS engine — compiles JS to machine code. Same engine as Chrome.",
            },
            {
              icon: "🔄",
              title: "Event Loop",
              desc: "The heart of Node.js — checks the callback queue and executes async callbacks.",
            },
            {
              icon: "📦",
              title: "libuv",
              desc: "C++ library that handles async I/O, file system, networking under the hood.",
            },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-slate-800/50 border border-slate-700/30 rounded-xl p-3 text-center"
            >
              <p className="text-2xl mb-1">{icon}</p>
              <p className="text-white font-bold text-sm mb-1">{title}</p>
              <p className="text-slate-400 text-xs">{desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-base font-bold text-white mt-3">
          🆚 Single-threaded vs Multi-threaded
        </h3>
        <RefTable
          headers={["", "Traditional Server (Apache)", "Node.js"]}
          rows={[
            [
              "Threads",
              "One thread per request",
              "Single thread for all requests",
            ],
            [
              "Waiting",
              "Thread blocks while waiting for DB/file",
              "Event loop continues — non-blocking",
            ],
            [
              "Concurrency",
              "Limited by thread count",
              "Handles thousands simultaneously",
            ],
            ["Memory", "High (each thread = memory)", "Low — one thread"],
            [
              "Best for",
              "CPU-heavy tasks",
              "I/O-heavy tasks (APIs, real-time)",
            ],
          ]}
        />

        <CodeBlock
          label="Your first Node.js program"
          code={`// hello.js
console.log('Hello from Node.js!');
console.log('Node version:', process.version);
console.log('Platform:', process.platform);

// Run it: node hello.js`}
        />

        <Callout type="info" title="Install Node.js">
          Download from <strong>nodejs.org</strong>. Always use the LTS (Long
          Term Support) version for production projects. Verify:{" "}
          <code>node --version</code> and <code>npm --version</code>.
        </Callout>
      </div>
    ),
  },

  // ── 03 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch3",
    num: "03",
    icon: "🧩",
    title: "Node.js Core Concepts",
    level: "Beginner",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🧩"
          title="Node.js Core Modules"
          subtitle="Built-in superpowers — no installation needed"
        />

        <h3 className="text-base font-bold text-white">📦 Module System</h3>
        <p className="text-slate-300 text-sm">
          Node.js uses a <strong className="text-white">module system</strong>{" "}
          to split code into reusable files.
        </p>

        <CodeBlock
          label="CommonJS (require) — Traditional Node.js"
          code={`// math.js — exporting
function add(a, b) { return a + b; }
function multiply(a, b) { return a * b; }

module.exports = { add, multiply };   // export both functions

// app.js — importing
const { add, multiply } = require('./math');
console.log(add(2, 3));        // 5
console.log(multiply(4, 5));   // 20

// Import built-in modules (no ./ needed)
const fs   = require('fs');
const path = require('path');
const http = require('http');`}
        />

        <CodeBlock
          label="ES Modules (import/export) — Modern syntax"
          code={`// math.mjs  OR  package.json: { "type": "module" }
export function add(a, b) { return a + b; }
export default function subtract(a, b) { return a - b; }

// app.mjs
import subtract, { add } from './math.mjs';`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📁 File System (fs) Module
        </h3>
        <CodeBlock
          label="fs — read, write, delete files"
          code={`const fs = require('fs');

// ── Read file (async — preferred) ──
fs.readFile('data.txt', 'utf8', (err, data) => {
  if (err) { console.error('Error:', err); return; }
  console.log(data);
});

// Read file (promise-based — modern) ──
const fsPromises = require('fs/promises');
async function readMyFile() {
  const data = await fsPromises.readFile('data.txt', 'utf8');
  console.log(data);
}

// ── Write file ──
fs.writeFile('output.txt', 'Hello World!', 'utf8', (err) => {
  if (err) throw err;
  console.log('File written!');
});

// ── Append to file ──
fs.appendFile('log.txt', 'New log entry\n', (err) => { /* ... */ });

// ── Delete file ──
fs.unlink('oldfile.txt', (err) => { /* ... */ });

// ── Check if file exists ──
fs.access('file.txt', fs.constants.F_OK, (err) => {
  console.log(err ? 'Does not exist' : 'File exists');
});

// ── Read directory ──
fs.readdir('./uploads', (err, files) => {
  console.log(files); // ['file1.jpg', 'file2.png', ...]
});`}
        />

        <h3 className="text-base font-bold text-white mt-4">🔗 Path Module</h3>
        <CodeBlock
          label="path — cross-platform file paths"
          code={`const path = require('path');

// Join paths (works on Windows + Mac/Linux)
const fullPath = path.join(__dirname, 'uploads', 'avatar.jpg');
// __dirname = current directory

// Get filename from path
path.basename('/users/john/photo.jpg');   // 'photo.jpg'
path.basename('/users/john/photo.jpg', '.jpg');  // 'photo'

// Get directory
path.dirname('/users/john/photo.jpg');    // '/users/john'

// Get extension
path.extname('photo.jpg');                // '.jpg'

// Resolve to absolute path
path.resolve('uploads', 'file.txt');      // '/project/uploads/file.txt'

// Check if absolute
path.isAbsolute('/home/user');  // true
path.isAbsolute('./uploads');   // false`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🌐 HTTP Module — Server from scratch
        </h3>
        <CodeBlock
          label="http — raw server (before Express)"
          code={`const http = require('http');

const server = http.createServer((req, res) => {
  // req = incoming request
  // res = what we send back

  console.log('Method:', req.method);   // GET, POST, etc.
  console.log('URL:', req.url);         // /about, /api/users

  // Route based on URL
  if (req.url === '/' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Welcome Home!</h1>');

  } else if (req.url === '/api/users' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ users: ['Alice', 'Bob'] }));

  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not Found' }));
  }
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});`}
        />

        <Callout type="tip" title="Why Learn http Module?">
          Express.js is built on top of the <code>http</code> module.
          Understanding the raw module helps you truly understand what Express
          does under the hood.
        </Callout>
      </div>
    ),
  },

  // ── 04 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch4",
    num: "04",
    icon: "📦",
    title: "NPM — Node Package Manager",
    level: "Beginner",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="📦"
          title="NPM — Node Package Manager"
          subtitle="The world's largest software registry"
        />

        <p className="text-slate-300 text-sm">
          NPM is a tool that comes with Node.js. It lets you install, manage,
          and share packages (libraries of code) that other developers have
          written.
        </p>

        <CodeBlock
          label="Essential NPM commands"
          code={`# Initialize a new Node.js project
npm init          # interactive setup
npm init -y       # skip questions, use defaults → creates package.json

# Install packages
npm install express              # install + save to dependencies
npm install nodemon --save-dev   # save to devDependencies
npm install                      # install all from package.json

# Shortcuts
npm i express           # i = install
npm i -D nodemon        # -D = devDependency

# Uninstall
npm uninstall express

# Run scripts defined in package.json
npm run start
npm run dev

# Update packages
npm update

# Check for outdated packages
npm outdated

# View package info
npm info express`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📋 package.json Explained
        </h3>
        <CodeBlock
          label="package.json — full explained"
          code={`{
  "name": "my-api",           // Project name
  "version": "1.0.0",         // Semantic versioning (major.minor.patch)
  "description": "REST API",
  "main": "index.js",         // Entry point of the app

  "scripts": {
    "start":  "node index.js",           // npm start
    "dev":    "nodemon index.js",        // npm run dev (auto-restart)
    "test":   "jest"                     // npm test
  },

  "dependencies": {
    // Packages needed in PRODUCTION
    "express":   "^4.18.2",   // ^ = accept minor updates
    "mongoose":  "~7.5.0",    // ~ = accept only patch updates
    "jsonwebtoken": "9.0.0",  // exact version
    "bcryptjs":  "*"          // * = any version (avoid in production!)
  },

  "devDependencies": {
    // Packages only needed during DEVELOPMENT
    "nodemon": "^3.0.0",
    "jest":    "^29.0.0"
  },

  "engines": {
    "node": ">=18.0.0"        // Minimum Node.js version required
  }
}`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🔒 package-lock.json
        </h3>
        <p className="text-slate-300 text-sm">
          Auto-generated file that locks the <em>exact</em> version of every
          installed package and its dependencies.{" "}
          <strong className="text-white">Always commit this file</strong> —
          ensures every team member and server installs the exact same versions.
        </p>

        <CodeBlock
          label="nodemon — auto-restart on file changes"
          code={`# Install nodemon globally (optional)
npm install -g nodemon

# Or use via npx (no install needed)
npx nodemon index.js

# Or add to package.json scripts
# "dev": "nodemon index.js"
# Then run: npm run dev`}
        />

        <RefTable
          headers={["Command", "What it does"]}
          rows={[
            ["npm init -y", "Create package.json with defaults"],
            ["npm i express", "Install express (production dependency)"],
            ["npm i -D nodemon", "Install nodemon (dev dependency only)"],
            ["npm i", "Install all packages from package.json"],
            ["npm run dev", "Run the 'dev' script from package.json"],
            ["npm uninstall pkg", "Remove a package"],
            ["npx create-react-app", "Run a package without installing it"],
          ]}
        />
      </div>
    ),
  },

  // ── 05 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch5",
    num: "05",
    icon: "🚂",
    title: "Express.js — Complete Guide",
    level: "Intermediate",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🚂"
          title="Express.js"
          subtitle="The most popular Node.js web framework"
        />

        <p className="text-slate-300 text-sm leading-relaxed">
          <strong className="text-white">Express.js</strong> is a minimal and
          flexible Node.js web framework. Instead of writing raw HTTP server
          code (which is verbose and painful), Express gives you a clean API for
          routing, middleware, and request/response handling.
        </p>

        <CodeBlock
          label="Setup — install and first server"
          code={`# Create project
mkdir my-api && cd my-api
npm init -y
npm install express

# Create index.js
touch index.js`}
        />

        <CodeBlock
          label="index.js — Complete Express server"
          code={`const express = require('express');
const app = express();

// ── Middleware ──
app.use(express.json());         // parse JSON request bodies
app.use(express.urlencoded({ extended: true }));  // parse form data

// ── Routes ──
app.get('/', (req, res) => {
  res.send('Welcome to my API!');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', time: new Date() });
});

// ── Start server ──
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(\`🚀 Server running on http://localhost:\${PORT}\`);
});`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🗺️ Routing — All HTTP Methods
        </h3>
        <CodeBlock
          label="Routes — GET, POST, PUT, PATCH, DELETE"
          code={`// ── GET — fetch data ──
app.get('/users', (req, res) => {
  res.json({ users: [] });
});

// ── GET with URL parameter ──
app.get('/users/:id', (req, res) => {
  const { id } = req.params;   // e.g., /users/123 → id = '123'
  res.json({ userId: id });
});

// ── GET with query string ──
app.get('/search', (req, res) => {
  const { q, page = 1, limit = 10 } = req.query;
  // /search?q=node&page=2&limit=5
  res.json({ query: q, page, limit });
});

// ── POST — create data ──
app.post('/users', (req, res) => {
  const { name, email } = req.body;  // from JSON body
  // Save to database...
  res.status(201).json({ message: 'User created', name, email });
});

// ── PUT — full update ──
app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const userData = req.body;
  // Replace entire user document...
  res.json({ message: 'User updated', id });
});

// ── PATCH — partial update ──
app.patch('/users/:id', (req, res) => {
  const { id } = req.params;
  const updates = req.body;  // only the fields to update
  res.json({ message: 'User patched', id, updates });
});

// ── DELETE ──
app.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  // Delete from DB...
  res.json({ message: \`User \${id} deleted\` });
});`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📨 Request (req) Object
        </h3>
        <CodeBlock
          label="req — everything about the incoming request"
          code={`app.post('/example/:id', (req, res) => {
  req.params       // URL params         { id: '123' }
  req.query        // Query string       { page: '2', sort: 'name' }
  req.body         // Request body       { name: 'Alice', email: '...' }
  req.headers      // HTTP headers       { authorization: 'Bearer ...' }
  req.method       // HTTP method        'POST'
  req.url          // Full URL           '/example/123?page=2'
  req.path         // Just the path      '/example/123'
  req.ip           // Client IP address  '192.168.1.1'
  req.cookies      // Cookies (with cookie-parser)
  req.get('Authorization')  // Get specific header
});`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📤 Response (res) Object
        </h3>
        <CodeBlock
          label="res — sending back the response"
          code={`app.get('/example', (req, res) => {
  // Send JSON
  res.json({ message: 'Hello' });

  // Send with status code
  res.status(201).json({ created: true });
  res.status(404).json({ error: 'Not found' });

  // Send plain text
  res.send('Hello World');

  // Send HTML
  res.send('<h1>Hello</h1>');

  // Set headers
  res.set('X-Custom-Header', 'MyValue');
  res.set({ 'Content-Type': 'application/json' });

  // Redirect
  res.redirect('/new-url');
  res.redirect(301, '/permanent-url');

  // Send file
  res.sendFile(path.join(__dirname, 'public', 'index.html'));

  // Download file
  res.download('./report.pdf');

  // End without body
  res.end();
});`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🗂️ Router — Organize Routes
        </h3>
        <CodeBlock
          label="Express Router — split routes into files"
          code={`// routes/userRoutes.js
const express = require('express');
const router  = express.Router();

router.get('/',    getAllUsers);
router.get('/:id', getUserById);
router.post('/',   createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;

// ─────────────────────────────────
// index.js — mount the router
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);
// Now: GET /api/users, POST /api/users, GET /api/users/:id, etc.`}
        />
      </div>
    ),
  },

  // ── 06 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch6",
    num: "06",
    icon: "🔗",
    title: "Middleware — Deep Dive",
    level: "Intermediate",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🔗"
          title="Middleware"
          subtitle="Functions that run between request and response — the backbone of Express"
        />

        <p className="text-slate-300 text-sm leading-relaxed">
          <strong className="text-white">Middleware</strong> is any function
          that has access to <code className="text-green-400">req</code>,{" "}
          <code className="text-green-400">res</code>, and{" "}
          <code className="text-green-400">next</code>. It runs <em>between</em>{" "}
          the request arriving and the response being sent. Think of it as a
          pipeline — each middleware can modify req/res or pass control to the
          next one.
        </p>

        <CodeBlock
          label="Middleware anatomy"
          code={`// Middleware signature
function myMiddleware(req, res, next) {
  // 1. Do something (log, check auth, parse body...)
  console.log('Middleware ran!');

  // 2a. Pass to next middleware / route handler
  next();

  // 2b. OR send a response (end the chain)
  // res.status(401).json({ error: 'Unauthorized' });

  // ❌ Never call next() AND res.json() — pick one!
}

// Apply globally (runs on EVERY request)
app.use(myMiddleware);

// Apply to specific route
app.get('/dashboard', myMiddleware, (req, res) => {
  res.json({ data: 'Dashboard' });
});`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📝 Custom Middleware Examples
        </h3>
        <CodeBlock
          label="Logger middleware"
          code={`// Logger — logs every request
function logger(req, res, next) {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  // After response is finished
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(
      \`[\${timestamp}] \${req.method} \${req.url} \${res.statusCode} \${duration}ms\`
    );
    // [2024-01-15T10:30:00Z] GET /api/users 200 45ms
  });

  next();
}

app.use(logger);`}
        />

        <CodeBlock
          label="Authentication middleware"
          code={`const jwt = require('jsonwebtoken');

function authenticate(req, res, next) {
  // Get token from header
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1]; // 'Bearer TOKEN123' → 'TOKEN123'

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Attach user info to request
    next();             // Proceed to the route handler
  } catch (err) {
    res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// Protect specific routes
app.get('/profile', authenticate, (req, res) => {
  res.json({ user: req.user });
});

// Protect all routes in a router
router.use(authenticate);`}
        />

        <CodeBlock
          label="Request validator middleware"
          code={`// Validate that required fields exist in body
function validateUser(req, res, next) {
  const { name, email, password } = req.body;

  const errors = [];
  if (!name)     errors.push('Name is required');
  if (!email)    errors.push('Email is required');
  if (!password) errors.push('Password is required');
  if (password && password.length < 8) errors.push('Password min 8 chars');

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next(); // All good, proceed
}

app.post('/register', validateUser, registerController);`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📦 Built-in & Third-party Middleware
        </h3>
        <CodeBlock
          label="Popular middleware packages"
          code={`npm install cors helmet morgan express-rate-limit cookie-parser

// ── Built-in ──
app.use(express.json());                    // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse form data
app.use(express.static('public'));          // Serve static files

// ── CORS — allow cross-origin requests ──
const cors = require('cors');
app.use(cors());                            // Allow all origins (dev)
app.use(cors({ origin: 'https://myapp.com' })); // Restrict to one domain

// ── Helmet — security headers ──
const helmet = require('helmet');
app.use(helmet());

// ── Morgan — HTTP request logger ──
const morgan = require('morgan');
app.use(morgan('dev'));     // concise output
app.use(morgan('combined')); // Apache-style detailed logs

// ── Rate Limiting ──
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100,                    // max 100 requests per window
  message: 'Too many requests',
});
app.use('/api/', limiter);

// ── Cookie Parser ──
const cookieParser = require('cookie-parser');
app.use(cookieParser());`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🚨 Error Handling Middleware
        </h3>
        <CodeBlock
          label="Global error handler (4 parameters — MUST have all 4)"
          code={`// ✅ Error handling middleware — Express detects it by 4 params
function errorHandler(err, req, res, next) {
  console.error('Error:', err.stack);

  // Custom error class
  const statusCode = err.statusCode || 500;
  const message    = err.message    || 'Internal Server Error';

  res.status(statusCode).json({
    success: false,
    error: message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}

// ── Custom Error Class ──
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

// ── Usage in route ──
app.get('/user/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) throw new AppError('User not found', 404);
    res.json(user);
  } catch (err) {
    next(err); // Pass error to error handler
  }
});

// ── Register LAST (after all routes) ──
app.use(errorHandler);

// ── 404 Handler ──
app.use('*', (req, res) => {
  res.status(404).json({ error: \`Route \${req.originalUrl} not found\` });
});`}
        />

        <Callout type="warn" title="Middleware Order Matters!">
          Express runs middleware in the order you define it. Always register
          error handlers LAST. The 404 handler should be the last route, just
          before the error handler.
        </Callout>
      </div>
    ),
  },

  // ── 07 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch7",
    num: "07",
    icon: "🔌",
    title: "REST API Development",
    level: "Intermediate",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🔌"
          title="REST API Development"
          subtitle="Building APIs that follow industry standards"
        />

        <p className="text-slate-300 text-sm leading-relaxed">
          <strong className="text-white">REST</strong> (Representational State
          Transfer) is an architectural style for designing APIs. A RESTful API
          uses HTTP methods to perform CRUD operations on resources.
        </p>

        <h3 className="text-base font-bold text-white">📐 REST Principles</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              title: "Stateless",
              desc: "Each request contains all info needed. Server stores no session state.",
            },
            {
              title: "Resource-based",
              desc: "Think in nouns (users, posts, orders), not verbs (getUser, createPost).",
            },
            {
              title: "HTTP Methods",
              desc: "GET=read, POST=create, PUT/PATCH=update, DELETE=delete.",
            },
            {
              title: "JSON responses",
              desc: "Standard format for data exchange — lightweight and readable.",
            },
          ].map(({ title, desc }) => (
            <div
              key={title}
              className="bg-slate-800/50 border border-slate-700/30 rounded-xl p-3"
            >
              <p className="text-green-400 font-bold text-sm">{title}</p>
              <p className="text-slate-400 text-xs mt-1">{desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-base font-bold text-white mt-4">
          🛣️ REST URL Design
        </h3>
        <RefTable
          headers={["Method", "URL", "Action", "Status"]}
          rows={[
            ["GET", "/api/users", "Get all users", "200"],
            ["GET", "/api/users/:id", "Get one user", "200 / 404"],
            ["POST", "/api/users", "Create user", "201"],
            ["PUT", "/api/users/:id", "Replace user", "200"],
            ["PATCH", "/api/users/:id", "Partial update", "200"],
            ["DELETE", "/api/users/:id", "Delete user", "200 / 204"],
            ["GET", "/api/users/:id/posts", "Get user's posts", "200"],
          ]}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📊 HTTP Status Codes
        </h3>
        <RefTable
          headers={["Code", "Meaning", "When to use"]}
          rows={[
            ["200", "OK", "Successful GET, PUT, PATCH, DELETE"],
            ["201", "Created", "Successful POST (resource created)"],
            ["204", "No Content", "DELETE success, no body returned"],
            ["400", "Bad Request", "Invalid input, missing fields"],
            ["401", "Unauthorized", "No token or invalid token"],
            ["403", "Forbidden", "Valid token but no permission"],
            ["404", "Not Found", "Resource doesn't exist"],
            ["409", "Conflict", "Duplicate email, username taken"],
            ["422", "Unprocessable", "Validation failed"],
            ["429", "Too Many Requests", "Rate limit exceeded"],
            ["500", "Internal Server Error", "Unhandled server-side error"],
          ]}
        />

        <h3 className="text-base font-bold text-white mt-4">
          ✅ Standard API Response Format
        </h3>
        <CodeBlock
          label="Consistent response structure"
          code={`// ── Success response ──
{
  "success": true,
  "message": "Users fetched successfully",
  "data": {
    "users": [...],
    "pagination": {
      "total": 150,
      "page": 1,
      "limit": 10,
      "totalPages": 15
    }
  }
}

// ── Error response ──
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Invalid email format" },
    { "field": "password", "message": "Minimum 8 characters" }
  ]
}

// ── Helper functions for consistent responses ──
const sendSuccess = (res, data, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({ success: true, message, data });
};

const sendError = (res, message, statusCode = 500, errors = []) => {
  res.status(statusCode).json({ success: false, message, errors });
};`}
        />

        <CodeBlock
          label="Complete CRUD controller"
          code={`// controllers/userController.js
const User = require('../models/User');

// GET /api/users
exports.getAllUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, sort = '-createdAt' } = req.query;
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find().sort(sort).skip(skip).limit(+limit),
      User.countDocuments()
    ]);

    res.json({
      success: true,
      data: { users, pagination: { total, page: +page, limit: +limit } }
    });
  } catch (err) { next(err); }
};

// GET /api/users/:id
exports.getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ success: true, data: { user } });
  } catch (err) { next(err); }
};

// POST /api/users
exports.createUser = async (req, res, next) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json({ success: true, data: { user } });
  } catch (err) { next(err); }
};

// PUT /api/users/:id
exports.updateUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ success: true, data: { user } });
  } catch (err) { next(err); }
};

// DELETE /api/users/:id
exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ success: true, message: 'User deleted' });
  } catch (err) { next(err); }
};`}
        />
      </div>
    ),
  },

  // ── 08 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch8",
    num: "08",
    icon: "🍃",
    title: "MongoDB Introduction",
    level: "Beginner",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🍃"
          title="MongoDB"
          subtitle="The most popular NoSQL database for Node.js"
        />

        <p className="text-slate-300 text-sm leading-relaxed">
          <strong className="text-white">MongoDB</strong> is a NoSQL document
          database. Instead of tables and rows (SQL), MongoDB stores data as{" "}
          <strong className="text-white">documents</strong> (JSON-like objects
          called BSON) in <strong className="text-white">collections</strong>.
        </p>

        <h3 className="text-base font-bold text-white">🆚 SQL vs NoSQL</h3>
        <RefTable
          headers={["Concept", "SQL (MySQL/Postgres)", "MongoDB (NoSQL)"]}
          rows={[
            ["Storage", "Tables with rows", "Collections with documents"],
            ["Schema", "Fixed, predefined schema", "Flexible, schema-less"],
            ["Relations", "JOINs between tables", "Embedded docs or $lookup"],
            ["Language", "SQL", "MongoDB Query Language (MQL)"],
            [
              "Scaling",
              "Vertical (bigger server)",
              "Horizontal (more servers)",
            ],
            [
              "Best for",
              "Complex relations, transactions",
              "Flexible data, rapid dev, JSON",
            ],
          ]}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📄 Document Structure
        </h3>
        <CodeBlock
          label="MongoDB document (like a JSON object)"
          code={`// SQL: users table with columns
// id | name   | email          | age | created_at
// 1  | Alice  | alice@...      | 28  | 2024-01-01

// MongoDB: users collection with documents
{
  "_id": ObjectId("64a1b2c3d4e5f6789012"),  // Auto-generated unique ID
  "name": "Alice Johnson",
  "email": "alice@example.com",
  "age": 28,
  "role": "admin",
  "address": {                 // Nested document (no JOIN needed!)
    "city": "Mumbai",
    "country": "India",
    "pin": "400001"
  },
  "skills": ["Node.js", "MongoDB", "React"],  // Array of values
  "orders": [                  // Array of embedded documents
    { "product": "Laptop", "price": 50000, "date": "2024-01-15" },
    { "product": "Mouse",  "price": 1500,  "date": "2024-02-01" }
  ],
  "isActive": true,
  "createdAt": ISODate("2024-01-01T10:00:00Z")
}`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🔌 Connect MongoDB
        </h3>
        <CodeBlock
          label="Setup — MongoDB Atlas (cloud)"
          code={`# 1. Go to mongodb.com/cloud/atlas → create free cluster
# 2. Create a database user with password
# 3. Whitelist your IP (or 0.0.0.0/0 for dev)
# 4. Get connection string:
# mongodb+srv://username:password@cluster0.abc.mongodb.net/mydb

npm install mongoose

# .env file
MONGO_URI=mongodb+srv://user:pass@cluster.mongodb.net/myapp`}
        />

        <CodeBlock
          label="Connect in your app"
          code={`// db.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(\`✅ MongoDB Connected: \${conn.connection.host}\`);
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1); // Exit app if DB fails
  }
};

module.exports = connectDB;

// index.js
require('dotenv').config();
const connectDB = require('./db');
connectDB();`}
        />

        <Callout type="info" title="ObjectId">
          MongoDB automatically creates a unique <code>_id</code> field for each
          document using <strong>ObjectId</strong> — a 12-byte value that
          encodes a timestamp, making it unique across all servers without
          coordination.
        </Callout>
      </div>
    ),
  },

  // ── 09 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch9",
    num: "09",
    icon: "🗄️",
    title: "MongoDB Operations (CRUD)",
    level: "Intermediate",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🗄️"
          title="MongoDB CRUD Operations"
          subtitle="Insert, Read, Update, Delete — everything you need"
        />

        <CodeBlock
          label="INSERT — Create documents"
          code={`const db = client.db('myapp');
const users = db.collection('users');

// Insert ONE document
await users.insertOne({
  name: 'Alice',
  email: 'alice@example.com',
  age: 28,
  createdAt: new Date()
});

// Insert MANY documents
await users.insertMany([
  { name: 'Bob', email: 'bob@example.com', age: 32 },
  { name: 'Charlie', email: 'charlie@example.com', age: 25 },
]);`}
        />

        <CodeBlock
          label="FIND — Read documents"
          code={`// Find ALL documents
const allUsers = await users.find({}).toArray();

// Find with filter
const adults = await users.find({ age: { $gte: 18 } }).toArray();

// Find ONE document
const alice = await users.findOne({ email: 'alice@example.com' });

// ── Comparison operators ──
{ age: { $gt: 18 } }     // greater than
{ age: { $lt: 65 } }     // less than
{ age: { $gte: 18 } }    // greater than or equal
{ age: { $lte: 65 } }    // less than or equal
{ age: { $ne: 0 } }      // not equal
{ age: { $in: [18, 21, 25] } }   // in array
{ age: { $nin: [0, -1] } }       // not in array

// ── Logical operators ──
{ $and: [{ age: { $gte: 18 } }, { isActive: true }] }
{ $or: [{ role: 'admin' }, { role: 'moderator' }] }
{ $not: { age: { $lt: 18 } } }

// ── Projection (select fields) ──
await users.find({}, { projection: { name: 1, email: 1, _id: 0 } }).toArray();
// Returns only name and email, excludes _id

// ── Sort, Limit, Skip (pagination) ──
await users.find({})
  .sort({ createdAt: -1 })   // -1 = descending, 1 = ascending
  .skip(20)                   // skip first 20
  .limit(10)                  // take next 10
  .toArray();`}
        />

        <CodeBlock
          label="UPDATE — Modify documents"
          code={`// Update ONE document
await users.updateOne(
  { email: 'alice@example.com' },    // filter
  { $set: { age: 29, city: 'Delhi' } }  // update
);

// Update MANY documents
await users.updateMany(
  { role: 'user' },
  { $set: { isVerified: false } }
);

// ── Update operators ──
{ $set: { name: 'Alice' } }          // set field value
{ $unset: { tempField: '' } }        // remove a field
{ $inc: { age: 1 } }                 // increment by 1
{ $push: { skills: 'React' } }       // add to array
{ $pull: { skills: 'jQuery' } }      // remove from array
{ $addToSet: { tags: 'js' } }        // add to array (no duplicates)

// Find and update (returns the document)
const updated = await users.findOneAndUpdate(
  { _id: ObjectId('...') },
  { $set: { name: 'Alice Updated' } },
  { returnDocument: 'after' }  // return updated doc
);`}
        />

        <CodeBlock
          label="DELETE — Remove documents"
          code={`// Delete ONE
await users.deleteOne({ email: 'spam@example.com' });

// Delete MANY
await users.deleteMany({ isActive: false });

// Find and delete (returns the deleted doc)
const deleted = await users.findOneAndDelete({ _id: ObjectId('...') });`}
        />

        <CodeBlock
          label="AGGREGATION — Advanced data processing"
          code={`// Aggregation pipeline — process data through stages
await users.aggregate([
  // Stage 1: Filter
  { $match: { isActive: true } },

  // Stage 2: Group (like SQL GROUP BY)
  { $group: {
    _id: '$role',
    count: { $sum: 1 },
    avgAge: { $avg: '$age' }
  }},

  // Stage 3: Sort results
  { $sort: { count: -1 } },

  // Stage 4: Reshape output
  { $project: {
    role: '$_id',
    count: 1,
    avgAge: { $round: ['$avgAge', 1] },
    _id: 0
  }}
]).toArray();
// Result: [{ role: 'user', count: 450, avgAge: 26.3 }, ...]`}
        />
      </div>
    ),
  },

  // ── 10 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch10",
    num: "10",
    icon: "🦴",
    title: "Mongoose — ODM Deep Dive",
    level: "Intermediate",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🦴"
          title="Mongoose"
          subtitle="The elegant way to work with MongoDB in Node.js"
        />

        <p className="text-slate-300 text-sm">
          Mongoose is an <strong className="text-white">ODM</strong> (Object
          Document Mapper). It adds schemas, validation, middleware, and
          convenience methods on top of MongoDB's driver.
        </p>

        <h3 className="text-base font-bold text-white">
          📋 Schema — Define your data structure
        </h3>
        <CodeBlock
          label="Defining a Mongoose Schema"
          code={`const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
  // Basic types
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
    minlength: [2, 'Name must be at least 2 characters'],
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email format']
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
    select: false  // never include in query results by default
  },
  age: {
    type: Number,
    min: [0, 'Age cannot be negative'],
    max: [120, 'Age too high']
  },
  role: {
    type: String,
    enum: ['user', 'admin', 'moderator'],  // only these values allowed
    default: 'user'
  },
  isActive: { type: Boolean, default: true },
  avatar:   { type: String, default: '' },

  // Nested object
  address: {
    city:    String,
    country: String,
    pin:     String
  },

  // Array of strings
  skills: [String],

  // Array of embedded documents
  socialLinks: [{
    platform: String,
    url:      String
  }],

  // Reference to another collection (like a foreign key)
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true,  // auto-adds createdAt and updatedAt
  versionKey: false  // removes __v field
});`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🏗️ Model — Your database interface
        </h3>
        <CodeBlock
          label="Creating and using a Model"
          code={`// Create model from schema
const User = mongoose.model('User', userSchema);
// MongoDB creates 'users' collection automatically (lowercase + plural)

module.exports = User;

// ── Using the Model ──
const User = require('./models/User');

// Create
const user = await User.create({ name: 'Alice', email: 'a@b.com', password: '...' });

// Find
const users = await User.find({ isActive: true });
const user  = await User.findById(id);
const user  = await User.findOne({ email: 'a@b.com' });

// Update
await User.findByIdAndUpdate(id, { name: 'New Name' }, { new: true });

// Delete
await User.findByIdAndDelete(id);

// Count
const count = await User.countDocuments({ role: 'admin' });

// Sorting, pagination
const users = await User
  .find({ isActive: true })
  .select('name email role')    // like SQL SELECT
  .sort('-createdAt')           // newest first
  .skip(0)
  .limit(10)
  .lean();                      // returns plain JS objects (faster)`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🔗 Relationships — populate()
        </h3>
        <CodeBlock
          label="References and populate"
          code={`// Post schema references User
const postSchema = new Schema({
  title:   { type: String, required: true },
  content: { type: String, required: true },
  author:  { type: Schema.Types.ObjectId, ref: 'User', required: true },
  tags:    [String],
  likes:   [{ type: Schema.Types.ObjectId, ref: 'User' }]
}, { timestamps: true });

const Post = mongoose.model('Post', postSchema);

// ── Without populate ──
const post = await Post.findById(id);
// { title: 'Hello', author: ObjectId('64a1...') }  ← just the ID

// ── With populate — fetches the referenced User ──
const post = await Post.findById(id).populate('author', 'name email avatar');
// { title: 'Hello', author: { name: 'Alice', email: '...', avatar: '...' } }

// Populate multiple fields
const post = await Post.findById(id)
  .populate('author', 'name email')
  .populate('likes', 'name');`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          ⚙️ Mongoose Middleware (Hooks)
        </h3>
        <CodeBlock
          label="Pre/Post hooks"
          code={`const bcrypt = require('bcryptjs');

// Hash password BEFORE saving
userSchema.pre('save', async function(next) {
  // 'this' refers to the document being saved
  if (!this.isModified('password')) return next(); // only hash if changed

  const salt = await bcrypt.genSalt(12);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// After finding, do something
userSchema.post('find', function(docs) {
  console.log(\`Found \${docs.length} users\`);
});

// ── Instance methods (available on each document) ──
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Usage:
const user = await User.findOne({ email }).select('+password');
const isMatch = await user.comparePassword('inputPassword');

// ── Static methods (available on the Model) ──
userSchema.statics.findByEmail = function(email) {
  return this.findOne({ email: email.toLowerCase() });
};

// Usage:
const user = await User.findByEmail('alice@example.com');

// ── Virtual fields (not stored in DB) ──
userSchema.virtual('fullName').get(function() {
  return \`\${this.firstName} \${this.lastName}\`;
});`}
        />
      </div>
    ),
  },

  // ── 11 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch11",
    num: "11",
    icon: "🔐",
    title: "Authentication & Authorization",
    level: "Advanced",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🔐"
          title="Authentication & Authorization"
          subtitle="JWT, bcrypt, login/signup — production-ready auth flow"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="bg-slate-800/50 border border-slate-700/30 rounded-xl p-3">
            <p className="text-white font-bold text-sm">🔑 Authentication</p>
            <p className="text-slate-400 text-xs mt-1">
              Verifying WHO you are. "Are you really Alice?" → Check email +
              password.
            </p>
          </div>
          <div className="bg-slate-800/50 border border-slate-700/30 rounded-xl p-3">
            <p className="text-white font-bold text-sm">🛡️ Authorization</p>
            <p className="text-slate-400 text-xs mt-1">
              Verifying WHAT you can do. "OK you're Alice, but can you delete
              this post?"
            </p>
          </div>
        </div>

        <h3 className="text-base font-bold text-white mt-4">
          🔒 Password Hashing with bcrypt
        </h3>
        <CodeBlock
          label="bcrypt — never store plain passwords!"
          code={`npm install bcryptjs

const bcrypt = require('bcryptjs');

// ── Hash password (on registration) ──
const hashPassword = async (plainPassword) => {
  const saltRounds = 12;  // higher = slower but more secure (10-14 recommended)
  const hashed = await bcrypt.hash(plainPassword, saltRounds);
  return hashed;
  // '$2b$12$xyz...' — 60-character hash
};

// ── Compare password (on login) ──
const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
// Returns true or false`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🎫 JWT — JSON Web Token
        </h3>
        <p className="text-slate-300 text-sm">
          A JWT is a self-contained token with 3 parts:{" "}
          <strong className="text-white">Header.Payload.Signature</strong>. The
          server signs it, the client stores it and sends it with every request.
        </p>

        <CodeBlock
          label="JWT flow"
          code={`npm install jsonwebtoken

const jwt = require('jsonwebtoken');

// ── Create (sign) a token ──
const token = jwt.sign(
  { userId: user._id, role: user.role },  // payload (don't put password!)
  process.env.JWT_SECRET,                  // secret key
  { expiresIn: '7d' }                      // expiry: 7 days
);

// ── Verify token ──
try {
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  console.log(decoded);
  // { userId: '64a1...', role: 'user', iat: 1234567, exp: 1235678 }
} catch (err) {
  // JsonWebTokenError: invalid token
  // TokenExpiredError: jwt expired
}`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📝 Complete Auth System
        </h3>
        <CodeBlock
          label="auth controller — register + login"
          code={`// controllers/authController.js
const User    = require('../models/User');
const bcrypt  = require('bcryptjs');
const jwt     = require('jsonwebtoken');

const signToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' });

// ── REGISTER ──
exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // 1. Check if user already exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' });
    }

    // 2. Hash password (or let Mongoose pre-save hook handle it)
    const hashed = await bcrypt.hash(password, 12);

    // 3. Create user
    const user = await User.create({ name, email, password: hashed });

    // 4. Generate JWT
    const token = signToken(user._id);

    // 5. Send response (exclude password)
    res.status(201).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
  } catch (err) { next(err); }
};

// ── LOGIN ──
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1. Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    // 2. Find user (include password field — it's select:false by default)
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 3. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // 4. Sign token
    const token = signToken(user._id);

    // 5. (Optional) Set HTTP-only cookie
    res.cookie('token', token, {
      httpOnly: true,           // JS can't access (XSS protection)
      secure: process.env.NODE_ENV === 'production',  // HTTPS only
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000  // 7 days in ms
    });

    res.json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });
  } catch (err) { next(err); }
};`}
        />

        <CodeBlock
          label="Role-based authorization middleware"
          code={`// ── Role-based access control (RBAC) ──
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: \`Role '\${req.user.role}' is not authorized for this action\`
      });
    }
    next();
  };
};

// Usage on routes
router.delete('/users/:id', authenticate, authorize('admin'), deleteUser);
router.put('/posts/:id',   authenticate, authorize('admin', 'moderator'), updatePost);`}
        />
      </div>
    ),
  },

  // ── 12 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch12",
    num: "12",
    icon: "📤",
    title: "File Upload with Multer",
    level: "Intermediate",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="📤"
          title="File Upload — Multer"
          subtitle="Handle image and file uploads in your API"
        />

        <CodeBlock
          label="Setup Multer"
          code={`npm install multer

// middleware/upload.js
const multer = require('multer');
const path   = require('path');

// ── Storage config ──
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');  // save to uploads folder
  },
  filename: (req, file, cb) => {
    // unique filename: fieldname-timestamp.ext
    const unique = \`\${file.fieldname}-\${Date.now()}\${path.extname(file.originalname)}\`;
    cb(null, unique);
  }
});

// ── File filter ──
const fileFilter = (req, file, cb) => {
  const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);   // accept file
  } else {
    cb(new Error('Only JPEG, PNG, WebP images allowed'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }  // 5MB max
});

module.exports = upload;`}
        />

        <CodeBlock
          label="Upload routes"
          code={`const upload = require('../middleware/upload');

// Single file upload
router.post('/upload/avatar', authenticate, upload.single('avatar'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  const filePath = \`/uploads/\${req.file.filename}\`;

  // Save file path to user profile
  await User.findByIdAndUpdate(req.user.userId, { avatar: filePath });

  res.json({ success: true, file: req.file, path: filePath });
});

// Multiple files upload (max 5)
router.post('/upload/images', upload.array('images', 5), (req, res) => {
  const paths = req.files.map(f => \`/uploads/\${f.filename}\`);
  res.json({ success: true, images: paths });
});

// ── Serve uploaded files ──
app.use('/uploads', express.static('uploads'));`}
        />

        <Callout type="warn" title="Production File Storage">
          In production, never store files on the server's local disk (it gets
          wiped on redeploy). Use cloud storage like <strong>AWS S3</strong>,{" "}
          <strong>Cloudinary</strong>, or <strong>Firebase Storage</strong>{" "}
          instead.
        </Callout>
      </div>
    ),
  },

  // ── 13 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch13",
    num: "13",
    icon: "🍪",
    title: "Cookies & Sessions",
    level: "Intermediate",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🍪"
          title="Cookies & Sessions"
          subtitle="How authentication persists across requests"
        />

        <h3 className="text-base font-bold text-white">🔄 JWT vs Sessions</h3>
        <RefTable
          headers={["", "JWT (Stateless)", "Sessions (Stateful)"]}
          rows={[
            [
              "Storage",
              "Client (localStorage / cookie)",
              "Server (DB / Redis)",
            ],
            ["Server state", "None — stateless", "Session stored on server"],
            [
              "Scaling",
              "Easy — any server can verify",
              "Requires shared session store",
            ],
            [
              "Revoke token",
              "Hard (need blacklist)",
              "Easy — delete session from DB",
            ],
            ["Best for", "APIs, microservices, mobile", "Traditional web apps"],
          ]}
        />

        <CodeBlock
          label="Setting cookies"
          code={`// Set a cookie in response
res.cookie('token', jwtToken, {
  httpOnly: true,    // ✅ Cannot be accessed by JavaScript (XSS safe)
  secure: true,      // ✅ Only sent over HTTPS
  sameSite: 'strict',// ✅ Only sent to same site (CSRF protection)
  maxAge: 7 * 24 * 60 * 60 * 1000  // 7 days in milliseconds
});

// Clear a cookie (logout)
res.clearCookie('token');
res.json({ success: true, message: 'Logged out' });`}
        />

        <CodeBlock
          label="Session-based auth with express-session"
          code={`npm install express-session connect-mongo

const session      = require('express-session');
const MongoStore   = require('connect-mongo');

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 1000 * 60 * 60 * 24 * 7  // 1 week
  }
}));

// Login — save session
app.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  // ... verify password
  req.session.userId = user._id;   // store in session
  req.session.role   = user.role;
  res.json({ success: true });
});

// Middleware — check session
function sessionAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Please login' });
  }
  next();
}

// Logout
app.post('/logout', (req, res) => {
  req.session.destroy(err => {
    res.clearCookie('connect.sid');
    res.json({ success: true, message: 'Logged out' });
  });
});`}
        />
      </div>
    ),
  },

  // ── 14 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch14",
    num: "14",
    icon: "🔑",
    title: "Environment Variables",
    level: "Beginner",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🔑"
          title="Environment Variables & dotenv"
          subtitle="Keep secrets out of your code"
        />

        <p className="text-slate-300 text-sm">
          Never hardcode passwords, API keys, or database URLs in your code. Use
          environment variables — they change per environment
          (dev/staging/production) and stay out of version control.
        </p>

        <CodeBlock label="Setup dotenv" code={`npm install dotenv`} />

        <CodeBlock
          label=".env file — your secrets"
          code={`# .env — NEVER commit this to git!
NODE_ENV=development
PORT=3000

# Database
MONGO_URI=mongodb+srv://user:password@cluster.mongodb.net/myapp

# JWT
JWT_SECRET=your-super-secret-key-min-32-chars
JWT_EXPIRES_IN=7d

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=myapp@gmail.com
EMAIL_PASS=app-specific-password

# Cloud Storage
CLOUDINARY_CLOUD_NAME=mycloud
CLOUDINARY_API_KEY=123456789
CLOUDINARY_API_SECRET=abcdefgh

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:5173`}
        />

        <CodeBlock
          label="Using env variables in your app"
          code={`// Load at the very top of index.js (before anything else)
require('dotenv').config();

// Now access via process.env
const PORT       = process.env.PORT || 3000;
const MONGO_URI  = process.env.MONGO_URI;
const JWT_SECRET = process.env.JWT_SECRET;

// Use in different configs
const corsOptions = {
  origin: process.env.FRONTEND_URL,
  credentials: true
};

// ── Environment-specific logic ──
if (process.env.NODE_ENV === 'development') {
  console.log('Debug mode on');
}

if (process.env.NODE_ENV === 'production') {
  // Only use HTTPS cookies in production
  cookieOptions.secure = true;
}`}
        />

        <CodeBlock
          label=".gitignore — ALWAYS include these"
          code={`# .gitignore
node_modules/
.env
.env.local
.env.production
dist/
build/
*.log
uploads/    # if local file storage`}
        />

        <Callout type="danger" title="NEVER Commit .env to Git">
          If you accidentally push your .env file to GitHub, rotate ALL your
          secrets immediately — API keys, database passwords, JWT secret.
          Consider your keys compromised.
        </Callout>
      </div>
    ),
  },

  // ── 15 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch15",
    num: "15",
    icon: "🚨",
    title: "Error Handling Patterns",
    level: "Advanced",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🚨"
          title="Error Handling"
          subtitle="Professional patterns for handling errors in production"
        />

        <CodeBlock
          label="Custom AppError class"
          code={`// utils/AppError.js
class AppError extends Error {
  constructor(message, statusCode, errors = []) {
    super(message);
    this.statusCode  = statusCode;
    this.errors      = errors;
    this.isOperational = true;  // distinguishes our errors from bugs
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;

// Usage
throw new AppError('User not found', 404);
throw new AppError('Validation failed', 400, [
  { field: 'email', message: 'Invalid email' }
]);`}
        />

        <CodeBlock
          label="Async error wrapper (avoid try-catch everywhere)"
          code={`// utils/catchAsync.js
const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
    // Any error in async fn is passed to next() → error handler
  };
};

module.exports = catchAsync;

// ── Usage — no try-catch needed! ──
const catchAsync = require('../utils/catchAsync');

exports.getUser = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new AppError('User not found', 404));
  res.json({ success: true, data: { user } });
  // If findById throws, catchAsync passes it to error handler automatically
});`}
        />

        <CodeBlock
          label="Global error handler — handles everything"
          code={`// middleware/errorHandler.js
const AppError = require('../utils/AppError');

// Handle specific MongoDB errors
const handleCastError = (err) =>
  new AppError(\`Invalid \${err.path}: \${err.value}\`, 400);

const handleDuplicateKey = (err) => {
  const field = Object.keys(err.keyValue)[0];
  return new AppError(\`\${field} already exists. Please use a different value.\`, 409);
};

const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map(e => ({
    field: e.path, message: e.message
  }));
  return new AppError('Validation failed', 400, errors);
};

const handleJWTError = () => new AppError('Invalid token. Please log in again.', 401);
const handleJWTExpired = () => new AppError('Token expired. Please log in again.', 401);

module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;

  let error = { ...err, message: err.message };

  // Transform specific errors
  if (err.name === 'CastError')           error = handleCastError(err);
  if (err.code === 11000)                  error = handleDuplicateKey(err);
  if (err.name === 'ValidationError')      error = handleValidationError(err);
  if (err.name === 'JsonWebTokenError')    error = handleJWTError();
  if (err.name === 'TokenExpiredError')    error = handleJWTExpired();

  // Dev: show full error
  if (process.env.NODE_ENV === 'development') {
    return res.status(error.statusCode).json({
      success: false,
      error: error.message,
      errors: error.errors,
      stack: err.stack
    });
  }

  // Production: only send operational errors to client
  if (error.isOperational) {
    return res.status(error.statusCode).json({
      success: false,
      error: error.message,
      errors: error.errors || []
    });
  }

  // Programming error: log it, send generic message
  console.error('💥 UNEXPECTED ERROR:', err);
  res.status(500).json({ success: false, error: 'Something went wrong' });
};`}
        />
      </div>
    ),
  },

  // ── 16 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch16",
    num: "16",
    icon: "🏗️",
    title: "MVC Architecture",
    level: "Advanced",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🏗️"
          title="MVC Architecture"
          subtitle="Professional folder structure for scalable Node.js apps"
        />

        <p className="text-slate-300 text-sm">
          MVC separates your code into 3 concerns:{" "}
          <strong className="text-white">Model</strong> (data),{" "}
          <strong className="text-white">View</strong> (response format),{" "}
          <strong className="text-white">Controller</strong> (business logic).
          This makes your code clean, testable, and scalable.
        </p>

        <CodeBlock
          label="Professional folder structure"
          code={`my-api/
├── src/
│   ├── config/
│   │   ├── db.js              # MongoDB connection
│   │   └── cloudinary.js      # Cloud storage config
│   │
│   ├── models/                # Mongoose schemas & models
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Order.js
│   │
│   ├── controllers/           # Route handler functions
│   │   ├── authController.js
│   │   ├── userController.js
│   │   └── postController.js
│   │
│   ├── routes/                # Express route definitions
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   └── postRoutes.js
│   │
│   ├── middleware/            # Custom middleware
│   │   ├── authenticate.js
│   │   ├── authorize.js
│   │   ├── upload.js
│   │   └── validate.js
│   │
│   ├── utils/                 # Helper functions
│   │   ├── AppError.js
│   │   ├── catchAsync.js
│   │   ├── sendEmail.js
│   │   └── apiFeatures.js
│   │
│   └── app.js                 # Express app setup (middleware, routes)
│
├── .env
├── .gitignore
├── package.json
└── server.js                  # Entry point (start server)`}
        />

        <CodeBlock
          label="app.js — clean Express setup"
          code={`// src/app.js
const express    = require('express');
const cors       = require('cors');
const helmet     = require('helmet');
const morgan     = require('morgan');
const rateLimit  = require('express-rate-limit');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ── Security ──
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));

// ── Rate limiting ──
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// ── Body parsing ──
app.use(express.json({ limit: '10kb' }));  // limit body size
app.use(express.urlencoded({ extended: true }));

// ── Logging ──
if (process.env.NODE_ENV === 'development') app.use(morgan('dev'));

// ── Static files ──
app.use('/uploads', express.static('uploads'));

// ── Routes ──
app.use('/api/auth',  require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/posts', require('./routes/postRoutes'));

// ── Health check ──
app.get('/health', (req, res) => res.json({ status: 'OK' }));

// ── 404 ──
app.all('*', (req, res) => {
  res.status(404).json({ error: \`Route \${req.originalUrl} not found\` });
});

// ── Error handler (MUST be last) ──
app.use(errorHandler);

module.exports = app;`}
        />

        <CodeBlock
          label="server.js — entry point"
          code={`// server.js
require('dotenv').config();
const app       = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 3000;

// Handle uncaught exceptions (sync errors)
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception! Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});

// Connect DB then start server
connectDB().then(() => {
  const server = app.listen(PORT, () => {
    console.log(\`🚀 Server running on port \${PORT} [\${process.env.NODE_ENV}]\`);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (err) => {
    console.error('Unhandled Rejection! Shutting down...');
    console.error(err.name, err.message);
    server.close(() => process.exit(1));
  });
});`}
        />
      </div>
    ),
  },

  // ── 17 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch17",
    num: "17",
    icon: "🛡️",
    title: "API Security",
    level: "Advanced",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🛡️"
          title="API Security"
          subtitle="CORS, rate limiting, Helmet, input sanitization"
        />

        <CodeBlock
          label="Security middleware setup"
          code={`npm install helmet cors express-rate-limit express-mongo-sanitize xss-clean hpp

const helmet            = require('helmet');
const cors              = require('cors');
const rateLimit         = require('express-rate-limit');
const mongoSanitize     = require('express-mongo-sanitize');
const xss               = require('xss-clean');
const hpp               = require('hpp');

// 1. Set security HTTP headers
app.use(helmet());

// 2. CORS — control who can call your API
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://myproduction.app'
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true  // allow cookies
}));

// 3. Rate limiting — prevent brute force
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 100,
  message: 'Too many requests from this IP',
  standardHeaders: true,
  legacyHeaders: false
});
app.use('/api/', globalLimiter);

// Stricter limit for auth routes
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,  // 1 hour
  max: 10,                    // max 10 login attempts per hour
  message: 'Too many login attempts. Try again in 1 hour.'
});
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/register', authLimiter);

// 4. MongoDB injection sanitization
// Cleans user input like: { email: { $gt: "" } }
app.use(mongoSanitize());

// 5. XSS protection — strip malicious HTML
app.use(xss());

// 6. HTTP Parameter Pollution prevention
app.use(hpp({ whitelist: ['sort', 'fields', 'page', 'limit'] }));

// 7. Limit body size
app.use(express.json({ limit: '10kb' }));`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🔑 Security Checklist
        </h3>
        <div className="space-y-2">
          {[
            {
              ok: true,
              item: "Use bcrypt (min 12 rounds) for password hashing",
            },
            {
              ok: true,
              item: "Store JWT secret in .env (min 32 random chars)",
            },
            { ok: true, item: "Use HTTP-only cookies for token storage" },
            { ok: true, item: "Add rate limiting to all auth endpoints" },
            {
              ok: true,
              item: "Sanitize all user inputs (mongoSanitize, xss-clean)",
            },
            { ok: true, item: "Use Helmet for security headers" },
            { ok: true, item: "Configure CORS to allowed origins only" },
            { ok: true, item: "Validate file uploads (type, size)" },
            { ok: false, item: "Never log passwords or tokens" },
            { ok: false, item: "Never expose stack traces in production" },
            {
              ok: false,
              item: "Never use .env variables without fallback validation",
            },
          ].map(({ ok, item }) => (
            <div key={item} className="flex gap-2 items-start text-sm">
              <span>{ok ? "✅" : "❌"}</span>
              <span className="text-slate-300">{item}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  // ── 18 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch18",
    num: "18",
    icon: "⚡",
    title: "Performance & Optimization",
    level: "Pro",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="⚡"
          title="Performance & Optimization"
          subtitle="Caching, efficient queries, indexing, and more"
        />

        <h3 className="text-base font-bold text-white">🗂️ MongoDB Indexing</h3>
        <CodeBlock
          label="Indexes — dramatically speed up queries"
          code={`// Without index: MongoDB scans EVERY document (slow!)
// With index: MongoDB jumps directly to matching docs (fast!)

// ── In Mongoose schema ──
const userSchema = new Schema({
  email:     { type: String, unique: true },  // unique creates an index
  username:  { type: String, index: true },   // single field index
  createdAt: { type: Date },
  role:      { type: String },
  isActive:  { type: Boolean },
});

// Compound index (for queries that filter by multiple fields)
userSchema.index({ role: 1, isActive: 1 });   // sort ascending
userSchema.index({ createdAt: -1 });           // sort descending
userSchema.index({ email: 1, isActive: 1 }, { unique: false });

// Text index (for full-text search)
postSchema.index({ title: 'text', content: 'text' });

// Then query with text search:
await Post.find({ $text: { $search: 'node.js tutorial' } });`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🚀 Caching with Redis
        </h3>
        <CodeBlock
          label="Redis caching — cache expensive queries"
          code={`npm install ioredis

const Redis = require('ioredis');
const redis = new Redis(process.env.REDIS_URL);

// ── Cache middleware ──
const cache = (duration = 300) => async (req, res, next) => {
  const key = \`cache:\${req.originalUrl}\`;

  try {
    const cached = await redis.get(key);
    if (cached) {
      return res.json(JSON.parse(cached));  // serve from cache
    }

    // Override res.json to store in cache
    const originalJson = res.json.bind(res);
    res.json = async (data) => {
      await redis.setex(key, duration, JSON.stringify(data));
      return originalJson(data);
    };

    next();
  } catch (err) {
    next(); // cache unavailable, proceed normally
  }
};

// Usage
router.get('/products', cache(600), getAllProducts);  // cache 10 minutes

// Invalidate cache when data changes
router.post('/products', async (req, res, next) => {
  await createProduct(req, res, next);
  await redis.del('cache:/api/products');  // clear stale cache
});`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📄 Pagination & Filtering
        </h3>
        <CodeBlock
          label="Reusable APIFeatures class"
          code={`// utils/apiFeatures.js
class APIFeatures {
  constructor(query, queryString) {
    this.query = query;
    this.queryString = queryString;
  }

  filter() {
    const queryObj = { ...this.queryString };
    const excluded = ['page', 'sort', 'limit', 'fields'];
    excluded.forEach(el => delete queryObj[el]);

    // Advanced filtering: ?price[gte]=100&price[lte]=500
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => \`$\${match}\`);

    this.query = this.query.find(JSON.parse(queryStr));
    return this;
  }

  sort() {
    if (this.queryString.sort) {
      const sortBy = this.queryString.sort.split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query.sort('-createdAt');
    }
    return this;
  }

  paginate() {
    const page  = +this.queryString.page  || 1;
    const limit = +this.queryString.limit || 10;
    this.query  = this.query.skip((page - 1) * limit).limit(limit);
    return this;
  }

  selectFields() {
    if (this.queryString.fields) {
      const fields = this.queryString.fields.split(',').join(' ');
      this.query   = this.query.select(fields);
    }
    return this;
  }
}

// Usage in controller
const features = new APIFeatures(Product.find(), req.query)
  .filter().sort().paginate().selectFields();
const products = await features.query;
// GET /api/products?price[gte]=100&sort=-price&page=2&limit=5&fields=name,price`}
        />
      </div>
    ),
  },

  // ── 19 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch19",
    num: "19",
    icon: "🛠️",
    title: "Real World Projects",
    level: "Pro",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🛠️"
          title="Real World Projects"
          subtitle="Build production-ready systems — full code included"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          {[
            {
              tag: "Project 1",
              title: "Auth System",
              desc: "Register, login, JWT, refresh tokens, forgot password",
              color: "from-green-500 to-emerald-500",
            },
            {
              tag: "Project 2",
              title: "Blog REST API",
              desc: "Full CRUD, categories, comments, likes, image upload",
              color: "from-blue-500 to-cyan-500",
            },
            {
              tag: "Project 3",
              title: "Task Manager API",
              desc: "Users, tasks, projects, deadlines, team sharing",
              color: "from-violet-500 to-purple-500",
            },
            {
              tag: "Project 4",
              title: "E-commerce API",
              desc: "Products, cart, orders, payments, admin dashboard",
              color: "from-orange-500 to-red-500",
            },
          ].map(({ tag, title, desc, color }) => (
            <div
              key={tag}
              className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700/50"
            >
              <div className={`h-1.5 bg-gradient-to-r ${color}`} />
              <div className="p-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {tag}
                </span>
                <h4 className="text-white font-bold mt-1 mb-1 text-sm">
                  {title}
                </h4>
                <p className="text-slate-400 text-xs">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-base font-bold text-white">
          Project 1 — Complete Auth System
        </h3>
        <CodeBlock
          label="User model with full auth support"
          code={`// models/User.js
const mongoose = require('mongoose');
const bcrypt   = require('bcryptjs');
const crypto   = require('crypto');

const userSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  email:      { type: String, required: true, unique: true, lowercase: true },
  password:   { type: String, required: true, minlength: 8, select: false },
  role:       { type: String, enum: ['user','admin'], default: 'user' },
  isVerified: { type: Boolean, default: false },
  avatar:     { type: String, default: '' },

  // Password reset
  passwordResetToken:   String,
  passwordResetExpires: Date,

  // Refresh tokens
  refreshTokens: [{ token: String, createdAt: { type: Date, default: Date.now } }],
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Instance methods
userSchema.methods.comparePassword = async function(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.createPasswordResetToken = function() {
  const resetToken = crypto.randomBytes(32).toString('hex');
  this.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  return resetToken; // send this (unhashed) to user email
};

module.exports = mongoose.model('User', userSchema);`}
        />

        <CodeBlock
          label="Auth routes — complete"
          code={`// routes/authRoutes.js
const router       = require('express').Router();
const authCtrl     = require('../controllers/authController');
const { authenticate } = require('../middleware/authenticate');
const authLimiter  = require('../middleware/rateLimiter');

router.post('/register',        authLimiter, authCtrl.register);
router.post('/login',           authLimiter, authCtrl.login);
router.post('/logout',          authenticate, authCtrl.logout);
router.post('/refresh-token',   authCtrl.refreshToken);
router.post('/forgot-password', authLimiter, authCtrl.forgotPassword);
router.patch('/reset-password/:token', authCtrl.resetPassword);
router.get('/me',               authenticate, authCtrl.getMe);
router.patch('/update-password',authenticate, authCtrl.updatePassword);

module.exports = router;`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          Project 2 — Blog API
        </h3>
        <CodeBlock
          label="Blog models — Post & Comment"
          code={`// models/Post.js
const postSchema = new mongoose.Schema({
  title:     { type: String, required: true, trim: true, maxlength: 100 },
  slug:      { type: String, unique: true },  // auto-generated from title
  content:   { type: String, required: true },
  excerpt:   { type: String, maxlength: 200 },
  coverImage:{ type: String },
  author:    { type: mongoose.Types.ObjectId, ref: 'User', required: true },
  category:  { type: String, enum: ['tech','life','travel','food'], required: true },
  tags:      [String],
  status:    { type: String, enum: ['draft','published'], default: 'draft' },
  views:     { type: Number, default: 0 },
  likes:     [{ type: mongoose.Types.ObjectId, ref: 'User' }],
  likesCount:{ type: Number, default: 0 },
}, { timestamps: true });

// Auto-generate slug from title
postSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = this.title.toLowerCase()
      .replace(/[^a-z0-9 -]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
  }
  next();
});

// ─────────────
// models/Comment.js
const commentSchema = new mongoose.Schema({
  content: { type: String, required: true, maxlength: 500 },
  post:    { type: mongoose.Types.ObjectId, ref: 'Post', required: true },
  author:  { type: mongoose.Types.ObjectId, ref: 'User', required: true },
  parent:  { type: mongoose.Types.ObjectId, ref: 'Comment', default: null }, // nested comments
  likes:   [{ type: mongoose.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          Project 4 — E-commerce API (Basic)
        </h3>
        <CodeBlock
          label="E-commerce models"
          code={`// models/Product.js
const productSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, required: true },
  price:       { type: Number, required: true, min: 0 },
  salePrice:   { type: Number },
  category:    { type: String, required: true },
  brand:       { type: String },
  images:      [String],
  stock:       { type: Number, default: 0, min: 0 },
  ratings:     { type: Number, default: 0 },
  numReviews:  { type: Number, default: 0 },
  isActive:    { type: Boolean, default: true },
}, { timestamps: true });

// models/Order.js
const orderSchema = new mongoose.Schema({
  user:      { type: mongoose.Types.ObjectId, ref: 'User', required: true },
  items: [{
    product:  { type: mongoose.Types.ObjectId, ref: 'Product' },
    name:     String,
    price:    Number,
    quantity: { type: Number, default: 1 }
  }],
  shippingAddress: {
    street: String, city: String, state: String, pincode: String
  },
  totalAmount:  { type: Number, required: true },
  status:       { type: String, enum: ['pending','processing','shipped','delivered','cancelled'], default: 'pending' },
  paymentStatus:{ type: String, enum: ['pending','paid','failed','refunded'], default: 'pending' },
  paymentMethod:{ type: String, enum: ['card','cod','upi'], required: true },
  orderedAt:    { type: Date, default: Date.now }
}, { timestamps: true });`}
        />
      </div>
    ),
  },

  // ── 20 ──────────────────────────────────────────────────────────────────────
  {
    id: "ch20",
    num: "20",
    icon: "🏆",
    title: "Best Practices & Scalable Architecture",
    level: "Pro",
    content: () => (
      <div className="space-y-4">
        <Intro
          icon="🏆"
          title="Best Practices"
          subtitle="Write code that teams love and systems trust"
        />

        <h3 className="text-base font-bold text-white">✅ Code Quality</h3>
        <CodeBlock
          label="Naming conventions"
          code={`// ── Variables & functions — camelCase ──
const userId = '123';
const getAllUsers = async () => { };
const isAuthenticated = true;

// ── Classes & Models — PascalCase ──
class UserService { }
const User = mongoose.model('User', schema);

// ── Constants — UPPER_SNAKE_CASE ──
const JWT_SECRET = process.env.JWT_SECRET;
const MAX_RETRIES = 3;

// ── Files — kebab-case or camelCase ──
// userController.js, auth-routes.js, apiFeatures.js

// ── API routes — kebab-case, plural nouns ──
// GET  /api/blog-posts
// POST /api/blog-posts
// GET  /api/blog-posts/:id/comments`}
        />

        <CodeBlock
          label="Async/Await best practices"
          code={`// ❌ Bad — callback hell
User.findById(id, (err, user) => {
  if (err) return handleError(err);
  Post.find({ author: user._id }, (err, posts) => {
    if (err) return handleError(err);
    // 3 levels deep already...
  });
});

// ✅ Good — clean async/await
const getProfile = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.params.id);
  if (!user) return next(new AppError('User not found', 404));

  const posts = await Post.find({ author: user._id }).limit(10);

  res.json({ success: true, data: { user, posts } });
});

// ✅ Parallel async operations — much faster!
const [user, posts, followers] = await Promise.all([
  User.findById(id),
  Post.find({ author: id }),
  User.countDocuments({ following: id })
]);`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          📦 Service Layer Pattern
        </h3>
        <CodeBlock
          label="Separate business logic into services"
          code={`// services/userService.js
const User      = require('../models/User');
const AppError  = require('../utils/AppError');
const { sendEmail } = require('./emailService');

class UserService {
  async createUser(userData) {
    const existing = await User.findOne({ email: userData.email });
    if (existing) throw new AppError('Email already in use', 409);

    const user = await User.create(userData);
    await sendEmail({ to: user.email, template: 'welcome', data: { name: user.name } });
    return user;
  }

  async getUserById(id) {
    const user = await User.findById(id);
    if (!user) throw new AppError('User not found', 404);
    return user;
  }

  async updateUser(id, updates, requestingUser) {
    if (id !== requestingUser.id && requestingUser.role !== 'admin') {
      throw new AppError('Not authorized', 403);
    }
    return User.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
  }
}

module.exports = new UserService();

// ── Controller becomes thin ──
exports.createUser = catchAsync(async (req, res, next) => {
  const user = await userService.createUser(req.body);
  res.status(201).json({ success: true, data: { user } });
});`}
        />

        <h3 className="text-base font-bold text-white mt-4">
          🎯 Final Deployment Checklist
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            {
              category: "Security",
              items: [
                "Set NODE_ENV=production",
                "Use strong JWT_SECRET",
                "Enable HTTPS",
                "Configure CORS properly",
                "Enable rate limiting",
              ],
            },
            {
              category: "Database",
              items: [
                "Use MongoDB Atlas (production)",
                "Enable DB connection pooling",
                "Add proper indexes",
                "Set up backups",
                "Monitor slow queries",
              ],
            },
            {
              category: "Performance",
              items: [
                "Enable compression (gzip)",
                "Add Redis caching",
                "Use PM2 or cluster mode",
                "Enable HTTP/2",
                "Add CDN for static assets",
              ],
            },
            {
              category: "Monitoring",
              items: [
                "Add error tracking (Sentry)",
                "Set up logging (Winston)",
                "Monitor with Datadog/New Relic",
                "Set up health checks",
                "Configure alerts",
              ],
            },
          ].map(({ category, items }) => (
            <div
              key={category}
              className="bg-slate-800/50 border border-slate-700/30 rounded-xl p-3"
            >
              <p className="text-white font-bold text-sm mb-2">{category}</p>
              {items.map((item) => (
                <p key={item} className="text-slate-400 text-xs flex gap-1.5">
                  <span className="text-green-400">✓</span>
                  {item}
                </p>
              ))}
            </div>
          ))}
        </div>

        <Callout type="pro" title="You've Completed the Course! 🎉">
          You now know everything from running a basic Node.js script to
          building secure, scalable, production-ready REST APIs with Express +
          MongoDB. Keep building, keep shipping!
        </Callout>
      </div>
    ),
  },
];

// ─── CHAPTER CARD ─────────────────────────────────────────────────────────────

function ChapterCard({ chapter, isOpen, toggle }) {
  return (
    <div
      id={chapter.id}
      className="border border-slate-700/50 rounded-2xl overflow-hidden bg-slate-800/40 scroll-mt-20"
    >
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between gap-3 p-5 hover:bg-slate-700/30 transition-colors text-left group"
      >
        <div className="flex items-center gap-4">
          <span className="text-2xl">{chapter.icon}</span>
          <div>
            <p className="text-xs text-slate-500 font-mono font-bold">
              Chapter {chapter.num}
            </p>
            <p className="text-white font-bold text-sm group-hover:text-green-300 transition-colors">
              {chapter.title}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <LevelBadge level={chapter.level} />
          <span
            className={`text-slate-400 text-xs transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          >
            ▼
          </span>
        </div>
      </button>
      {isOpen && (
        <div className="border-t border-slate-700/50 p-5 bg-slate-900/50">
          {chapter.content()}
        </div>
      )}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function NodeExpressMongo() {
  const [openChapters, setOpenChapters] = useState({ ch1: true });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState("ch1");

  const toggle = (id) => setOpenChapters((p) => ({ ...p, [id]: !p[id] }));
  const expandAll = () => {
    const a = {};
    chapters.forEach((c) => (a[c.id] = true));
    setOpenChapters(a);
  };
  const collapseAll = () => setOpenChapters({});

  const filtered = search.trim()
    ? chapters.filter(
        (c) =>
          c.title.toLowerCase().includes(search.toLowerCase()) ||
          c.level.toLowerCase().includes(search.toLowerCase()),
      )
    : chapters;

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        }),
      { rootMargin: "-20% 0px -60% 0px" },
    );
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen bg-[#080c10] text-white"
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap');`}</style>

      {/* ── Topbar ── */}
      <header className="sticky top-0 z-50 bg-[#0d1117]/95 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 h-14 gap-3">
        <button
          className="lg:hidden text-white p-1 text-xl"
          onClick={() => setSidebarOpen((o) => !o)}
        >
          ☰
        </button>
        <div className="flex items-center gap-2 font-extrabold text-lg whitespace-nowrap">
          🟢 <span>Node + Express + Mongo</span>
          <span className="bg-green-600 text-white text-xs px-2 py-0.5 rounded-full font-bold hidden sm:inline">
            2025
          </span>
        </div>
        <div className="hidden sm:flex flex-1 max-w-sm bg-slate-800 border border-slate-700 rounded-xl items-center px-3 py-2 gap-2 mx-4">
          <span className="text-slate-400 text-sm">🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chapters…"
            className="flex-1 bg-transparent outline-none text-sm text-white placeholder-slate-500"
          />
        </div>
        <div className="text-slate-500 text-xs hidden md:block whitespace-nowrap">
          20 Chapters · Zero to Pro
        </div>
      </header>

      <div className="flex">
        {/* Overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ── */}
        <aside
          className={`fixed lg:sticky top-14 left-0 h-[calc(100vh-56px)] w-72 z-40 bg-[#0d1117] border-r border-slate-800 overflow-y-auto transition-transform duration-300 lg:translate-x-0 shrink-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="p-4 border-b border-slate-800 flex gap-2">
            <button
              onClick={expandAll}
              className="flex-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition-colors"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="flex-1 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg transition-colors"
            >
              Collapse All
            </button>
          </div>
          <nav className="py-3">
            {chapters.map((ch) => (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                onClick={() => {
                  setSidebarOpen(false);
                  if (!openChapters[ch.id]) toggle(ch.id);
                }}
                className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors border-l-2 ${activeId === ch.id ? "border-green-500 bg-green-500/10 text-white" : "border-transparent text-slate-400 hover:text-white hover:bg-slate-800"}`}
              >
                <span className="text-base w-6 text-center">{ch.icon}</span>
                <span className="flex-1 font-medium text-xs leading-tight">
                  {ch.title}
                </span>
                <span className="text-xs font-mono text-slate-600">
                  {ch.num}
                </span>
              </a>
            ))}
          </nav>
        </aside>

        {/* ── Main ── */}
        <main className="flex-1 min-w-0">
          {/* Hero */}
          <div className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-br from-[#0d1117] via-[#0d1117] to-[#0d1a0d] p-8 sm:p-12">
            <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/8 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-emerald-500/6 rounded-full blur-3xl pointer-events-none" />
            <div className="relative max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-green-400 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full mb-4">
                Complete Backend Course — 2025
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
                Node.js + Express
                <br />
                <span className="text-green-400">+ MongoDB Mastery</span>
              </h1>
              <p className="text-slate-400 text-base leading-relaxed mb-6 max-w-lg">
                From zero to building secure, scalable, production-ready REST
                APIs. Authentication, databases, MVC, security, deployment —
                everything in one place.
              </p>
              <div className="flex flex-wrap gap-6">
                {[
                  { val: "20", label: "Chapters" },
                  { val: "80+", label: "Code Examples" },
                  { val: "4", label: "Projects" },
                  { val: "3–4mo", label: "Content" },
                ].map(({ val, label }) => (
                  <div key={label}>
                    <p className="text-2xl font-extrabold text-green-400">
                      {val}
                    </p>
                    <p className="text-xs text-slate-500 uppercase tracking-wider">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chapters */}
          <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-3">
            <div className="sm:hidden flex bg-slate-800 border border-slate-700 rounded-xl items-center px-3 py-2 gap-2">
              <span className="text-slate-400 text-sm">🔍</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search chapters…"
                className="flex-1 bg-transparent outline-none text-sm text-white placeholder-slate-500"
              />
            </div>

            {search && (
              <p className="text-slate-500 text-sm">
                Found {filtered.length} chapter
                {filtered.length !== 1 ? "s" : ""} for "{search}"
              </p>
            )}

            {filtered.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <p className="text-4xl mb-3">🔍</p>
                <p>No chapters found for "{search}"</p>
              </div>
            )}

            {filtered.map((ch) => (
              <ChapterCard
                key={ch.id}
                chapter={ch}
                isOpen={!!openChapters[ch.id]}
                toggle={() => toggle(ch.id)}
              />
            ))}

            <div className="text-center py-12 border-t border-slate-800 mt-8">
              <p className="text-3xl mb-3">🚀</p>
              <h3 className="text-xl font-extrabold text-white mb-2">
                Backend Mastered!
              </h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                You now have the knowledge to build real-world backend systems.
                Start building your portfolio projects!
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-500 text-white w-11 h-11 rounded-full shadow-lg flex items-center justify-center text-lg transition-all hover:-translate-y-1 z-50"
      >
        ↑
      </button>
    </div>
  );
}
