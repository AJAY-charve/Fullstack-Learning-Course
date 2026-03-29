import { useState, useRef } from "react";

// ─────────────────────────────────────────────
// REUSABLE: CodeBlock
// ─────────────────────────────────────────────
const CodeBlock = ({ code, output }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <div className="my-4 rounded-xl overflow-hidden border border-slate-700 shadow-lg">
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
          <span className="w-3 h-3 rounded-full bg-yellow-400 inline-block" />
          <span className="w-3 h-3 rounded-full bg-green-400 inline-block" />
        </div>
        <span className="text-xs text-slate-400 font-mono">JavaScript</span>
        <button
          onClick={handleCopy}
          className="text-xs text-slate-400 hover:text-cyan-400 transition-colors px-2 py-0.5 rounded border border-slate-600 hover:border-cyan-500"
        >
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-slate-900 p-4 overflow-x-auto text-sm leading-relaxed">
        <code className="text-green-300 font-mono whitespace-pre">{code}</code>
      </pre>
      {output !== undefined && (
        <div className="bg-slate-950 border-t border-slate-700 px-4 py-3">
          <p className="text-xs text-slate-500 mb-1 font-semibold uppercase tracking-widest">
            Output
          </p>
          <pre className="text-cyan-300 font-mono text-sm whitespace-pre">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────
// REUSABLE: Callout boxes
// ─────────────────────────────────────────────
const Tip = ({ children }) => (
  <div className="my-4 flex gap-3 bg-emerald-900/30 border border-emerald-600/40 rounded-xl p-4">
    <span className="text-emerald-400 text-xl mt-0.5">💡</span>
    <p className="text-emerald-200 text-sm leading-relaxed">{children}</p>
  </div>
);
const Note = ({ children }) => (
  <div className="my-4 flex gap-3 bg-blue-900/30 border border-blue-600/40 rounded-xl p-4">
    <span className="text-blue-400 text-xl mt-0.5">📌</span>
    <p className="text-blue-200 text-sm leading-relaxed">{children}</p>
  </div>
);
const Warning = ({ children }) => (
  <div className="my-4 flex gap-3 bg-amber-900/30 border border-amber-600/40 rounded-xl p-4">
    <span className="text-amber-400 text-xl mt-0.5">⚠️</span>
    <p className="text-amber-200 text-sm leading-relaxed">{children}</p>
  </div>
);
const InterviewBox = ({ children }) => (
  <div className="my-4 flex gap-3 bg-purple-900/30 border border-purple-600/40 rounded-xl p-4">
    <span className="text-purple-400 text-xl mt-0.5">🎯</span>
    <div className="text-purple-200 text-sm leading-relaxed">{children}</div>
  </div>
);

// ─────────────────────────────────────────────
// REUSABLE: Section (Accordion)
// ─────────────────────────────────────────────
const Section = ({
  id,
  number,
  title,
  icon,
  badge,
  children,
  activeSection,
  setActiveSection,
}) => {
  const isOpen = activeSection === id;
  const ref = useRef(null);
  const toggle = () => {
    setActiveSection(isOpen ? null : id);
    if (!isOpen)
      setTimeout(
        () =>
          ref.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
        80,
      );
  };
  return (
    <div
      ref={ref}
      id={id}
      className={`rounded-2xl border transition-all duration-300 mb-4 overflow-hidden ${
        isOpen
          ? "border-cyan-500/50 shadow-cyan-900/20 shadow-xl"
          : "border-slate-700/60 hover:border-slate-500"
      }`}
    >
      <button
        onClick={toggle}
        className={`w-full flex items-center gap-4 px-6 py-5 text-left transition-all duration-200 ${
          isOpen
            ? "bg-gradient-to-r from-slate-800 to-slate-800/60"
            : "bg-slate-800/40 hover:bg-slate-800/70"
        }`}
      >
        <span className="text-2xl">{icon}</span>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-cyan-500 uppercase tracking-widest">
              Section {number}
            </span>
            {badge && (
              <span className="text-xs bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full font-bold">
                {badge}
              </span>
            )}
          </div>
          <h2 className="text-lg font-bold text-white mt-0.5">{title}</h2>
        </div>
        <span
          className={`text-slate-400 text-xl transition-transform duration-300 ${isOpen ? "rotate-180 text-cyan-400" : ""}`}
        >
          ▾
        </span>
      </button>
      {isOpen && (
        <div className="bg-slate-900/70 px-6 py-6 border-t border-slate-700/40">
          <div className="prose prose-invert max-w-none text-slate-300 text-sm leading-7">
            {children}
          </div>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────
const H3 = ({ children }) => (
  <h3 className="text-cyan-400 font-bold text-base mt-6 mb-2">{children}</h3>
);
const H4 = ({ children }) => (
  <h4 className="text-sky-300 font-semibold text-sm mt-4 mb-1">{children}</h4>
);
const P = ({ children }) => (
  <p className="text-slate-300 text-sm leading-7 mb-3">{children}</p>
);
const UL = ({ items }) => (
  <ul className="list-none space-y-1 mb-4">
    {items.map((item, i) => (
      <li key={i} className="flex gap-2 text-sm text-slate-300">
        <span className="text-cyan-500 mt-1">▸</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
const Badge = ({ children, color = "cyan" }) => {
  const colors = {
    cyan: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
    amber: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    green: "bg-green-500/20 text-green-300 border-green-500/40",
    red: "bg-red-500/20 text-red-300 border-red-500/40",
    purple: "bg-purple-500/20 text-purple-300 border-purple-500/40",
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded-md text-xs font-mono border ${colors[color]} mx-0.5`}
    >
      {children}
    </span>
  );
};
const TableComp = ({ headers, rows }) => (
  <div className="overflow-x-auto my-4 rounded-xl border border-slate-700">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-slate-800">
          {headers.map((h, i) => (
            <th
              key={i}
              className="px-4 py-3 text-left text-cyan-400 font-semibold border-b border-slate-700"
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
            className={i % 2 === 0 ? "bg-slate-900/40" : "bg-slate-800/20"}
          >
            {row.map((cell, j) => (
              <td
                key={j}
                className="px-4 py-2.5 text-slate-300 border-b border-slate-800 font-mono text-xs"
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

// ─────────────────────────────────────────────
// MINI PROJECT: Todo App
// ─────────────────────────────────────────────
const TodoMiniApp = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn JavaScript closures", done: true },
    { id: 2, text: "Understand the event loop", done: false },
    { id: 3, text: "Master async/await", done: false },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");

  const add = () => {
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input.trim(), done: false }]);
    setInput("");
  };
  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const remove = (id) => setTodos(todos.filter((t) => t.id !== id));
  const filtered = todos.filter((t) =>
    filter === "all" ? true : filter === "active" ? !t.done : t.done,
  );

  return (
    <div className="my-6 rounded-2xl border border-slate-700 overflow-hidden bg-slate-900">
      <div className="bg-gradient-to-r from-cyan-900/40 to-blue-900/40 px-5 py-4 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="text-lg">✅</span>
          <h3 className="text-white font-bold">Mini Project: Todo App</h3>
          <span className="text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-2 py-0.5 rounded-full">
            Live Demo
          </span>
        </div>
        <p className="text-slate-400 text-xs mt-1">
          Uses React state, array methods, filtering — all concepts from this
          course
        </p>
      </div>
      <div className="p-5">
        <div className="flex gap-2 mb-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
            placeholder="Add a new task..."
            className="flex-1 bg-slate-800 border border-slate-600 text-white text-sm rounded-xl px-4 py-2.5 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
          />
          <button
            onClick={add}
            className="bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold px-4 py-2.5 rounded-xl transition-colors"
          >
            Add
          </button>
        </div>
        <div className="flex gap-2 mb-4">
          {["all", "active", "done"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs px-3 py-1.5 rounded-lg font-semibold capitalize transition-colors ${
                filter === f
                  ? "bg-cyan-600 text-white"
                  : "bg-slate-800 text-slate-400 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
          <span className="ml-auto text-xs text-slate-500 self-center">
            {todos.filter((t) => !t.done).length} remaining
          </span>
        </div>
        <div className="space-y-2 max-h-52 overflow-y-auto">
          {filtered.length === 0 && (
            <p className="text-slate-500 text-sm text-center py-4">
              No tasks here!
            </p>
          )}
          {filtered.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-3 group"
            >
              <button
                onClick={() => toggle(todo.id)}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                  todo.done
                    ? "bg-cyan-500 border-cyan-500"
                    : "border-slate-500 hover:border-cyan-500"
                }`}
              >
                {todo.done && <span className="text-white text-xs">✓</span>}
              </button>
              <span
                className={`flex-1 text-sm ${todo.done ? "line-through text-slate-500" : "text-slate-200"}`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => remove(todo.id)}
                className="text-slate-600 hover:text-red-400 transition-colors text-sm opacity-0 group-hover:opacity-100"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// MINI PROJECT: DOM Manipulation Visualizer
// ─────────────────────────────────────────────
const DomMiniApp = () => {
  const [items, setItems] = useState(["Item 1", "Item 2", "Item 3"]);
  const [bgColor, setBgColor] = useState("#1e293b");
  const [text, setText] = useState("Hello, DOM!");
  const [fontSize, setFontSize] = useState(16);
  const [inputVal, setInputVal] = useState("");

  return (
    <div className="my-6 rounded-2xl border border-slate-700 overflow-hidden bg-slate-900">
      <div className="bg-gradient-to-r from-purple-900/40 to-pink-900/40 px-5 py-4 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="text-lg">🎭</span>
          <h3 className="text-white font-bold">
            Mini Project: DOM Manipulation Demo
          </h3>
          <span className="text-xs bg-purple-500/20 text-purple-400 border border-purple-500/30 px-2 py-0.5 rounded-full">
            Interactive
          </span>
        </div>
      </div>
      <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="text-xs text-slate-400 font-semibold mb-3 uppercase tracking-wider">
            Controls
          </p>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-slate-400 block mb-1">
                Change text content
              </label>
              <div className="flex gap-2">
                <input
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Type something..."
                  className="flex-1 bg-slate-800 border border-slate-600 text-white text-xs rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-500"
                />
                <button
                  onClick={() => inputVal && setText(inputVal)}
                  className="bg-cyan-700 hover:bg-cyan-600 text-white text-xs px-3 py-2 rounded-lg"
                >
                  Set
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">
                Font size: {fontSize}px
              </label>
              <input
                type="range"
                min="12"
                max="32"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-cyan-500"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">
                Background color
              </label>
              <div className="flex gap-2">
                {["#1e293b", "#0f172a", "#1a1a2e", "#0d2137", "#1c1c1c"].map(
                  (c) => (
                    <button
                      key={c}
                      onClick={() => setBgColor(c)}
                      style={{ backgroundColor: c }}
                      className={`w-7 h-7 rounded-full border-2 transition-all ${bgColor === c ? "border-cyan-400 scale-110" : "border-slate-600"}`}
                    />
                  ),
                )}
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">
                Add / remove list items
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setItems([...items, `Item ${items.length + 1}`])
                  }
                  className="text-xs bg-green-800 hover:bg-green-700 text-white px-3 py-1.5 rounded-lg"
                >
                  + Add
                </button>
                <button
                  onClick={() => setItems(items.slice(0, -1))}
                  disabled={items.length === 0}
                  className="text-xs bg-red-900 hover:bg-red-800 text-white px-3 py-1.5 rounded-lg disabled:opacity-40"
                >
                  − Remove Last
                </button>
              </div>
            </div>
          </div>
        </div>
        <div>
          <p className="text-xs text-slate-400 font-semibold mb-3 uppercase tracking-wider">
            Result (Live Preview)
          </p>
          <div
            className="rounded-xl border border-slate-600 p-4 min-h-36 transition-all duration-300"
            style={{ backgroundColor: bgColor }}
          >
            <p
              style={{ fontSize: `${fontSize}px` }}
              className="text-white font-semibold mb-3 transition-all"
            >
              {text}
            </p>
            <ul className="space-y-1">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="text-cyan-300 text-sm flex items-center gap-2"
                >
                  <span className="text-cyan-600">▸</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// MINI PROJECT: Fake API Fetch Demo
// ─────────────────────────────────────────────
const FetchMiniApp = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [fetched, setFetched] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    setFetched(false);
    try {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/users?_limit=5",
      );
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setUsers(data);
      setFetched(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-6 rounded-2xl border border-slate-700 overflow-hidden bg-slate-900">
      <div className="bg-gradient-to-r from-emerald-900/40 to-teal-900/40 px-5 py-4 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="text-lg">🌐</span>
          <h3 className="text-white font-bold">Mini Project: Real API Fetch</h3>
          <span className="text-xs bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full">
            Real API
          </span>
        </div>
        <p className="text-slate-400 text-xs mt-1">
          Fetches from jsonplaceholder.typicode.com — a real public test API
        </p>
      </div>
      <div className="p-5">
        <button
          onClick={fetchUsers}
          disabled={loading}
          className="mb-4 bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white text-sm font-bold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2"
        >
          {loading ? (
            <>
              <span className="animate-spin text-base">⟳</span> Fetching...
            </>
          ) : (
            <>🚀 Fetch Users from API</>
          )}
        </button>
        {error && (
          <div className="bg-red-900/30 border border-red-600/40 rounded-xl p-3 text-red-300 text-sm mb-4">
            ❌ Error: {error}
          </div>
        )}
        {fetched && (
          <div className="space-y-2">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-slate-800/60 border border-slate-700/60 rounded-xl px-4 py-3 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-600 to-blue-700 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {user.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-semibold truncate">
                    {user.name}
                  </p>
                  <p className="text-slate-400 text-xs truncate">
                    {user.email}
                  </p>
                </div>
                <span className="text-xs text-slate-500 hidden sm:block">
                  {user.company?.name}
                </span>
              </div>
            ))}
          </div>
        )}
        {!fetched && !loading && !error && (
          <div className="text-center py-8 text-slate-500 text-sm">
            Click the button above to fetch real user data from an API
          </div>
        )}
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// SECTION CONTENT
// ─────────────────────────────────────────────

const S1_ExecutionContext = () => (
  <>
    <P>
      The <strong>Execution Context</strong> is the environment where JavaScript
      code is evaluated and executed. Understanding it deeply is key to
      mastering hoisting, closures, and the <code>this</code> keyword.
    </P>
    <H3>Types of Execution Context</H3>
    <UL
      items={[
        "Global Execution Context (GEC) — Created once when the script starts",
        "Function Execution Context (FEC) — Created every time a function is called",
        "Eval Execution Context — Rarely used, inside eval() calls",
      ]}
    />
    <H3>Two Phases of Execution Context</H3>
    <H4>Phase 1: Memory Creation (Creation Phase)</H4>
    <P>
      Before a single line of your code runs, JS does a full pass through it. It
      sets up memory for all variables and functions.
    </P>
    <UL
      items={[
        "var variables → allocated memory, set to undefined",
        "let/const variables → allocated but NOT initialized (Temporal Dead Zone)",
        "Function declarations → stored in memory in full",
      ]}
    />
    <H4>Phase 2: Code Execution Phase</H4>
    <P>
      Now JS runs the code line by line, assigning real values to variables and
      executing function calls.
    </P>
    <CodeBlock
      code={`// Step-by-step execution context trace
var x = 10;

function add(a, b) {
  var result = a + b;
  return result;
}

var sum = add(3, 7);
console.log(sum);`}
      output={`Memory Phase:
  x → undefined
  add → [entire function stored]
  sum → undefined

Execution Phase:
  x = 10
  add(3, 7) → New FEC created
    a = 3, b = 7
    result = 10
    return 10 → FEC destroyed
  sum = 10
  console.log(10)`}
    />
    <H3>The Call Stack</H3>
    <P>
      The call stack tracks which execution context is currently active. It is a
      LIFO (Last In, First Out) stack.
    </P>
    <CodeBlock
      code={`function c() {
  console.log("C runs");
}
function b() {
  c();
  console.log("B runs");
}
function a() {
  b();
  console.log("A runs");
}
a();`}
      output={`Call Stack trace:
[GEC]
[GEC → a()]
[GEC → a() → b()]
[GEC → a() → b() → c()]
  "C runs"   ← c() pops
  "B runs"   ← b() pops
  "A runs"   ← a() pops
[GEC]        ← eventually pops`}
    />
    <InterviewBox>
      <strong>🎯 Interview Answer:</strong> "Every function call creates a new
      execution context that gets pushed onto the call stack. It has a Memory
      phase (creation phase) where variables are hoisted and a Code phase where
      code runs line by line. When the function returns, its context is popped
      off the stack."
    </InterviewBox>
  </>
);

const S2_Hoisting = () => (
  <>
    <P>
      <strong>Hoisting</strong> is JavaScript's behaviour of moving declarations
      to the top of their scope during the Memory Creation Phase — before code
      executes.
    </P>
    <H3>var Hoisting</H3>
    <CodeBlock
      code={`console.log(name); // undefined (not an error!)
var name = "Alice";
console.log(name); // Alice

// What JS actually does:
var name;          // hoisted to top, set to undefined
console.log(name); // undefined
name = "Alice";    // assignment stays in place
console.log(name); // Alice`}
      output={`undefined
Alice`}
    />
    <H3>let & const — Temporal Dead Zone (TDZ)</H3>
    <P>
      <code>let</code> and <code>const</code> ARE hoisted, but they are placed
      in the <strong>Temporal Dead Zone (TDZ)</strong> — a state where they
      exist in memory but are not accessible.
    </P>
    <CodeBlock
      code={`// Accessing before declaration → ReferenceError
console.log(age); // ❌ ReferenceError: Cannot access 'age' before initialization
let age = 25;
console.log(age); // 25 ✅

// TDZ starts at the top of the block and ends when the declaration is reached
{
  // TDZ starts here for 'score'
  console.log(score); // ❌ TDZ Error
  let score = 100;    // TDZ ends here
  console.log(score); // 100 ✅
}`}
      output={`ReferenceError: Cannot access 'age' before initialization`}
    />
    <H3>Function Hoisting</H3>
    <CodeBlock
      code={`// Function DECLARATION → fully hoisted
greet(); // ✅ Works!
function greet() {
  console.log("Hello!");
}

// Function EXPRESSION → NOT fully hoisted
sayHi(); // ❌ TypeError: sayHi is not a function
var sayHi = function() { console.log("Hi!"); };
// var sayHi is hoisted as undefined, calling undefined() is an error

// Arrow function → also NOT fully hoisted
sayBye(); // ❌ ReferenceError (if let/const) or TypeError (if var)
const sayBye = () => console.log("Bye!");`}
      output={`Hello!
TypeError: sayHi is not a function`}
    />
    <TableComp
      headers={["Declaration Type", "Hoisted?", "Initialized?", "TDZ?"]}
      rows={[
        ["var", "✅ Yes", "✅ undefined", "❌ No"],
        ["let", "✅ Yes", "❌ No", "✅ Yes"],
        ["const", "✅ Yes", "❌ No", "✅ Yes"],
        ["function declaration", "✅ Yes (fully)", "✅ Full body", "❌ No"],
        ["function expression (var)", "✅ Partial", "✅ undefined", "❌ No"],
        ["arrow function (const)", "✅ Yes", "❌ No", "✅ Yes"],
      ]}
    />
    <Warning>
      The most common interview trap: <code>var</code> hoisting produces{" "}
      <code>undefined</code> (no error), but accessing a <code>let</code>/
      <code>const</code> before declaration throws a <code>ReferenceError</code>
      . These are very different outcomes!
    </Warning>
  </>
);

const S3_Closures = () => (
  <>
    <P>
      A <strong>closure</strong> is a function that <em>remembers</em> the
      variables from its outer (lexical) scope even after the outer function has
      finished executing. It's one of the most powerful and interviewed concepts
      in JavaScript.
    </P>
    <H3>Basic Closure</H3>
    <CodeBlock
      code={`function outer() {
  let count = 0; // This lives in outer's scope

  function inner() {
    count++; // inner "closes over" count
    console.log(count);
  }

  return inner; // return the function (not a call)
}

const counter = outer(); // outer() runs, count = 0
counter(); // 1 — count is remembered!
counter(); // 2
counter(); // 3`}
      output={`1
2
3`}
    />
    <H3>Real World Example: Private Variables</H3>
    <CodeBlock
      code={`function createBankAccount(initialBalance) {
  let balance = initialBalance; // private! can't access from outside

  return {
    deposit(amount) {
      balance += amount;
      console.log(\`Deposited $\${amount}. Balance: $\${balance}\`);
    },
    withdraw(amount) {
      if (amount > balance) {
        console.log("Insufficient funds!");
        return;
      }
      balance -= amount;
      console.log(\`Withdrew $\${amount}. Balance: $\${balance}\`);
    },
    getBalance() {
      return balance; // only way to read it
    }
  };
}

const account = createBankAccount(1000);
account.deposit(500);
account.withdraw(200);
console.log(account.getBalance());
console.log(account.balance); // undefined — truly private!`}
      output={`Deposited $500. Balance: $1500
Withdrew $200. Balance: $1300
1300
undefined`}
    />
    <H3>Classic Closure Trap (Interview Favourite!)</H3>
    <CodeBlock
      code={`// ❌ PROBLEM: var doesn't create a new scope per iteration
for (var i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log(i); // prints 3, 3, 3
  }, 100);
}

// ✅ FIX 1: Use let (block-scoped, new binding each iteration)
for (let i = 0; i < 3; i++) {
  setTimeout(function() {
    console.log(i); // prints 0, 1, 2
  }, 100);
}

// ✅ FIX 2: IIFE closure
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(function() {
      console.log(j); // prints 0, 1, 2
    }, 100);
  })(i);
}`}
      output={`3   3   3   (with var)
0   1   2   (with let)
0   1   2   (with IIFE)`}
    />
    <H3>Memoization with Closures</H3>
    <CodeBlock
      code={`function memoize(fn) {
  const cache = {}; // persists due to closure

  return function(n) {
    if (cache[n] !== undefined) {
      console.log(\`Cache hit for \${n}\`);
      return cache[n];
    }
    cache[n] = fn(n);
    return cache[n];
  };
}

const slowSquare = (n) => n * n;
const fastSquare = memoize(slowSquare);

console.log(fastSquare(5)); // computed: 25
console.log(fastSquare(5)); // Cache hit: 25
console.log(fastSquare(6)); // computed: 36`}
      output={`25
Cache hit for 5
25
36`}
    />
    <InterviewBox>
      <strong>🎯 Definition to memorise:</strong> "A closure is the combination
      of a function and the lexical environment in which it was declared. It
      allows a function to access variables from its outer scope even after the
      outer function has returned."
    </InterviewBox>
  </>
);

const S4_Scope = () => (
  <>
    <H3>Lexical Environment</H3>
    <P>
      Every execution context has a <strong>Lexical Environment</strong> — a
      structure that holds variables and a reference to the parent's lexical
      environment. This chain of references is what makes closures possible.
    </P>
    <CodeBlock
      code={`const globalVar = "global";

function outer() {
  const outerVar = "outer";

  function inner() {
    const innerVar = "inner";
    // inner can see: innerVar, outerVar, globalVar
    console.log(innerVar);  // own scope
    console.log(outerVar);  // outer scope
    console.log(globalVar); // global scope
  }

  inner();
}
outer();`}
      output={`inner
outer
global`}
    />
    <H3>Scope Chain</H3>
    <P>
      When JS can't find a variable in the current scope, it looks up the{" "}
      <strong>scope chain</strong> — the chain of lexical environments — until
      it reaches the global scope or throws a ReferenceError.
    </P>
    <CodeBlock
      code={`let x = "global x";

function first() {
  let y = "first y";

  function second() {
    let z = "second z";
    console.log(z); // found in own scope
    console.log(y); // found in first()'s scope
    console.log(x); // found in global scope
    // console.log(w); // ❌ ReferenceError — not in any scope
  }
  second();
}
first();`}
      output={`second z
first y
global x`}
    />
    <Tip>
      Scope is determined at <strong>write time</strong> (lexical/static), NOT
      at call time. This is called "lexical scoping". Where you write the
      function determines what it can access — not where you call it from.
    </Tip>
    <H3>IIFE — Immediately Invoked Function Expression</H3>
    <CodeBlock
      code={`// Wraps code in a private scope — no global pollution
(function() {
  const privateVar = "I'm private";
  console.log(privateVar); // works inside
})();

// console.log(privateVar); ❌ ReferenceError — not accessible outside

// Modern equivalent: use a block with let/const
{
  const alsoPrivate = "block scoped";
  console.log(alsoPrivate);
}
// console.log(alsoPrivate); ❌ ReferenceError`}
      output={`I'm private
block scoped`}
    />
  </>
);

const S5_This = () => (
  <>
    <P>
      <code>this</code> is one of JavaScript's most confusing features. Its
      value depends entirely on <strong>how</strong> a function is called, not
      where it's defined (except for arrow functions).
    </P>
    <H3>1. Global Context</H3>
    <CodeBlock
      code={`// In browser (non-strict mode)
console.log(this); // Window object

// In strict mode
"use strict";
console.log(this); // undefined (inside functions)

// Node.js global
console.log(this); // {} (module.exports)`}
      output={`Window { ... }    (browser)
{}                 (Node.js module)`}
    />
    <H3>2. Regular Function Context</H3>
    <CodeBlock
      code={`function showThis() {
  console.log(this);
}
showThis(); // Window (or undefined in strict mode)

// Method call — 'this' = the object before the dot
const obj = {
  name: "Alice",
  greet() {
    console.log(this.name); // "Alice" ✅
  }
};
obj.greet(); // this = obj

// Losing 'this' (common bug!)
const greetFn = obj.greet;
greetFn(); // undefined ❌ — 'this' is now global/undefined`}
      output={`Window { ... }
Alice
undefined`}
    />
    <H3>3. Arrow Functions — No Own 'this'</H3>
    <CodeBlock
      code={`const person = {
  name: "Bob",
  greetRegular: function() {
    console.log("Regular:", this.name); // "Bob" ✅
  },
  greetArrow: () => {
    console.log("Arrow:", this.name); // undefined ❌
    // Arrow inherits 'this' from surrounding scope (global)
  },
  greetWithTimer() {
    // Problem with regular function in callback
    setTimeout(function() {
      console.log(this.name); // undefined ❌ 'this' lost
    }, 100);

    // Solution: arrow function captures correct 'this'
    setTimeout(() => {
      console.log(this.name); // "Bob" ✅
    }, 100);
  }
};

person.greetRegular();
person.greetArrow();
person.greetWithTimer();`}
      output={`Regular: Bob
Arrow: undefined
undefined
Bob`}
    />
    <H3>4. Constructor Function Context</H3>
    <CodeBlock
      code={`function Car(brand, year) {
  this.brand = brand;
  this.year = year;
  this.describe = function() {
    return \`\${this.year} \${this.brand}\`;
  };
}

const myCar = new Car("Toyota", 2024);
console.log(myCar.describe()); // "2024 Toyota"
// 'new' keyword creates a new object and 'this' = that new object`}
      output={`2024 Toyota`}
    />
    <Warning>
      Never use arrow functions as object methods if you need <code>this</code>{" "}
      to refer to the object. Arrow functions capture <code>this</code> from the
      surrounding lexical scope — they don't have their own.
    </Warning>
  </>
);

const S6_CallApplyBind = () => (
  <>
    <P>
      <code>call</code>, <code>apply</code>, and <code>bind</code> are methods
      on every function that let you explicitly set what <code>this</code>{" "}
      should be when the function runs.
    </P>
    <H3>call()</H3>
    <P>
      Calls the function immediately with a specified <code>this</code> and
      arguments passed individually.
    </P>
    <CodeBlock
      code={`function introduce(city, country) {
  console.log(\`I'm \${this.name}, from \${city}, \${country}\`);
}

const person1 = { name: "Alice" };
const person2 = { name: "Bob" };

introduce.call(person1, "Paris", "France");
introduce.call(person2, "Tokyo", "Japan");`}
      output={`I'm Alice, from Paris, France
I'm Bob, from Tokyo, Japan`}
    />
    <H3>apply()</H3>
    <P>
      Same as <code>call</code>, but arguments are passed as an{" "}
      <strong>array</strong>.
    </P>
    <CodeBlock
      code={`function sum(a, b, c) {
  return \`\${this.label}: \${a + b + c}\`;
}

const context = { label: "Total" };
const nums = [10, 20, 30];

console.log(sum.apply(context, nums));
// Same as: sum.call(context, 10, 20, 30)

// Classic use: spread an array into Math.max
const scores = [88, 95, 67, 100, 72];
console.log(Math.max.apply(null, scores)); // 100
// Modern way: Math.max(...scores)`}
      output={`Total: 60
100`}
    />
    <H3>bind()</H3>
    <P>
      Returns a <strong>new function</strong> with <code>this</code> permanently
      bound. Doesn't call immediately — used when you need to pass the function
      for later use.
    </P>
    <CodeBlock
      code={`const user = {
  firstName: "Alice",
  greet() {
    return "Hello, " + this.firstName;
  }
};

// Detached — 'this' is lost
const detached = user.greet;
console.log(detached()); // TypeError or undefined

// Bound — 'this' is locked to 'user'
const boundGreet = user.greet.bind(user);
console.log(boundGreet()); // "Hello, Alice"

// Partial application with bind
function multiply(a, b) {
  return a * b;
}
const double = multiply.bind(null, 2); // 'a' is always 2
console.log(double(5));  // 10
console.log(double(9));  // 18`}
      output={`undefined
Hello, Alice
10
18`}
    />
    <TableComp
      headers={["Method", "Calls immediately?", "Args format", "Returns"]}
      rows={[
        ["call(ctx, a, b)", "✅ Yes", "Individual", "Function result"],
        ["apply(ctx, [a, b])", "✅ Yes", "Array", "Function result"],
        [
          "bind(ctx, a, b)",
          "❌ No",
          "Individual (partial)",
          "New bound function",
        ],
      ]}
    />
  </>
);

const S7_Prototype = () => (
  <>
    <P>
      JavaScript uses <strong>prototypal inheritance</strong>. Every object has
      a hidden property called <code>[[Prototype]]</code> (accessible via{" "}
      <code>__proto__</code> or <code>Object.getPrototypeOf()</code>). When you
      access a property, JS walks up the prototype chain until it finds it or
      reaches <code>null</code>.
    </P>
    <H3>The Prototype Chain</H3>
    <CodeBlock
      code={`const animal = {
  breathe() {
    console.log(\`\${this.name} breathes\`);
  }
};

const dog = Object.create(animal); // dog's prototype = animal
dog.name = "Rex";
dog.bark = function() {
  console.log(\`\${this.name} barks!\`);
};

dog.bark();    // own method
dog.breathe(); // inherited from animal!

console.log(dog.hasOwnProperty("name"));    // true
console.log(dog.hasOwnProperty("breathe")); // false — inherited`}
      output={`Rex barks!
Rex breathes
true
false`}
    />
    <H3>Constructor Function + prototype</H3>
    <CodeBlock
      code={`function Person(name, age) {
  this.name = name;
  this.age = age;
}

// Add method to prototype (shared by all instances)
Person.prototype.greet = function() {
  return \`Hi, I'm \${this.name}, age \${this.age}\`;
};

const p1 = new Person("Alice", 30);
const p2 = new Person("Bob", 25);

console.log(p1.greet()); // Hi, I'm Alice, age 30
console.log(p2.greet()); // Hi, I'm Bob, age 25

// Both share the SAME greet function — memory efficient!
console.log(p1.greet === p2.greet); // true`}
      output={`Hi, I'm Alice, age 30
Hi, I'm Bob, age 25
true`}
    />
    <H3>The Full Prototype Chain</H3>
    <CodeBlock
      code={`// Every object ultimately inherits from Object.prototype
const arr = [1, 2, 3];

// arr --> Array.prototype --> Object.prototype --> null

console.log(arr.__proto__ === Array.prototype);         // true
console.log(arr.__proto__.__proto__ === Object.prototype); // true
console.log(arr.__proto__.__proto__.__proto__);          // null

// That's why arrays have .toString(), .hasOwnProperty() etc.
console.log(arr.toString()); // "1,2,3" (from Object.prototype)`}
      output={`true
true
null
1,2,3`}
    />
    <Tip>
      Never modify <code>Object.prototype</code>. Adding properties there
      affects EVERY object in your entire codebase — a catastrophic anti-pattern
      known as "prototype pollution".
    </Tip>
  </>
);

const S8_OOP = () => (
  <>
    <P>
      ES6 introduced the <code>class</code> syntax — syntactic sugar over
      prototype-based inheritance. It makes OOP patterns much cleaner to write.
    </P>
    <H3>Classes & Constructor</H3>
    <CodeBlock
      code={`class Animal {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }

  speak() {
    return \`\${this.name} says \${this.sound}!\`;
  }

  toString() {
    return \`Animal(\${this.name})\`;
  }
}

const cat = new Animal("Cat", "Meow");
const dog = new Animal("Dog", "Woof");

console.log(cat.speak()); // Cat says Meow!
console.log(dog.speak()); // Dog says Woof!`}
      output={`Cat says Meow!
Dog says Woof!`}
    />
    <H3>Inheritance with extends</H3>
    <CodeBlock
      code={`class Vehicle {
  constructor(brand, speed) {
    this.brand = brand;
    this.speed = speed;
  }

  describe() {
    return \`\${this.brand} at \${this.speed}km/h\`;
  }
}

class Car extends Vehicle {
  constructor(brand, speed, doors) {
    super(brand, speed); // MUST call super first!
    this.doors = doors;
  }

  describe() {
    // Override parent method + use super
    return \`Car: \${super.describe()}, \${this.doors} doors\`;
  }
}

class Motorcycle extends Vehicle {
  describe() {
    return \`Bike: \${super.describe()}, 2 wheels\`;
  }
}

const myCar = new Car("Toyota", 120, 4);
const myBike = new Motorcycle("Honda", 150);

console.log(myCar.describe());
console.log(myBike.describe());
console.log(myCar instanceof Car);     // true
console.log(myCar instanceof Vehicle); // true`}
      output={`Car: Toyota at 120km/h, 4 doors
Bike: Honda at 150km/h, 2 wheels
true
true`}
    />
    <H3>Encapsulation — Private Fields (#)</H3>
    <CodeBlock
      code={`class BankAccount {
  #balance; // private field — cannot be accessed outside
  #owner;

  constructor(owner, initialBalance) {
    this.#owner = owner;
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("Amount must be positive");
    this.#balance += amount;
    return this;  // for chaining
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
    return this;
  }

  get balance() {
    return this.#balance; // getter — read-only access
  }

  get info() {
    return \`\${this.#owner}: $\${this.#balance}\`;
  }
}

const acc = new BankAccount("Alice", 500);
acc.deposit(200).withdraw(100); // chaining!
console.log(acc.balance); // 600
console.log(acc.info);    // Alice: $600
// acc.#balance ❌ SyntaxError: private field`}
      output={`600
Alice: $600`}
    />
    <H3>Polymorphism</H3>
    <CodeBlock
      code={`class Shape {
  area() {
    return 0; // base implementation
  }
  toString() {
    return \`Shape with area \${this.area().toFixed(2)}\`;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  area() { return Math.PI * this.radius ** 2; }
}

class Rectangle extends Shape {
  constructor(w, h) {
    super();
    this.width = w; this.height = h;
  }
  area() { return this.width * this.height; }
}

const shapes = [new Circle(5), new Rectangle(4, 6)];
shapes.forEach(s => console.log(s.toString()));
// Each shape calculates area differently — polymorphism!`}
      output={`Shape with area 78.54
Shape with area 24.00`}
    />
    <H3>Static Methods & Properties</H3>
    <CodeBlock
      code={`class MathHelper {
  static PI = 3.14159;

  static circleArea(r) {
    return MathHelper.PI * r * r;
  }

  static add(a, b) { return a + b; }
}

// Call on the class, NOT an instance
console.log(MathHelper.circleArea(5)); // 78.53975
console.log(MathHelper.add(3, 4));     // 7
// new MathHelper().add() ❌ TypeError`}
      output={`78.53975
7`}
    />
  </>
);

const S9_DOM = () => (
  <>
    <P>
      The <strong>DOM (Document Object Model)</strong> is a tree-like
      representation of your HTML page. JavaScript can use it to read, modify,
      add, or remove any element on the page.
    </P>
    <H3>DOM Tree Structure</H3>
    <CodeBlock
      code={`/* HTML structure:
<html>
  <head><title>Page</title></head>
  <body>
    <div id="app">
      <h1 class="title">Hello</h1>
      <p>World</p>
    </div>
  </body>
</html>

DOM Tree:
Document
  └── html (Element)
        ├── head
        │     └── title → "Page"
        └── body
              └── div#app
                    ├── h1.title → "Hello"
                    └── p → "World"
*/`}
    />
    <H3>Selecting Elements</H3>
    <CodeBlock
      code={`// Single element selectors
const byId    = document.getElementById("app");
const byQuery = document.querySelector(".title");    // first match
const byQuery2 = document.querySelector("#app > p"); // CSS selectors!

// Multiple element selectors
const allPs    = document.querySelectorAll("p");     // NodeList
const allDivs  = document.getElementsByClassName("card");
const allH2s   = document.getElementsByTagName("h2");

// Traversal
const parent   = element.parentElement;
const children = element.children;           // HTMLCollection
const first    = element.firstElementChild;
const next     = element.nextElementSibling;`}
    />
    <H3>Manipulating Content</H3>
    <CodeBlock
      code={`const el = document.querySelector("#title");

// Text content (safe — no HTML parsing)
el.textContent = "New Title";

// Inner HTML (parses HTML — use carefully!)
el.innerHTML = "<strong>Bold Title</strong>";

// Attributes
el.setAttribute("data-id", "42");
console.log(el.getAttribute("data-id")); // "42"
el.removeAttribute("data-id");

// classList — best practice for toggling styles
el.classList.add("active");
el.classList.remove("hidden");
el.classList.toggle("dark-mode");
el.classList.contains("active"); // true/false`}
    />
    <H3>Styling Elements</H3>
    <CodeBlock
      code={`const box = document.querySelector(".box");

// Inline styles
box.style.backgroundColor = "blue";
box.style.fontSize = "20px";
box.style.transform = "rotate(45deg)";

// Better: toggle CSS classes
box.classList.add("highlighted");
// .highlighted { background: blue; font-size: 20px; }

// Read computed styles
const styles = window.getComputedStyle(box);
console.log(styles.color); // rgb(0, 0, 0)`}
    />
    <H3>Creating & Removing Elements</H3>
    <CodeBlock
      code={`// Create
const newEl = document.createElement("div");
newEl.textContent = "I was created by JS!";
newEl.classList.add("card");

// Add to DOM
document.body.appendChild(newEl);              // end of body
document.body.prepend(newEl);                  // start of body
parent.insertBefore(newEl, existingChild);     // before a sibling

// Modern insertAdjacentHTML
parent.insertAdjacentHTML("beforeend", "<p>Fast inject</p>");

// Remove
newEl.remove();                       // modern way
parent.removeChild(existingChild);    // older way

// Clone
const clone = newEl.cloneNode(true); // true = deep clone`}
    />
    <Note>
      Prefer <code>textContent</code> over <code>innerHTML</code> when inserting
      plain text. Using <code>innerHTML</code> with user-provided data can cause
      XSS (Cross-Site Scripting) attacks.
    </Note>
    <DomMiniApp />
  </>
);

const S10_Events = () => (
  <>
    <H3>Adding Event Listeners</H3>
    <CodeBlock
      code={`const btn = document.querySelector("#myBtn");

// Modern way (preferred)
btn.addEventListener("click", function(event) {
  console.log("Clicked!", event.target);
});

// Arrow function
btn.addEventListener("click", (e) => {
  console.log("X:", e.clientX, "Y:", e.clientY);
});

// Remove listener (needs same function reference)
function handleClick() { console.log("click"); }
btn.addEventListener("click", handleClick);
btn.removeEventListener("click", handleClick); // removed`}
    />
    <H3>Common Event Types</H3>
    <TableComp
      headers={["Category", "Events"]}
      rows={[
        [
          "Mouse",
          "click, dblclick, mouseenter, mouseleave, mousemove, contextmenu",
        ],
        ["Keyboard", "keydown, keyup, keypress"],
        ["Form", "submit, change, input, focus, blur, reset"],
        ["Window", "load, DOMContentLoaded, resize, scroll, beforeunload"],
        ["Touch", "touchstart, touchend, touchmove"],
      ]}
    />
    <H3>Event Bubbling & Capturing</H3>
    <CodeBlock
      code={`/* When you click a button inside a div inside body:
   
   CAPTURING phase (top → down):
   document → body → div → button
   
   Target phase:
   button (the actual clicked element)
   
   BUBBLING phase (bottom → up):
   button → div → body → document
*/

// Bubbling (default — 3rd arg = false)
document.querySelector("#parent").addEventListener("click", () => {
  console.log("Parent clicked"); // fires even if child clicked!
});

document.querySelector("#child").addEventListener("click", (e) => {
  console.log("Child clicked");
  e.stopPropagation(); // stops bubbling up!
});

// Capturing (3rd arg = true or { capture: true })
document.querySelector("#parent").addEventListener("click", () => {
  console.log("Captured at parent");
}, true);`}
      output={`(clicking child without stopPropagation):
Child clicked
Parent clicked

(clicking child with stopPropagation):
Child clicked`}
    />
    <H3>Event Delegation — Important Pattern!</H3>
    <P>
      Instead of adding listeners to each child element, add ONE listener to the
      parent and use <code>event.target</code> to identify which child was
      clicked. Hugely efficient for dynamic lists.
    </P>
    <CodeBlock
      code={`// ❌ Inefficient: listener on every button
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", handleClick);
});

// ✅ Efficient: ONE listener on the parent
document.querySelector("#button-list").addEventListener("click", (e) => {
  if (e.target.matches(".btn")) {
    console.log("Button clicked:", e.target.textContent);
  }
  if (e.target.matches(".delete-btn")) {
    e.target.closest(".list-item").remove();
  }
});

// This also works for dynamically added elements!
// New .btn elements added later will automatically work.`}
    />
    <H3>The Event Object</H3>
    <CodeBlock
      code={`document.addEventListener("keydown", (event) => {
  console.log(event.key);         // "a", "Enter", "ArrowUp"
  console.log(event.code);        // "KeyA", "Enter"
  console.log(event.ctrlKey);     // boolean
  console.log(event.shiftKey);    // boolean
  event.preventDefault();         // stop default browser action
});

document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault(); // stop page reload!
  // handle form data manually
});`}
    />
    <Tip>
      Event delegation is essential for performance. If you have a list with
      1,000 items, one delegated listener is far more efficient than 1,000
      individual listeners. It also automatically handles dynamically added
      items.
    </Tip>
  </>
);

const S11_BOM = () => (
  <>
    <P>
      The <strong>Browser Object Model (BOM)</strong> lets JavaScript interact
      with the browser itself — the window, URL, history, screen, and more.
    </P>
    <H3>The window Object</H3>
    <CodeBlock
      code={`// window is the global object in browsers
console.log(window.innerWidth);  // viewport width
console.log(window.innerHeight); // viewport height

// All globals are on window
var x = 10;
console.log(window.x); // 10

// Dialogs
window.alert("Hello!");
const answer = window.confirm("Are you sure?"); // true/false
const input  = window.prompt("Enter your name:"); // string or null

// Timers
const id = setTimeout(() => console.log("Later!"), 2000);
clearTimeout(id); // cancel it

const intervalId = setInterval(() => console.log("Tick"), 1000);
clearInterval(intervalId); // stop it`}
    />
    <H3>window.location</H3>
    <CodeBlock
      code={`// Current URL info
console.log(location.href);     // "https://example.com/page?id=1"
console.log(location.hostname); // "example.com"
console.log(location.pathname); // "/page"
console.log(location.search);   // "?id=1"
console.log(location.hash);     // "#section"

// Navigation
location.href = "https://google.com"; // redirect
location.reload();  // refresh page
location.replace("https://google.com"); // redirect, no history`}
    />
    <H3>window.history</H3>
    <CodeBlock
      code={`history.back();        // go back one page
history.forward();     // go forward one page
history.go(-2);        // go back 2 pages

// Push state without page reload (SPA navigation)
history.pushState({ page: 2 }, "Title", "/page2");
history.replaceState({ page: 2 }, "Title", "/page2");`}
    />
    <H3>window.navigator</H3>
    <CodeBlock
      code={`console.log(navigator.userAgent);   // browser info string
console.log(navigator.language);    // "en-US"
console.log(navigator.onLine);      // true/false

// Geolocation
navigator.geolocation.getCurrentPosition(
  (pos) => {
    console.log(pos.coords.latitude, pos.coords.longitude);
  },
  (err) => console.log("Error:", err.message)
);

// Clipboard
navigator.clipboard.writeText("Copied text!")
  .then(() => console.log("Copied!"));`}
    />
  </>
);

const S12_Async = () => (
  <>
    <P>
      JavaScript is <strong>single-threaded</strong> — it can only do one thing
      at a time. Async programming allows long operations (API calls, timers,
      file reads) to happen in the background without blocking the rest of the
      code.
    </P>
    <H3>1. Callbacks (Old Way)</H3>
    <CodeBlock
      code={`function fetchData(callback) {
  setTimeout(() => {
    const data = { user: "Alice", score: 95 };
    callback(null, data); // error-first convention
  }, 1000);
}

fetchData((error, data) => {
  if (error) {
    console.log("Error:", error);
    return;
  }
  console.log("Got:", data.user);
});
console.log("This runs first!"); // synchronous`}
      output={`This runs first!
(after 1 second)
Got: Alice`}
    />
    <Warning>
      <strong>Callback Hell</strong> — nesting many callbacks creates deeply
      indented, unreadable code. This is why Promises were introduced.
    </Warning>
    <H3>2. Promises</H3>
    <P>
      A <strong>Promise</strong> represents a value that will be available in
      the future. It has three states: <Badge color="amber">pending</Badge>{" "}
      <Badge color="green">fulfilled</Badge> <Badge color="red">rejected</Badge>
    </P>
    <CodeBlock
      code={`function fetchUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 0) {
        resolve({ id, name: "Alice" }); // success
      } else {
        reject(new Error("Invalid ID")); // failure
      }
    }, 1000);
  });
}

// Consuming the promise
fetchUser(1)
  .then(user => {
    console.log("User:", user.name); // success handler
    return user.name.toUpperCase();  // chaining!
  })
  .then(upper => console.log("Upper:", upper))
  .catch(err => console.log("Error:", err.message)) // error handler
  .finally(() => console.log("Always runs")); // cleanup`}
      output={`(after 1 second)
User: Alice
Upper: ALICE
Always runs`}
    />
    <H3>Promise Chaining</H3>
    <CodeBlock
      code={`// Each .then() returns a new Promise
fetch("/api/users")
  .then(response => response.json())     // parse JSON
  .then(users => users.filter(u => u.active)) // filter
  .then(active => active.map(u => u.name))    // map
  .then(names => console.log(names))
  .catch(err => console.error("Failed:", err));

// Promise.all — run multiple in parallel
Promise.all([
  fetch("/api/users").then(r => r.json()),
  fetch("/api/posts").then(r => r.json()),
]).then(([users, posts]) => {
  console.log(users.length, posts.length);
});

// Promise.race — first one wins
Promise.race([slowRequest(), fastRequest()])
  .then(result => console.log("Winner:", result));`}
    />
    <H3>3. Async / Await (Modern — Preferred)</H3>
    <P>
      <code>async/await</code> is syntactic sugar over Promises. It makes async
      code look and behave like synchronous code — much more readable.
    </P>
    <CodeBlock
      code={`// Every async function returns a Promise automatically
async function getUser(id) {
  const response = await fetch(\`/api/users/\${id}\`);
  const user = await response.json();
  return user; // this is wrapped in a Promise
}

// Error handling with try/catch
async function loadDashboard() {
  try {
    const user = await getUser(1);
    const posts = await fetch(\`/api/posts?userId=\${user.id}\`);
    const data = await posts.json();

    console.log(\`\${user.name} has \${data.length} posts\`);
  } catch (error) {
    console.error("Failed to load:", error.message);
  } finally {
    console.log("Loading complete");
  }
}

// Parallel with async/await
async function loadAll() {
  const [users, posts] = await Promise.all([
    fetch("/api/users").then(r => r.json()),
    fetch("/api/posts").then(r => r.json()),
  ]);
  return { users, posts };
}

loadDashboard();`}
      output={`Alice has 5 posts
Loading complete`}
    />
    <InterviewBox>
      <strong>🎯 Key Point:</strong> <code>await</code> pauses only the current{" "}
      <code>async</code> function — it does NOT block the main thread or the
      event loop. While waiting, other code continues to run.
    </InterviewBox>
  </>
);

const S13_EventLoop = () => (
  <>
    <P>
      The <strong>Event Loop</strong> is the mechanism that allows JavaScript to
      be non-blocking despite being single-threaded. This is an advanced concept
      that explains everything about async JS.
    </P>
    <H3>The Components</H3>
    <UL
      items={[
        "Call Stack — where your synchronous code executes (one at a time)",
        "Web APIs — browser handles async ops (setTimeout, fetch, DOM events)",
        "Callback Queue (Macrotask Queue) — setTimeout, setInterval callbacks wait here",
        "Microtask Queue — Promise .then(), async/await, queueMicrotask()",
        "Event Loop — checks: if stack empty → run ALL microtasks → run one macrotask → repeat",
      ]}
    />
    <H3>Microtasks vs Macrotasks</H3>
    <CodeBlock
      code={`console.log("1: Sync start");

setTimeout(() => console.log("4: setTimeout (macrotask)"), 0);

Promise.resolve().then(() => console.log("3: Promise .then (microtask)"));

console.log("2: Sync end");

// Order of execution:
// 1. All sync code runs first (1, 2)
// 2. ALL microtasks run (Promise)
// 3. ONE macrotask runs (setTimeout)
// 4. All microtasks again
// 5. Next macrotask... repeat`}
      output={`1: Sync start
2: Sync end
3: Promise .then (microtask)
4: setTimeout (macrotask)`}
    />
    <H3>Deep Example</H3>
    <CodeBlock
      code={`console.log("Script start");              // 1

setTimeout(() => {
  console.log("setTimeout 1");              // 6
}, 0);

Promise.resolve()
  .then(() => {
    console.log("Promise 1");               // 3
    return Promise.resolve();
  })
  .then(() => console.log("Promise 2"));    // 4

setTimeout(() => {
  console.log("setTimeout 2");              // 7
}, 0);

Promise.resolve().then(() => console.log("Promise 3")); // 5 wait no, 3 is P1

console.log("Script end");                 // 2`}
      output={`Script start
Script end
Promise 1
Promise 3
Promise 2
setTimeout 1
setTimeout 2`}
    />
    <Warning>
      Microtasks (Promises) always run <strong>before</strong> macrotasks
      (setTimeout/setInterval). A Promise resolving inside a setTimeout will
      still run before the next setTimeout.
    </Warning>
    <Tip>
      This is why <code>async/await</code> code doesn't block the UI — it yields
      to the event loop, letting other code (mouse events, rendering) run in
      between.
    </Tip>
  </>
);

const S14_Errors = () => (
  <>
    <H3>try / catch / finally</H3>
    <CodeBlock
      code={`function parseUserData(jsonString) {
  try {
    const data = JSON.parse(jsonString); // might throw
    if (!data.name) throw new Error("Name is required");
    return data;
  } catch (error) {
    console.error("Parse failed:", error.message);
    return null;
  } finally {
    console.log("parseUserData() called"); // always runs
  }
}

parseUserData('{"name": "Alice"}'); // success
parseUserData("invalid json");      // catch fires
parseUserData('{"age": 25}');       // manual throw`}
      output={`parseUserData() called
parseUserData() called
Parse failed: Unexpected token i...
parseUserData() called
Parse failed: Name is required`}
    />
    <H3>Error Types</H3>
    <CodeBlock
      code={`// SyntaxError — invalid code
// JSON.parse("bad"); → SyntaxError

// ReferenceError — using undefined variable
// console.log(undeclared); → ReferenceError

// TypeError — wrong type operation
// null.property; → TypeError
// undefined(); → TypeError

// RangeError — out of range
// new Array(-1); → RangeError

// Catching specific errors
try {
  const result = riskyOperation();
} catch (e) {
  if (e instanceof TypeError) {
    console.log("Type issue:", e.message);
  } else if (e instanceof RangeError) {
    console.log("Range issue:", e.message);
  } else {
    throw e; // re-throw unknown errors!
  }
}`}
    />
    <H3>Custom Error Classes</H3>
    <CodeBlock
      code={`class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

class NetworkError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "NetworkError";
    this.statusCode = statusCode;
  }
}

function validateAge(age) {
  if (typeof age !== "number") {
    throw new ValidationError("Age must be a number", "age");
  }
  if (age < 0 || age > 150) {
    throw new ValidationError("Age out of range", "age");
  }
  return true;
}

try {
  validateAge("twenty");
} catch (e) {
  if (e instanceof ValidationError) {
    console.log(\`\${e.name} on field "\${e.field}": \${e.message}\`);
  }
}`}
      output={`ValidationError on field "age": Age must be a number`}
    />
    <H3>Async Error Handling</H3>
    <CodeBlock
      code={`// Promise .catch()
fetch("/api/data")
  .then(r => r.json())
  .catch(err => console.log("Network error:", err));

// async/await try-catch (preferred)
async function loadData() {
  try {
    const res = await fetch("/api/data");
    if (!res.ok) {
      throw new NetworkError("Request failed", res.status);
    }
    return await res.json();
  } catch (err) {
    if (err instanceof NetworkError) {
      console.log(\`HTTP \${err.statusCode}: \${err.message}\`);
    } else {
      console.log("Unexpected:", err.message);
    }
  }
}`}
    />
  </>
);

const S15_Fetch = () => (
  <>
    <P>
      The <strong>Fetch API</strong> is the modern, native way to make HTTP
      requests in the browser. It returns a Promise, so it works perfectly with
      async/await.
    </P>
    <H3>GET Request</H3>
    <CodeBlock
      code={`async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error(\`HTTP error! Status: \${response.status}\`);
    }

    const users = await response.json(); // parse JSON body
    console.log("Users:", users.length);
    users.forEach(u => console.log(u.name));
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}

getUsers();`}
      output={`Users: 10
Leanne Graham
Ervin Howell
Clementine Bauch
...`}
    />
    <H3>POST Request</H3>
    <CodeBlock
      code={`async function createPost(title, body, userId) {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer my-token"
    },
    body: JSON.stringify({ title, body, userId })
  });

  if (!response.ok) throw new Error("Failed to create post");
  const newPost = await response.json();
  console.log("Created:", newPost.id, newPost.title);
  return newPost;
}

createPost("Hello World", "My first post", 1);`}
      output={`Created: 101 Hello World`}
    />
    <H3>Response Object</H3>
    <CodeBlock
      code={`const res = await fetch("/api/data");

// Status
console.log(res.status);      // 200, 404, 500, etc.
console.log(res.statusText);  // "OK", "Not Found"
console.log(res.ok);          // true if 200-299

// Headers
console.log(res.headers.get("Content-Type")); // "application/json"

// Body (can only be read ONCE)
const json = await res.json();     // parse as JSON
// const text = await res.text();  // parse as text
// const blob = await res.blob();  // parse as binary (images)`}
    />
    <H3>Reusable Fetch Wrapper</H3>
    <CodeBlock
      code={`async function apiCall(url, options = {}) {
  const defaults = {
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
  };

  const config = {
    ...defaults,
    ...options,
    headers: { ...defaults.headers, ...options.headers },
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || \`HTTP \${response.status}\`);
  }

  return response.json();
}

// Clean usage
const users = await apiCall("/api/users");
const post  = await apiCall("/api/posts", {
  method: "POST",
  body: JSON.stringify({ title: "New Post" })
});`}
    />
    <FetchMiniApp />
  </>
);

const S16_Storage = () => (
  <>
    <P>
      The browser provides two simple key-value storage systems:{" "}
      <code>localStorage</code> and <code>sessionStorage</code>. Both store
      strings only and are synchronous.
    </P>
    <TableComp
      headers={["Feature", "localStorage", "sessionStorage"]}
      rows={[
        ["Persistence", "Forever (until cleared)", "Until tab/window closes"],
        ["Scope", "All tabs of same origin", "Only current tab"],
        ["Capacity", "~5MB", "~5MB"],
        ["Type", "String only", "String only"],
      ]}
    />
    <H3>localStorage API</H3>
    <CodeBlock
      code={`// Store (always stringify objects/arrays!)
localStorage.setItem("username", "Alice");
localStorage.setItem("theme", "dark");
localStorage.setItem("user", JSON.stringify({ name: "Alice", age: 30 }));

// Read
const name  = localStorage.getItem("username"); // "Alice"
const theme = localStorage.getItem("theme");    // "dark"
const user  = JSON.parse(localStorage.getItem("user")); // object

// Remove
localStorage.removeItem("theme");

// Clear all
localStorage.clear();

// Check all keys
console.log(localStorage.length); // 2
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  console.log(key, localStorage.getItem(key));
}`}
    />
    <H3>Real-World: Persisting User Preferences</H3>
    <CodeBlock
      code={`// Save theme preference
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

// Load on startup
function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  setTheme(savedTheme);
}

loadTheme(); // call when page loads

// Cart example
function addToCart(product) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}

addToCart({ id: 1, name: "Laptop", price: 999 });`}
    />
    <Warning>
      Never store sensitive data (passwords, tokens) in localStorage — it's
      accessible by any JavaScript on the page (XSS attacks). Use httpOnly
      cookies for auth tokens.
    </Warning>
  </>
);

const S17_ES6 = () => (
  <>
    <H3>Destructuring</H3>
    <CodeBlock
      code={`// Object destructuring
const user = { name: "Alice", age: 30, role: "admin", city: "NY" };
const { name, age, role: userRole = "user", ...rest } = user;
console.log(name, age, userRole); // Alice 30 admin
console.log(rest); // { city: "NY" }

// Array destructuring
const [first, , third, fourth = 99] = [10, 20, 30];
console.log(first, third, fourth); // 10 30 99

// Nested
const { address: { city, zip = "0000" } = {} } = { address: { city: "LA" } };
console.log(city); // LA

// Function parameter destructuring
function display({ name, score = 0 }) {
  console.log(\`\${name}: \${score}\`);
}
display({ name: "Bob", score: 95 }); // Bob: 95`}
      output={`Alice 30 admin
{ city: "NY" }
10 30 99
LA
Bob: 95`}
    />
    <H3>Spread & Rest Operators</H3>
    <CodeBlock
      code={`// Spread: expand iterables
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2]; // [1,2,3,4,5,6]

const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 }; // { a:1, b:3, c:4 } — b overridden

// Spread in function calls
const nums = [3, 1, 4, 1, 5];
console.log(Math.max(...nums)); // 5

// Rest: collect remaining into array
function logger(level, ...messages) {
  messages.forEach(m => console.log(\`[\${level}] \${m}\`));
}
logger("INFO", "App started", "User logged in", "Data loaded");`}
      output={`5
[INFO] App started
[INFO] User logged in
[INFO] Data loaded`}
    />
    <H3>Template Literals (Advanced)</H3>
    <CodeBlock
      code={`// Tagged template literals
function highlight(strings, ...values) {
  return strings.reduce((result, str, i) => {
    const value = values[i] !== undefined
      ? \`<strong>\${values[i]}</strong>\`
      : "";
    return result + str + value;
  }, "");
}

const name = "Alice";
const score = 98;
const html = highlight\`Student \${name} scored \${score} points!\`;
console.log(html);
// Student <strong>Alice</strong> scored <strong>98</strong> points!`}
      output={`Student <strong>Alice</strong> scored <strong>98</strong> points!`}
    />
    <H3>Modules (ES Modules)</H3>
    <CodeBlock
      code={`// math.js — named exports
export const PI = 3.14159;
export function add(a, b) { return a + b; }
export function multiply(a, b) { return a * b; }

// user.js — default export
export default class User {
  constructor(name) { this.name = name; }
  greet() { return \`Hello, \${this.name}!\`; }
}

// main.js — importing
import User from "./user.js";               // default import
import { add, PI } from "./math.js";         // named imports
import { multiply as mult } from "./math.js"; // rename
import * as Math from "./math.js";            // all as namespace

const user = new User("Alice");
console.log(user.greet());         // Hello, Alice!
console.log(add(2, 3));            // 5
console.log(Math.PI);              // 3.14159`}
    />
    <H3>Optional Chaining & Nullish Coalescing</H3>
    <CodeBlock
      code={`const user = {
  profile: {
    address: null
  }
};

// Without optional chaining — throws TypeError
// const city = user.profile.address.city; ❌

// With optional chaining
const city = user?.profile?.address?.city; // undefined, no crash!
const zip  = user?.profile?.address?.zip ?? "N/A"; // "N/A"

// On methods and arrays
const len = user?.settings?.getTheme?.()?.length ?? 0;
const first = arr?.[0];

console.log(city); // undefined
console.log(zip);  // "N/A"`}
      output={`undefined
N/A`}
    />
  </>
);

const S18_Performance = () => (
  <>
    <H3>Debouncing</H3>
    <P>
      <strong>Debounce</strong> delays a function's execution until a specified
      time has passed since the last call. Perfect for search inputs — you don't
      want to fire an API call on every keystroke.
    </P>
    <CodeBlock
      code={`function debounce(fn, delay) {
  let timeoutId;

  return function(...args) {
    clearTimeout(timeoutId); // cancel previous timer
    timeoutId = setTimeout(() => {
      fn.apply(this, args);  // call after delay
    }, delay);
  };
}

// Usage: search input
const searchAPI = (query) => console.log("Searching:", query);
const debouncedSearch = debounce(searchAPI, 300);

// User types fast — only the LAST call fires after 300ms
debouncedSearch("J");
debouncedSearch("Ja");
debouncedSearch("Jav");
debouncedSearch("Java"); // only this fires (300ms later)

// In React:
// input onChange={e => debouncedSearch(e.target.value)}`}
      output={`(after 300ms of no typing)
Searching: Java`}
    />
    <H3>Throttling</H3>
    <P>
      <strong>Throttle</strong> limits a function to run at most once per
      specified interval. Perfect for scroll events, resize handlers, mouse
      move.
    </P>
    <CodeBlock
      code={`function throttle(fn, interval) {
  let lastTime = 0;

  return function(...args) {
    const now = Date.now();
    if (now - lastTime >= interval) {
      lastTime = now;
      fn.apply(this, args);
    }
  };
}

const onScroll = () => console.log("Scroll at:", Date.now());
const throttledScroll = throttle(onScroll, 200);

// Even if scroll fires 100x per second, only runs every 200ms
window.addEventListener("scroll", throttledScroll);`}
      output={`Scroll at: 1705276800000
Scroll at: 1705276800200
Scroll at: 1705276800400  (max once per 200ms)`}
    />
    <H3>Efficient DOM Handling</H3>
    <CodeBlock
      code={`// ❌ Bad: multiple DOM reads/writes cause layout thrashing
for (let i = 0; i < 100; i++) {
  const h = element.offsetHeight; // forces layout
  element.style.height = h + 10 + "px"; // forces reflow
}

// ✅ Good: batch reads, then batch writes
const height = element.offsetHeight; // single read
for (let i = 0; i < 100; i++) {
  element.style.height = height + (i * 10) + "px";
}

// ✅ DocumentFragment — batch DOM insertions
const fragment = document.createDocumentFragment();
const items = ["Apple", "Banana", "Cherry"];

items.forEach(item => {
  const li = document.createElement("li");
  li.textContent = item;
  fragment.appendChild(li); // no DOM reflow yet!
});

document.querySelector("ul").appendChild(fragment); // ONE reflow

// ✅ Use CSS classes instead of inline styles
// Instead of:
el.style.color = "red";
el.style.fontSize = "16px";
el.style.fontWeight = "bold";
// Do:
el.classList.add("highlighted"); // one DOM op`}
    />
    <Tip>
      Use <code>requestAnimationFrame</code> for animations — it syncs with the
      browser's 60fps refresh rate, producing smooth animations without wasted
      frames.
    </Tip>
  </>
);

const S19_BestPractices = () => (
  <>
    <H3>Clean Code Principles</H3>
    <CodeBlock
      code={`// ❌ Bad: meaningless names, no structure
function f(d) {
  let r = [];
  for(let i=0;i<d.length;i++){if(d[i].a&&d[i].s>50)r.push(d[i]);}
  return r;
}

// ✅ Good: readable, self-documenting
function getActiveHighScorers(users, minScore = 50) {
  return users.filter(user => user.isActive && user.score > minScore);
}

// ❌ Bad: magic numbers
if (status === 2) { ... }
setTimeout(fn, 86400000);

// ✅ Good: named constants
const STATUS_PUBLISHED = 2;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;
if (status === STATUS_PUBLISHED) { ... }
setTimeout(fn, ONE_DAY_MS);`}
    />
    <H3>Avoid Common Mistakes</H3>
    <CodeBlock
      code={`// 1. Always use === not ==
"5" == 5  // true  ❌
"5" === 5 // false ✅

// 2. Avoid mutating function arguments
function addItem(cart, item) {
  return [...cart, item]; // ✅ return new array, don't mutate
}

// 3. Handle async errors
async function load() {
  const data = await fetch("/api").then(r => r.json()); // ❌ no error handling
}
async function loadSafe() {
  try {
    const res = await fetch("/api");
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error(err);
    return null; // ✅ graceful fallback
  }
}

// 4. Guard clauses over deep nesting
function processUser(user) {
  // ❌ Nested
  if (user) {
    if (user.isActive) {
      if (user.age >= 18) { /* ... */ }
    }
  }

  // ✅ Guard clauses (early return)
  if (!user) return null;
  if (!user.isActive) return null;
  if (user.age < 18) return null;
  // main logic here
}`}
    />
    <H3>Modern Patterns</H3>
    <CodeBlock
      code={`// 1. Module pattern for organisation
const UserService = (() => {
  const BASE_URL = "/api/users"; // private

  async function getAll() {
    return fetch(BASE_URL).then(r => r.json());
  }

  async function create(data) {
    return fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    }).then(r => r.json());
  }

  return { getAll, create }; // public API
})();

await UserService.getAll();

// 2. Observer Pattern
class EventEmitter {
  constructor() { this.events = {}; }

  on(event, listener) {
    (this.events[event] ??= []).push(listener);
  }

  emit(event, data) {
    this.events[event]?.forEach(fn => fn(data));
  }

  off(event, listener) {
    this.events[event] = this.events[event]?.filter(fn => fn !== listener);
  }
}

const emitter = new EventEmitter();
emitter.on("login", user => console.log(\`\${user} logged in\`));
emitter.emit("login", "Alice"); // Alice logged in`}
      output={`Alice logged in`}
    />
  </>
);

const S20_MiniProjects = () => (
  <>
    <P>
      These mini projects use ALL the concepts from this course. Read the code
      carefully — each one is a real-world pattern you'll use in professional
      development.
    </P>
    <H3>Project 1: Todo App with State</H3>
    <P>
      This todo app uses: <Badge>Array methods</Badge>{" "}
      <Badge>State management</Badge> <Badge>Event handling</Badge>{" "}
      <Badge>Filtering</Badge> <Badge>Closures</Badge>
    </P>
    <CodeBlock
      code={`// The complete logic behind our Todo App
// (React version below, but the logic is the same in vanilla JS)

class TodoManager {
  #todos = [];
  #nextId = 1;
  #listeners = [];

  add(text) {
    if (!text.trim()) throw new ValidationError("Text required", "text");
    const todo = { id: this.#nextId++, text: text.trim(), done: false };
    this.#todos.push(todo);
    this.#notify();
    return todo;
  }

  toggle(id) {
    const todo = this.#todos.find(t => t.id === id);
    if (!todo) throw new Error(\`Todo \${id} not found\`);
    todo.done = !todo.done;
    this.#notify();
  }

  remove(id) {
    this.#todos = this.#todos.filter(t => t.id !== id);
    this.#notify();
  }

  filter(type) {
    const filters = {
      all: todos => todos,
      active: todos => todos.filter(t => !t.done),
      done: todos => todos.filter(t => t.done),
    };
    return (filters[type] || filters.all)(this.#todos);
  }

  onChange(listener) {
    this.#listeners.push(listener);
    return () => this.#listeners = this.#listeners.filter(l => l !== listener);
  }

  #notify() { this.#listeners.forEach(fn => fn([...this.#todos])); }
}`}
    />
    <TodoMiniApp />

    <H3>Project 2: DOM Manipulation Playground</H3>
    <P>
      Uses: <Badge>DOM API</Badge> <Badge>Event delegation</Badge>{" "}
      <Badge>CSS manipulation</Badge> <Badge>createElement</Badge>
    </P>
    <CodeBlock
      code={`// Vanilla JS DOM manipulation — how it works under the hood
function createDOMApp(container) {
  // Create elements programmatically
  const input = document.createElement("input");
  input.placeholder = "Type and press Enter";
  input.className = "input-field";

  const list = document.createElement("ul");
  list.className = "item-list";

  // Event delegation on the list
  list.addEventListener("click", (e) => {
    const item = e.target.closest(".list-item");
    if (!item) return;

    if (e.target.matches(".delete-btn")) {
      item.classList.add("removing");
      item.addEventListener("transitionend", () => item.remove());
    }

    if (e.target.matches(".text")) {
      item.classList.toggle("done");
    }
  });

  // Add item on Enter
  input.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !input.value.trim()) return;

    const item = document.createElement("li");
    item.className = "list-item";
    item.innerHTML = \`
      <span class="text">\${input.value.trim()}</span>
      <button class="delete-btn">×</button>
    \`;
    list.appendChild(item);
    input.value = "";
  });

  container.append(input, list);
}`}
    />
    <DomMiniApp />

    <H3>Project 3: API Fetch UI</H3>
    <P>
      Uses: <Badge>Fetch API</Badge> <Badge>async/await</Badge>{" "}
      <Badge>Error handling</Badge> <Badge>Loading states</Badge>{" "}
      <Badge>Real API</Badge>
    </P>
    <CodeBlock
      code={`// Complete fetch module with loading/error states
class APIClient {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  async get(endpoint) {
    const response = await fetch(this.baseURL + endpoint);
    if (!response.ok) {
      throw new Error(\`HTTP \${response.status}: \${response.statusText}\`);
    }
    return response.json();
  }

  async post(endpoint, data) {
    const response = await fetch(this.baseURL + endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
    return response.json();
  }
}

// Usage
const api = new APIClient("https://jsonplaceholder.typicode.com");

async function renderUsers() {
  const loadingEl = document.querySelector("#loading");
  const listEl    = document.querySelector("#user-list");
  const errorEl   = document.querySelector("#error");

  loadingEl.hidden = false;
  errorEl.hidden   = true;

  try {
    const users = await api.get("/users?_limit=5");

    listEl.innerHTML = users.map(user => \`
      <div class="user-card">
        <h3>\${user.name}</h3>
        <p>\${user.email}</p>
        <small>\${user.company.name}</small>
      </div>
    \`).join("");

  } catch (err) {
    errorEl.textContent = "Failed to load: " + err.message;
    errorEl.hidden = false;
  } finally {
    loadingEl.hidden = true;
  }
}

renderUsers();`}
    />
    <FetchMiniApp />
  </>
);

// ─────────────────────────────────────────────
// SECTIONS CONFIG
// ─────────────────────────────────────────────
const sections = [
  {
    id: "s1",
    number: "01",
    title: "Execution Context (Deep)",
    icon: "🧠",
    badge: "Advanced",
    content: <S1_ExecutionContext />,
  },
  {
    id: "s2",
    number: "02",
    title: "Hoisting (Advanced)",
    icon: "🔼",
    badge: "Advanced",
    content: <S2_Hoisting />,
  },
  {
    id: "s3",
    number: "03",
    title: "Closures",
    icon: "🔒",
    badge: "⭐ Very Important",
    content: <S3_Closures />,
  },
  {
    id: "s4",
    number: "04",
    title: "Scope & Lexical Environment",
    icon: "🌐",
    badge: "Advanced",
    content: <S4_Scope />,
  },
  {
    id: "s5",
    number: "05",
    title: "The 'this' Keyword",
    icon: "👉",
    badge: "⭐ Very Important",
    content: <S5_This />,
  },
  {
    id: "s6",
    number: "06",
    title: "Call, Apply & Bind",
    icon: "🪝",
    badge: "Pro",
    content: <S6_CallApplyBind />,
  },
  {
    id: "s7",
    number: "07",
    title: "Prototype & Prototype Chain",
    icon: "🔗",
    badge: "Pro",
    content: <S7_Prototype />,
  },
  {
    id: "s8",
    number: "08",
    title: "OOP in JavaScript",
    icon: "🏛️",
    badge: "Pro",
    content: <S8_OOP />,
  },
  {
    id: "s9",
    number: "09",
    title: "DOM (Complete)",
    icon: "📄",
    badge: "⭐ Very Important",
    content: <S9_DOM />,
  },
  {
    id: "s10",
    number: "10",
    title: "Events (Deep)",
    icon: "⚡",
    badge: "⭐ Very Important",
    content: <S10_Events />,
  },
  {
    id: "s11",
    number: "11",
    title: "BOM — Browser Object Model",
    icon: "🌍",
    badge: "Intermediate",
    content: <S11_BOM />,
  },
  {
    id: "s12",
    number: "12",
    title: "Async JavaScript",
    icon: "⏳",
    badge: "⭐ Very Important",
    content: <S12_Async />,
  },
  {
    id: "s13",
    number: "13",
    title: "Event Loop (Advanced)",
    icon: "🔄",
    badge: "Max Pro",
    content: <S13_EventLoop />,
  },
  {
    id: "s14",
    number: "14",
    title: "Error Handling",
    icon: "🛡️",
    badge: "Pro",
    content: <S14_Errors />,
  },
  {
    id: "s15",
    number: "15",
    title: "Fetch API & HTTP Requests",
    icon: "🌐",
    badge: "⭐ Very Important",
    content: <S15_Fetch />,
  },
  {
    id: "s16",
    number: "16",
    title: "localStorage & sessionStorage",
    icon: "💾",
    badge: "Intermediate",
    content: <S16_Storage />,
  },
  {
    id: "s17",
    number: "17",
    title: "ES6+ Modern Features",
    icon: "✨",
    badge: "Pro",
    content: <S17_ES6 />,
  },
  {
    id: "s18",
    number: "18",
    title: "Performance Optimization",
    icon: "🚀",
    badge: "Max Pro",
    content: <S18_Performance />,
  },
  {
    id: "s19",
    number: "19",
    title: "Best Practices & Clean Code",
    icon: "🏆",
    badge: "Max Pro",
    content: <S19_BestPractices />,
  },
  {
    id: "s20",
    number: "20",
    title: "Mini Projects",
    icon: "🛠️",
    badge: "⭐ Projects",
    content: <S20_MiniProjects />,
  },
];

// ─────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────
export default function Javascript2() {
  const [activeSection, setActiveSection] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [progress, setProgress] = useState(new Set());

  const toggleProgress = (id) => {
    setProgress((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const pct = Math.round((progress.size / sections.length) * 100);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <span className="text-white text-lg">
                {sidebarOpen ? "✕" : "☰"}
              </span>
            </button>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-2xl">⚡</span>
                <span className="text-cyan-400 font-black text-xl tracking-tight">
                  JS Master Course
                </span>
                <span className="bg-cyan-500/20 text-cyan-400 text-xs font-bold px-2 py-0.5 rounded-full border border-cyan-500/40">
                  PART 2
                </span>
                <span className="bg-purple-500/20 text-purple-400 text-xs font-bold px-2 py-0.5 rounded-full border border-purple-500/40 hidden sm:inline">
                  Advanced → Max Pro
                </span>
              </div>
              <p className="text-slate-500 text-xs mt-0.5">
                20 Sections · Closures, OOP, DOM, Async & More
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-28 h-2 rounded-full bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs text-slate-400 font-mono">{pct}%</span>
            </div>
            <div className="text-xs text-slate-500">
              {progress.size}/{sections.length}
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        {/* SIDEBAR */}
        <aside
          className={`
            fixed lg:sticky top-14 h-[calc(100vh-3.5rem)] z-30 flex-shrink-0
            w-72 bg-slate-900/98 border-r border-slate-800 overflow-y-auto
            transition-transform duration-300 lg:translate-x-0
            ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          `}
        >
          <div className="p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
              Table of Contents
            </p>
            <nav className="space-y-0.5">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setActiveSection(s.id);
                    setSidebarOpen(false);
                    setTimeout(() => {
                      document
                        .getElementById(s.id)
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    }, 80);
                  }}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all duration-150 group ${
                    activeSection === s.id
                      ? "bg-cyan-500/15 border border-cyan-500/30 text-cyan-300"
                      : "hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-transparent"
                  }`}
                >
                  <span className="text-sm flex-shrink-0">{s.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs text-slate-600 font-mono">
                      §{s.number}
                    </div>
                    <div className="text-xs font-medium truncate">
                      {s.title}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleProgress(s.id);
                    }}
                    className={`flex-shrink-0 w-4 h-4 rounded-full border-2 transition-all ${
                      progress.has(s.id)
                        ? "bg-green-500 border-green-500"
                        : "border-slate-600 hover:border-green-500"
                    } flex items-center justify-center`}
                    title="Mark as done"
                  >
                    {progress.has(s.id) && (
                      <span className="text-white" style={{ fontSize: "8px" }}>
                        ✓
                      </span>
                    )}
                  </button>
                </button>
              ))}
            </nav>

            <div className="mt-5 p-3 bg-slate-800/60 rounded-xl border border-slate-700">
              <p className="text-xs text-slate-400 mb-2 font-semibold">
                Progress
              </p>
              <div className="w-full h-2 rounded-full bg-slate-700 overflow-hidden mb-1">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500">
                {progress.size} of {sections.length} completed
              </p>
            </div>
          </div>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 px-4 lg:px-8 py-8">
          {/* Hero */}
          <div className="mb-10 rounded-2xl overflow-hidden relative bg-gradient-to-br from-slate-800 via-slate-800 to-cyan-900/30 border border-slate-700 p-8">
            <div
              className="absolute inset-0 opacity-5 pointer-events-none"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(0deg,transparent,transparent 40px,rgba(6,182,212,0.3) 40px,rgba(6,182,212,0.3) 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,rgba(6,182,212,0.3) 40px,rgba(6,182,212,0.3) 41px)",
              }}
            />
            <div className="relative">
              <div className="flex flex-wrap gap-2 mb-4">
                {[
                  ["🔵", "Advanced", "blue"],
                  ["🟣", "Pro Level", "purple"],
                  ["⭐", "Max Pro", "amber"],
                  ["🛠️", "3 Mini Projects", "green"],
                ].map(([emoji, label, c]) => (
                  <span
                    key={label}
                    className={`bg-${c}-500/20 text-${c}-400 text-xs font-bold px-3 py-1 rounded-full border border-${c}-500/30`}
                  >
                    {emoji} {label}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl lg:text-4xl font-black text-white mb-3 leading-tight">
                JavaScript Master Course
                <span className="block text-cyan-400 text-2xl lg:text-3xl">
                  Advanced · Pro · Max Pro
                </span>
              </h1>
              <p className="text-slate-300 text-sm leading-7 max-w-2xl">
                Welcome to Part 2! This is where JavaScript gets powerful.
                You'll master closures, prototypes, OOP, DOM mastery, async
                programming, and performance techniques used in real industry
                projects. Every section is interview-ready. Let's go! 🚀
              </p>
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  ["20", "Sections"],
                  ["50+", "Code Examples"],
                  ["3", "Live Projects"],
                  ["100%", "Interview Ready"],
                ].map(([num, label]) => (
                  <div
                    key={label}
                    className="bg-slate-900/60 rounded-xl border border-slate-700 px-4 py-3 text-center"
                  >
                    <div className="text-2xl font-black text-cyan-400">
                      {num}
                    </div>
                    <div className="text-xs text-slate-400">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Level indicators */}
          <div className="mb-6 flex flex-wrap gap-2 text-xs">
            <span className="text-slate-500">Difficulty:</span>
            {[
              ["Intermediate", "slate"],
              ["Advanced", "blue"],
              ["Pro", "purple"],
              ["Max Pro", "amber"],
            ].map(([label]) => (
              <span
                key={label}
                className="bg-slate-800 border border-slate-700 text-slate-400 px-2 py-1 rounded-md"
              >
                {label}
              </span>
            ))}
            <span className="text-slate-500 ml-2">
              marked on each section ▲
            </span>
          </div>

          {/* Sections */}
          {sections.map((s) => (
            <Section
              key={s.id}
              id={s.id}
              number={s.number}
              title={s.title}
              icon={s.icon}
              badge={s.badge}
              activeSection={activeSection}
              setActiveSection={(id) => {
                setActiveSection(id);
                if (id) toggleProgress(id);
              }}
            >
              {s.content}
            </Section>
          ))}

          {/* Footer */}
          <div className="mt-12 rounded-2xl bg-gradient-to-r from-cyan-900/20 to-blue-900/20 border border-cyan-700/30 p-8 text-center">
            <div className="text-4xl mb-3">🏆</div>
            <h2 className="text-xl font-black text-cyan-400 mb-2">
              You've completed Part 2!
            </h2>
            <p className="text-slate-300 text-sm max-w-2xl mx-auto leading-relaxed">
              You now know advanced JavaScript — closures, prototypes, OOP, DOM,
              events, async/await, the event loop, fetch API, and real project
              patterns. You're interview-ready for junior to mid-level roles.
              Part 3 will cover TypeScript, frameworks, design patterns,
              testing, and system design!
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {[
                "TypeScript",
                "React Internals",
                "Design Patterns",
                "Testing",
                "Node.js",
                "System Design",
                "Performance Deep Dive",
              ].map((topic) => (
                <span
                  key={topic}
                  className="bg-slate-800 border border-slate-700 text-slate-400 text-xs px-3 py-1.5 rounded-full"
                >
                  {topic} → Part 3
                </span>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
