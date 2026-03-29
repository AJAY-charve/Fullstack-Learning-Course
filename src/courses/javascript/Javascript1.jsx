import { useState, useEffect, useRef } from "react";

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
          className="text-xs text-slate-400 hover:text-amber-400 transition-colors px-2 py-0.5 rounded border border-slate-600 hover:border-amber-500"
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
          <pre className="text-amber-300 font-mono text-sm whitespace-pre">
            {output}
          </pre>
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────
// REUSABLE: Tip / Note / Warning boxes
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

// ─────────────────────────────────────────────
// REUSABLE: Section (Accordion)
// ─────────────────────────────────────────────
const Section = ({
  id,
  number,
  title,
  icon,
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
          ? "border-amber-500/50 shadow-amber-900/20 shadow-xl"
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
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">
              Section {number}
            </span>
          </div>
          <h2 className="text-lg font-bold text-white mt-0.5">{title}</h2>
        </div>
        <span
          className={`text-slate-400 text-xl transition-transform duration-300 ${isOpen ? "rotate-180 text-amber-400" : ""}`}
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
// HELPERS: small UI pieces
// ─────────────────────────────────────────────
const H3 = ({ children }) => (
  <h3 className="text-amber-400 font-bold text-base mt-6 mb-2">{children}</h3>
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
        <span className="text-amber-500 mt-1">▸</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);
const Badge = ({ children, color = "amber" }) => {
  const colors = {
    amber: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    blue: "bg-blue-500/20 text-blue-300 border-blue-500/40",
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
              className="px-4 py-3 text-left text-amber-400 font-semibold border-b border-slate-700"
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
// SECTION CONTENT COMPONENTS
// ─────────────────────────────────────────────

const S1_Intro = () => (
  <>
    <H3>What is JavaScript?</H3>
    <P>
      JavaScript is a <strong>programming language</strong> that makes websites
      interactive. It is the only programming language that browsers understand
      natively. Without JavaScript, websites would be static — no buttons, no
      animations, no real-time updates.
    </P>
    <P>
      Think of a website like a person: <br />
      <Badge color="blue">HTML</Badge> is the skeleton (structure) <br />
      <Badge color="green">CSS</Badge> is the clothes (styling) <br />
      <Badge color="amber">JavaScript</Badge> is the brain (behaviour)
    </P>

    <H3>History — Why Was JavaScript Created?</H3>
    <P>
      In 1995, a developer named <strong>Brendan Eich</strong> at Netscape was
      asked to create a scripting language for the browser. He built the first
      version in just <strong>10 days</strong>! It was originally called
      "Mocha", then "LiveScript", and finally renamed to{" "}
      <strong>JavaScript</strong>.
    </P>
    <UL
      items={[
        "1995 — JavaScript born at Netscape",
        "1997 — Standardised as ECMAScript (ES1)",
        "2009 — Node.js released (JS on server)",
        "2015 — ES6 (biggest update ever!)",
        "Today — Updated every year",
      ]}
    />

    <H3>Where is JavaScript Used?</H3>
    <UL
      items={[
        "🌐 Websites & Web Apps (Google, YouTube, Facebook)",
        "📱 Mobile Apps (React Native)",
        "🖥️ Desktop Apps (Electron — VS Code is built with JS!)",
        "🔧 Servers & APIs (Node.js)",
        "🤖 AI & Machine Learning (TensorFlow.js)",
        "🎮 Games (browser-based games)",
      ]}
    />

    <H3>Browser JS vs Server JS</H3>
    <TableComp
      headers={["Feature", "Browser JS", "Server JS (Node.js)"]}
      rows={[
        ["Where it runs", "Inside the browser", "On a computer/server"],
        ["Can access", "DOM, window, localStorage", "File system, databases"],
        ["Example use", "Form validation, animations", "APIs, file reading"],
        ["Global object", "window", "global / process"],
      ]}
    />
    <Tip>
      Start with Browser JS. Once you're comfortable, learning Node.js becomes
      very easy because the core language is the same!
    </Tip>
  </>
);

const S2_HowJSWorks = () => (
  <>
    <H3>The JavaScript Engine</H3>
    <P>
      A <strong>JavaScript Engine</strong> is a program inside your browser that
      reads and runs JS code. Different browsers use different engines:
    </P>
    <UL
      items={[
        "Chrome & Edge → V8 (made by Google, also used in Node.js)",
        "Firefox → SpiderMonkey",
        "Safari → JavaScriptCore (Nitro)",
      ]}
    />
    <P>
      The engine takes your JavaScript code and turns it into machine code that
      your computer's CPU can understand.
    </P>

    <H3>Compilation vs Interpretation</H3>
    <P>
      Traditionally, languages were either <em>compiled</em> (translated before
      running) or <em>interpreted</em> (translated line-by-line while running).
      JavaScript is <strong>Just-In-Time (JIT) compiled</strong> — it interprets
      AND compiles on the fly for maximum speed.
    </P>
    <TableComp
      headers={["Step", "What Happens"]}
      rows={[
        [
          "1. Parsing",
          "Engine reads your code and builds an AST (Abstract Syntax Tree)",
        ],
        ["2. Compilation", "AST is converted to bytecode or machine code"],
        ["3. Execution", "Code runs; hot paths get re-optimised for speed"],
      ]}
    />

    <H3>Execution Context</H3>
    <P>
      Every time JS code runs, it runs inside an{" "}
      <strong>Execution Context</strong>. Think of it as a box that holds
      everything needed to run that piece of code.
    </P>
    <P>There are two main types:</P>
    <UL
      items={[
        "Global Execution Context — created first when script loads",
        "Function Execution Context — created every time a function is called",
      ]}
    />
    <P>Each execution context has two phases:</P>
    <UL
      items={[
        "Creation Phase — memory is set up, variables are hoisted",
        "Execution Phase — code runs line by line",
      ]}
    />

    <H3>The Call Stack</H3>
    <P>
      The <strong>Call Stack</strong> is like a stack of plates — JS keeps track
      of which function is running. When you call a function, it gets pushed
      onto the stack. When it finishes, it is popped off.
    </P>
    <CodeBlock
      code={`function greet() {
  console.log("Hello!");
}

function start() {
  greet();  // greet() is pushed to stack
}

start();   // start() is pushed to stack
// After greet() runs → it's popped
// After start() runs → it's popped`}
      output={`Hello!`}
    />
    <Note>
      JavaScript is <strong>single-threaded</strong> — it can only do ONE thing
      at a time. The call stack is always processing one function at a time.
    </Note>

    <H3>Event Loop (Introduction)</H3>
    <P>
      If JS is single-threaded, how does it handle things like timers and
      network requests without freezing? Enter the <strong>Event Loop</strong>.
    </P>
    <UL
      items={[
        "Call Stack → runs your code",
        "Web APIs → browser handles async tasks (setTimeout, fetch, etc.)",
        "Callback Queue → finished async tasks wait here",
        "Event Loop → watches the stack; when empty, pushes next callback",
      ]}
    />
    <CodeBlock
      code={`console.log("1. Start");

setTimeout(function() {
  console.log("3. Timeout callback");
}, 0);

console.log("2. End");`}
      output={`1. Start
2. End
3. Timeout callback`}
    />
    <Warning>
      Even with 0ms delay, setTimeout runs AFTER all synchronous code. This
      surprises many beginners. The event loop only picks up callbacks when the
      call stack is empty.
    </Warning>
  </>
);

const S3_Variables = () => (
  <>
    <H3>Declaring Variables</H3>
    <P>
      A variable is like a labelled box — you store a value in it and refer to
      it by name. JavaScript has THREE ways to declare variables:
    </P>

    <H4>var (Old way — avoid if possible)</H4>
    <CodeBlock
      code={`var name = "Alice";
var age = 25;
console.log(name); // "Alice"
console.log(age);  // 25`}
      output={`Alice
25`}
    />

    <H4>let (Modern — for values that change)</H4>
    <CodeBlock
      code={`let score = 0;
score = 10;  // ✅ can reassign
score = 20;
console.log(score); // 20`}
      output={`20`}
    />

    <H4>const (Modern — for values that don't change)</H4>
    <CodeBlock
      code={`const PI = 3.14159;
// PI = 3;  ❌ TypeError: Assignment to constant variable
console.log(PI); // 3.14159`}
      output={`3.14159`}
    />

    <Tip>
      Rule of thumb: Always use <Badge>const</Badge> by default. Use{" "}
      <Badge>let</Badge> only when the value needs to change. Avoid{" "}
      <Badge>var</Badge> entirely in modern code.
    </Tip>

    <H3>Scope — Where Can You Access a Variable?</H3>
    <P>
      <strong>Scope</strong> determines where a variable is accessible. There
      are 3 types:
    </P>

    <H4>1. Global Scope</H4>
    <CodeBlock
      code={`let globalVar = "I'm everywhere";

function test() {
  console.log(globalVar); // ✅ accessible
}
test();
console.log(globalVar); // ✅ accessible`}
      output={`I'm everywhere
I'm everywhere`}
    />

    <H4>2. Function Scope</H4>
    <CodeBlock
      code={`function myFunction() {
  var localVar = "I'm local";
  console.log(localVar); // ✅ works
}
myFunction();
// console.log(localVar); ❌ ReferenceError`}
      output={`I'm local`}
    />

    <H4>3. Block Scope (let & const only)</H4>
    <CodeBlock
      code={`{
  let blockVar = "block scoped";
  const blockConst = "also block";
  console.log(blockVar); // ✅
}
// console.log(blockVar); ❌ ReferenceError

// var is NOT block scoped!
{
  var funcVar = "I escape blocks!";
}
console.log(funcVar); // ✅ works (bad practice!)`}
      output={`block scoped
I escape blocks!`}
    />
    <Warning>
      <code>var</code> ignores block scope. This is a famous source of bugs.
      Always use <code>let</code> or <code>const</code>.
    </Warning>

    <H3>Hoisting — Deep Explanation</H3>
    <P>
      <strong>Hoisting</strong> is JavaScript's behaviour of moving declarations
      to the top of their scope BEFORE the code runs. Only the declaration is
      hoisted, NOT the value.
    </P>
    <CodeBlock
      code={`// You wrote this:
console.log(x); // undefined (not an error!)
var x = 5;

// JS internally sees this:
var x;           // declaration hoisted
console.log(x);  // undefined
x = 5;           // assignment stays`}
      output={`undefined`}
    />
    <CodeBlock
      code={`// let and const are hoisted BUT not initialized
// They are in the "Temporal Dead Zone" (TDZ)
console.log(y); // ❌ ReferenceError
let y = 10;`}
      output={`ReferenceError: Cannot access 'y' before initialization`}
    />
    <CodeBlock
      code={`// Function declarations are FULLY hoisted!
greet(); // ✅ works even before definition

function greet() {
  console.log("Hello from hoisted function!");
}`}
      output={`Hello from hoisted function!`}
    />
    <Note>
      Function expressions (with <code>let</code>/<code>const</code>) are NOT
      hoisted. Only function declarations are fully hoisted.
    </Note>

    <H3>Data Types — Primitives</H3>
    <P>
      JavaScript has <strong>7 primitive types</strong>. Primitives are simple,
      immutable values stored directly in memory.
    </P>

    <H4>1. String</H4>
    <CodeBlock
      code={`let firstName = "Alice";        // double quotes
let lastName = 'Smith';         // single quotes
let greeting = \`Hello, \${firstName}!\`; // template literal

console.log(firstName);  // Alice
console.log(greeting);   // Hello, Alice!
console.log(typeof firstName); // "string"`}
      output={`Alice
Hello, Alice!
string`}
    />

    <H4>2. Number</H4>
    <CodeBlock
      code={`let age = 25;
let price = 9.99;
let negative = -10;
let big = 1_000_000; // underscores for readability

console.log(0.1 + 0.2);        // famous floating point issue
console.log(typeof age);       // "number"
console.log(Infinity);         // Infinity
console.log(-Infinity);        // -Infinity
console.log(NaN);              // Not a Number
console.log(typeof NaN);       // "number" (quirky!)`}
      output={`0.30000000000000004
number
Infinity
-Infinity
NaN
number`}
    />
    <Warning>
      <code>NaN</code> stands for "Not a Number" but its type is "number". This
      is one of JavaScript's famous quirks! Use <code>Number.isNaN(value)</code>{" "}
      to safely check for NaN.
    </Warning>

    <H4>3. Boolean</H4>
    <CodeBlock
      code={`let isLoggedIn = true;
let hasError = false;

console.log(isLoggedIn);        // true
console.log(typeof isLoggedIn); // "boolean"
console.log(5 > 3);             // true
console.log(5 < 3);             // false`}
      output={`true
boolean
true
false`}
    />

    <H4>4. null</H4>
    <CodeBlock
      code={`let selectedUser = null; // intentionally empty

console.log(selectedUser);        // null
console.log(typeof selectedUser); // "object" ← famous JS bug!`}
      output={`null
object`}
    />
    <Warning>
      <code>typeof null</code> returns "object" — this is a well-known
      JavaScript bug that was never fixed to avoid breaking the web. Always use{" "}
      <code>=== null</code> to check for null.
    </Warning>

    <H4>5. undefined</H4>
    <CodeBlock
      code={`let notAssigned;
console.log(notAssigned);        // undefined
console.log(typeof notAssigned); // "undefined"

function noReturn() {}
console.log(noReturn());         // undefined`}
      output={`undefined
undefined
undefined`}
    />

    <H4>6. Symbol (ES6)</H4>
    <CodeBlock
      code={`const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2); // false — every symbol is unique!
console.log(typeof id1);  // "symbol"
// Use case: unique keys in objects`}
      output={`false
symbol`}
    />

    <H4>7. BigInt (ES2020)</H4>
    <CodeBlock
      code={`const bigNumber = 9007199254740991n; // add 'n' at the end
const anotherBig = BigInt("12345678901234567890");

console.log(bigNumber + 1n); // 9007199254740992n
console.log(typeof bigNumber); // "bigint"
// Use when number > Number.MAX_SAFE_INTEGER`}
      output={`9007199254740992n
bigint`}
    />

    <H3>Data Types — Non-Primitive</H3>
    <H4>Object</H4>
    <CodeBlock
      code={`let person = {
  name: "Alice",
  age: 30,
  isActive: true
};

console.log(person.name);    // Alice
console.log(person["age"]);  // 30
console.log(typeof person);  // "object"`}
      output={`Alice
30
object`}
    />

    <H4>Array</H4>
    <CodeBlock
      code={`let fruits = ["apple", "banana", "cherry"];

console.log(fruits[0]);      // apple (0-indexed!)
console.log(fruits.length);  // 3
console.log(typeof fruits);  // "object" (arrays ARE objects)`}
      output={`apple
3
object`}
    />

    <H3>Type Coercion</H3>
    <P>
      JavaScript automatically converts types in certain situations. This is
      called <strong>type coercion</strong>.
    </P>
    <CodeBlock
      code={`// Implicit coercion
console.log("5" + 3);   // "53" (number → string)
console.log("5" - 3);   // 2   (string → number)
console.log(true + 1);  // 2   (true = 1)
console.log(false + 1); // 1   (false = 0)
console.log("5" == 5);  // true  (loose equality)
console.log("5" === 5); // false (strict equality)`}
      output={`53
2
2
1
true
false`}
    />
    <Tip>
      Always use <code>===</code> (strict equality) instead of <code>==</code>.
      Strict equality checks BOTH value AND type, avoiding coercion surprises.
    </Tip>
  </>
);

const S4_Operators = () => (
  <>
    <H3>Arithmetic Operators</H3>
    <CodeBlock
      code={`let a = 10, b = 3;

console.log(a + b);  // 13  (addition)
console.log(a - b);  // 7   (subtraction)
console.log(a * b);  // 30  (multiplication)
console.log(a / b);  // 3.333... (division)
console.log(a % b);  // 1   (remainder/modulus)
console.log(a ** b); // 1000 (exponentiation: 10³)

let x = 5;
x++;  // post-increment: use then add 1
console.log(x); // 6

let y = 5;
++y;  // pre-increment: add 1 then use
console.log(y); // 6`}
      output={`13
7
30
3.3333333333333335
1
1000
6
6`}
    />
    <Tip>
      Modulus <code>%</code> is extremely useful! Use it to check if a number is
      even/odd: <code>if (n % 2 === 0)</code> means it's even.
    </Tip>

    <H3>Comparison Operators</H3>
    <CodeBlock
      code={`console.log(5 == "5");   // true  (loose: only value)
console.log(5 === "5");  // false (strict: value + type)
console.log(5 != "5");   // false (loose not equal)
console.log(5 !== "5");  // true  (strict not equal)
console.log(10 > 5);     // true
console.log(10 < 5);     // false
console.log(10 >= 10);   // true
console.log(10 <= 9);    // false`}
      output={`true
false
false
true
true
false
true
false`}
    />

    <H3>Logical Operators</H3>
    <CodeBlock
      code={`// AND: both must be true
console.log(true && true);   // true
console.log(true && false);  // false

// OR: at least one must be true
console.log(false || true);  // true
console.log(false || false); // false

// NOT: flips the value
console.log(!true);  // false
console.log(!false); // true

// Real-world example
let age = 20;
let hasID = true;
let canEnter = age >= 18 && hasID;
console.log(canEnter); // true`}
      output={`true
false
true
false
false
true
true`}
    />

    <H3>Assignment Operators</H3>
    <CodeBlock
      code={`let score = 100;
score += 10;  // score = score + 10 → 110
score -= 5;   // score = score - 5  → 105
score *= 2;   // score = score * 2  → 210
score /= 3;   // score = score / 3  → 70
score %= 4;   // score = score % 4  → 2
console.log(score); // 2`}
      output={`2`}
    />

    <H3>Ternary Operator</H3>
    <P>
      The ternary operator is a shorthand for <code>if-else</code>. Syntax:{" "}
      <code>condition ? valueIfTrue : valueIfFalse</code>
    </P>
    <CodeBlock
      code={`let age = 20;
let status = age >= 18 ? "Adult" : "Minor";
console.log(status); // "Adult"

// Nested ternary (use sparingly)
let score = 75;
let grade = score >= 90 ? "A"
          : score >= 70 ? "B"
          : score >= 50 ? "C"
          : "F";
console.log(grade); // "B"`}
      output={`Adult
B`}
    />

    <H3>Nullish Coalescing & Optional Chaining (Modern)</H3>
    <CodeBlock
      code={`// ?? returns right side only if left is null or undefined
let username = null;
let display = username ?? "Guest";
console.log(display); // "Guest"

let price = 0;
let finalPrice = price ?? 100; // 0 is NOT null, so:
console.log(finalPrice); // 0

// ?. safely accesses properties (no error if undefined)
let user = null;
console.log(user?.name);         // undefined (no crash!)
console.log(user?.address?.city); // undefined`}
      output={`Guest
0
undefined
undefined`}
    />
    <Note>
      <code>??</code> is different from <code>||</code>. The <code>||</code>{" "}
      uses falsy check (so 0, "", false trigger it), but <code>??</code> only
      triggers on null/undefined.
    </Note>
  </>
);

const S5_Control = () => (
  <>
    <H3>if / else if / else</H3>
    <CodeBlock
      code={`let temperature = 35;

if (temperature > 40) {
  console.log("Extremely hot!");
} else if (temperature > 30) {
  console.log("Pretty hot!");
} else if (temperature > 20) {
  console.log("Nice weather");
} else {
  console.log("Cold!");
}

// Shorthand (no braces for single line)
let isRaining = true;
if (isRaining) console.log("Take umbrella ☂️");`}
      output={`Pretty hot!
Take umbrella ☂️`}
    />

    <H3>switch / case</H3>
    <P>
      Use <code>switch</code> when comparing one variable against multiple
      specific values. Cleaner than many if/else chains.
    </P>
    <CodeBlock
      code={`let day = "Monday";

switch (day) {
  case "Monday":
    console.log("Start of work week 😩");
    break;
  case "Friday":
    console.log("TGIF! 🎉");
    break;
  case "Saturday":
  case "Sunday":
    console.log("Weekend! 🏖️");
    break;
  default:
    console.log("Midweek grind...");
}`}
      output={`Start of work week 😩`}
    />
    <Warning>
      Never forget <code>break</code>! Without it, JS will "fall through" to the
      next case and run it too. This is a very common bug.
    </Warning>

    <H3>for Loop</H3>
    <CodeBlock
      code={`// Classic for loop
for (let i = 0; i < 5; i++) {
  console.log("Count:", i);
}

// Loop through an array
let fruits = ["apple", "banana", "cherry"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// for...of (modern, cleaner for arrays)
for (let fruit of fruits) {
  console.log("Fruit:", fruit);
}`}
      output={`Count: 0
Count: 1
Count: 2
Count: 3
Count: 4
apple
banana
cherry
Fruit: apple
Fruit: banana
Fruit: cherry`}
    />

    <H3>while Loop</H3>
    <CodeBlock
      code={`let count = 0;

while (count < 3) {
  console.log("count is", count);
  count++;
}
console.log("Done!");`}
      output={`count is 0
count is 1
count is 2
Done!`}
    />

    <H3>do...while Loop</H3>
    <P>
      Runs the body <strong>at least once</strong>, then checks the condition.
      Useful for menus, prompts.
    </P>
    <CodeBlock
      code={`let num = 10;

do {
  console.log("num is", num);
  num++;
} while (num < 5);
// Runs ONCE even though condition is false from the start`}
      output={`num is 10`}
    />

    <H3>break & continue</H3>
    <CodeBlock
      code={`// break: exits the loop completely
for (let i = 0; i < 10; i++) {
  if (i === 4) break;
  console.log(i);
}
// Output: 0, 1, 2, 3

console.log("---");

// continue: skips current iteration
for (let i = 0; i < 6; i++) {
  if (i === 3) continue;
  console.log(i);
}
// Output: 0, 1, 2, 4, 5`}
      output={`0
1
2
3
---
0
1
2
4
5`}
    />
    <Tip>
      Use <code>break</code> when you've found what you were searching for and
      don't need to keep looping. Use <code>continue</code> to skip unwanted
      values (like skipping odd numbers).
    </Tip>
  </>
);

const S6_Functions = () => (
  <>
    <H3>Function Declaration</H3>
    <P>
      A function is a reusable block of code. You define it once and call it
      many times. Functions help you follow the DRY principle:{" "}
      <strong>Don't Repeat Yourself</strong>.
    </P>
    <CodeBlock
      code={`// Define (declare) the function
function greet(name) {
  return "Hello, " + name + "!";
}

// Call the function
console.log(greet("Alice")); // Hello, Alice!
console.log(greet("Bob"));   // Hello, Bob!`}
      output={`Hello, Alice!
Hello, Bob!`}
    />

    <H3>Function Expression</H3>
    <P>
      A function can be stored in a variable. This is called a{" "}
      <strong>function expression</strong>.
    </P>
    <CodeBlock
      code={`const add = function(a, b) {
  return a + b;
};

console.log(add(3, 4)); // 7

// Function expressions are NOT hoisted
// console.log(multiply(2, 3)); ❌ Error if called before
const multiply = function(a, b) { return a * b; };`}
      output={`7`}
    />

    <H3>Arrow Functions (ES6)</H3>
    <P>
      Arrow functions are a shorter syntax for writing functions. They are very
      popular in modern JavaScript.
    </P>
    <CodeBlock
      code={`// Regular function
function square(n) {
  return n * n;
}

// Arrow function — same thing, shorter
const squareArrow = (n) => {
  return n * n;
};

// Even shorter: single param, single return
const squareShort = n => n * n;

console.log(square(5));       // 25
console.log(squareArrow(5));  // 25
console.log(squareShort(5));  // 25

// No params → use empty parens
const sayHi = () => "Hi there!";
console.log(sayHi()); // Hi there!`}
      output={`25
25
25
Hi there!`}
    />

    <H3>Parameters & Return Values</H3>
    <CodeBlock
      code={`function calculateArea(width, height) {
  let area = width * height;
  return area; // sends value back to caller
}

let room = calculateArea(12, 8);
console.log("Room area:", room, "sq ft");

// A function without return → returns undefined
function noReturn() {
  let x = 5;
}
console.log(noReturn()); // undefined`}
      output={`Room area: 96 sq ft
undefined`}
    />

    <H3>Default Parameters (ES6)</H3>
    <P>
      You can give parameters default values. If the caller doesn't pass that
      argument, the default is used.
    </P>
    <CodeBlock
      code={`function greet(name = "Guest", greeting = "Hello") {
  return \`\${greeting}, \${name}!\`;
}

console.log(greet());                   // Hello, Guest!
console.log(greet("Alice"));            // Hello, Alice!
console.log(greet("Bob", "Welcome"));   // Welcome, Bob!`}
      output={`Hello, Guest!
Hello, Alice!
Welcome, Bob!`}
    />

    <H3>Rest Parameters & Spread</H3>
    <CodeBlock
      code={`// Rest: gather multiple args into array
function sum(...numbers) {
  return numbers.reduce((total, n) => total + n, 0);
}

console.log(sum(1, 2, 3));       // 6
console.log(sum(10, 20, 30, 40)); // 100

// Spread: expand array into arguments
let nums = [4, 5, 6];
console.log(Math.max(...nums));  // 6`}
      output={`6
100
6`}
    />

    <H3>Callback Functions</H3>
    <P>
      A <strong>callback</strong> is a function passed as an argument to another
      function. This is a core concept in JavaScript used everywhere.
    </P>
    <CodeBlock
      code={`function doMath(a, b, operation) {
  return operation(a, b);
}

const add = (x, y) => x + y;
const multiply = (x, y) => x * y;

console.log(doMath(5, 3, add));       // 8
console.log(doMath(5, 3, multiply));  // 15`}
      output={`8
15`}
    />
    <Note>
      Callbacks are the foundation of asynchronous JavaScript — things like
      event listeners, setTimeout, and array methods like <code>forEach</code>,{" "}
      <code>map</code>, and <code>filter</code> all use callbacks.
    </Note>
  </>
);

const S7_Strings = () => (
  <>
    <H3>Creating Strings</H3>
    <CodeBlock
      code={`let s1 = "Hello";
let s2 = 'World';
let s3 = \`Template: \${s1} \${s2}\`;

console.log(s3); // Template: Hello World
console.log(s1.length); // 5`}
      output={`Template: Hello World
5`}
    />

    <H3>String Methods — Complete Reference</H3>
    <H4>Accessing Characters</H4>
    <CodeBlock
      code={`let str = "JavaScript";

console.log(str[0]);         // "J" (index access)
console.log(str.charAt(4));  // "S"
console.log(str.charCodeAt(0)); // 74 (ASCII code)`}
      output={`J
S
74`}
    />

    <H4>Case Methods</H4>
    <CodeBlock
      code={`let text = "Hello World";
console.log(text.toUpperCase()); // HELLO WORLD
console.log(text.toLowerCase()); // hello world`}
      output={`HELLO WORLD
hello world`}
    />

    <H4>Searching</H4>
    <CodeBlock
      code={`let sentence = "JavaScript is awesome and JS is fun";

console.log(sentence.indexOf("JS"));      // 22 (first index)
console.log(sentence.lastIndexOf("is"));  // 26
console.log(sentence.includes("awesome")); // true
console.log(sentence.startsWith("Java")); // true
console.log(sentence.endsWith("fun"));    // true`}
      output={`22
26
true
true
true`}
    />

    <H4>Slicing & Extracting</H4>
    <CodeBlock
      code={`let str = "Hello, World!";

console.log(str.slice(7, 12));    // "World"
console.log(str.slice(-6));       // "orld!"  (from end)
console.log(str.substring(7, 12)); // "World"
console.log(str.slice(0, 5));     // "Hello"`}
      output={`World
orld!
World
Hello`}
    />

    <H4>Replace</H4>
    <CodeBlock
      code={`let msg = "I love cats. Cats are great.";

console.log(msg.replace("cats", "dogs"));
// "I love dogs. Cats are great." (only first)

console.log(msg.replaceAll("cats", "dogs"));
// Case sensitive! replaces all lowercase "cats"

// Use regex for case-insensitive replace
console.log(msg.replace(/cats/gi, "dogs"));
// "I love dogs. dogs are great."`}
      output={`I love dogs. Cats are great.
I love dogs. Cats are great.
I love dogs. dogs are great.`}
    />

    <H4>Split & Join</H4>
    <CodeBlock
      code={`let csv = "apple,banana,cherry,date";
let arr = csv.split(",");

console.log(arr);          // ["apple","banana","cherry","date"]
console.log(arr.join(" | ")); // "apple | banana | cherry | date"

let sentence = "Hello World";
let chars = sentence.split("");
console.log(chars.length); // 11`}
      output={`["apple","banana","cherry","date"]
apple | banana | cherry | date
11`}
    />

    <H4>Trim</H4>
    <CodeBlock
      code={`let padded = "   hello world   ";
console.log(padded.trim());       // "hello world"
console.log(padded.trimStart());  // "hello world   "
console.log(padded.trimEnd());    // "   hello world"
// Very useful for cleaning user input!`}
      output={`hello world
hello world   
   hello world`}
    />

    <H4>Padding</H4>
    <CodeBlock
      code={`let num = "5";
console.log(num.padStart(3, "0")); // "005"
console.log(num.padEnd(3, "0"));   // "500"

// Real use: displaying hours/minutes
let hours = "9";
let minutes = "5";
let time = hours.padStart(2,"0") + ":" + minutes.padStart(2,"0");
console.log(time); // "09:05"`}
      output={`005
500
09:05`}
    />

    <H4>Repeat & Concat</H4>
    <CodeBlock
      code={`console.log("ha".repeat(3));       // "hahaha"
console.log("Hello".concat(" ", "World")); // "Hello World"`}
      output={`hahaha
Hello World`}
    />

    <H3>Template Literals (Advanced)</H3>
    <CodeBlock
      code={`const name = "Alice";
const score = 95;
const passed = score >= 50;

// Multi-line strings
const message = \`
  Student: \${name}
  Score: \${score}
  Status: \${passed ? "PASS ✅" : "FAIL ❌"}
\`;
console.log(message);

// Expression inside template
console.log(\`2 + 2 = \${2 + 2}\`); // 2 + 2 = 4`}
      output={`  Student: Alice
  Score: 95
  Status: PASS ✅

2 + 2 = 4`}
    />
    <Tip>
      Template literals (backticks) are the modern way to build strings. They
      support multi-line, expressions, and are much more readable than string
      concatenation with <code>+</code>.
    </Tip>
  </>
);

const S8_Arrays = () => (
  <>
    <H3>Creating Arrays</H3>
    <CodeBlock
      code={`// Array literal (preferred way)
let fruits = ["apple", "banana", "cherry"];

// Array constructor
let numbers = new Array(1, 2, 3, 4, 5);

// Empty array
let empty = [];

console.log(fruits[0]);       // "apple"
console.log(fruits.length);   // 3
console.log(fruits[fruits.length - 1]); // "cherry" (last element)`}
      output={`apple
3
cherry`}
    />

    <H3>Adding & Removing Elements</H3>
    <CodeBlock
      code={`let arr = [1, 2, 3];

arr.push(4);       // add to END
console.log(arr);  // [1, 2, 3, 4]

arr.pop();         // remove from END
console.log(arr);  // [1, 2, 3]

arr.unshift(0);    // add to BEGINNING
console.log(arr);  // [0, 1, 2, 3]

arr.shift();       // remove from BEGINNING
console.log(arr);  // [1, 2, 3]`}
      output={`[1, 2, 3, 4]
[1, 2, 3]
[0, 1, 2, 3]
[1, 2, 3]`}
    />

    <H3>Searching</H3>
    <CodeBlock
      code={`let nums = [10, 20, 30, 20, 40];

console.log(nums.indexOf(20));      // 1 (first occurrence)
console.log(nums.lastIndexOf(20));  // 3
console.log(nums.includes(30));     // true
console.log(nums.includes(99));     // false

// find: returns the element itself
let found = nums.find(n => n > 25);
console.log(found); // 30

// findIndex: returns the index
let idx = nums.findIndex(n => n > 25);
console.log(idx); // 2`}
      output={`1
3
true
false
30
2`}
    />

    <H3>Transforming Arrays</H3>
    <H4>map — transform each element</H4>
    <CodeBlock
      code={`let prices = [10, 20, 30];
let discounted = prices.map(p => p * 0.9);
console.log(discounted); // [9, 18, 27]

let names = ["alice", "bob", "charlie"];
let upper = names.map(name => name.toUpperCase());
console.log(upper); // ["ALICE", "BOB", "CHARLIE"]`}
      output={`[9, 18, 27]
["ALICE", "BOB", "CHARLIE"]`}
    />

    <H4>filter — keep elements that match</H4>
    <CodeBlock
      code={`let ages = [15, 22, 17, 31, 14, 28];
let adults = ages.filter(age => age >= 18);
console.log(adults); // [22, 31, 28]

let words = ["cat", "catfish", "dog", "catalogue"];
let catWords = words.filter(w => w.startsWith("cat"));
console.log(catWords); // ["cat", "catfish", "catalogue"]`}
      output={`[22, 31, 28]
["cat", "catfish", "catalogue"]`}
    />

    <H4>reduce — collapse to a single value</H4>
    <CodeBlock
      code={`let numbers = [1, 2, 3, 4, 5];

// Sum all numbers
let sum = numbers.reduce((accumulator, current) => {
  return accumulator + current;
}, 0); // 0 is the initial value
console.log(sum); // 15

// Find maximum
let max = numbers.reduce((acc, cur) => {
  return cur > acc ? cur : acc;
}, numbers[0]);
console.log(max); // 5`}
      output={`15
5`}
    />

    <H4>forEach — loop without return</H4>
    <CodeBlock
      code={`let items = ["pen", "book", "ruler"];

items.forEach((item, index) => {
  console.log(\`\${index + 1}. \${item}\`);
});`}
      output={`1. pen
2. book
3. ruler`}
    />

    <H3>Sorting & Reversing</H3>
    <CodeBlock
      code={`let letters = ["c", "a", "b"];
console.log(letters.sort()); // ["a", "b", "c"]

let nums = [10, 1, 100, 20];
// Default sort is alphabetical — WRONG for numbers!
console.log(nums.sort()); // [1, 10, 100, 20] ← WRONG

// Correct numeric sort
console.log(nums.sort((a, b) => a - b)); // [1, 10, 20, 100]
console.log(nums.reverse()); // [100, 20, 10, 1]`}
      output={`["a", "b", "c"]
[1, 10, 100, 20]
[1, 10, 20, 100]
[100, 20, 10, 1]`}
    />
    <Warning>
      The default <code>sort()</code> converts elements to strings! Always pass
      a comparator function when sorting numbers:{" "}
      <code>arr.sort((a, b) =&gt; a - b)</code>.
    </Warning>

    <H3>Slice & Splice</H3>
    <CodeBlock
      code={`let arr = [1, 2, 3, 4, 5];

// slice: copies portion (non-destructive)
console.log(arr.slice(1, 3));  // [2, 3]
console.log(arr);              // [1, 2, 3, 4, 5] ← unchanged

// splice: adds/removes in place (destructive)
let removed = arr.splice(1, 2); // start at 1, remove 2
console.log(removed); // [2, 3]
console.log(arr);     // [1, 4, 5] ← modified!`}
      output={`[2, 3]
[1, 2, 3, 4, 5]
[2, 3]
[1, 4, 5]`}
    />

    <H3>Flatten, Spread, Concat</H3>
    <CodeBlock
      code={`// concat: combine arrays
let a = [1, 2], b = [3, 4];
console.log(a.concat(b)); // [1, 2, 3, 4]

// spread operator (modern concat)
console.log([...a, ...b]); // [1, 2, 3, 4]

// flat: flatten nested arrays
let nested = [1, [2, 3], [4, [5, 6]]];
console.log(nested.flat());    // [1, 2, 3, 4, [5, 6]]
console.log(nested.flat(2));   // [1, 2, 3, 4, 5, 6]
console.log(nested.flat(Infinity)); // fully flattened`}
      output={`[1, 2, 3, 4]
[1, 2, 3, 4]
[1, 2, 3, 4, [5, 6]]
[1, 2, 3, 4, 5, 6]
[1, 2, 3, 4, 5, 6]`}
    />

    <H3>Destructuring Arrays</H3>
    <CodeBlock
      code={`let [first, second, ...rest] = [10, 20, 30, 40, 50];

console.log(first);  // 10
console.log(second); // 20
console.log(rest);   // [30, 40, 50]

// Swap variables
let x = 1, y = 2;
[x, y] = [y, x];
console.log(x, y); // 2 1`}
      output={`10
20
[30, 40, 50]
2 1`}
    />
    <Tip>
      Array destructuring is incredibly useful when working with function return
      values or when handling data from APIs. React's <code>useState</code> hook
      uses this pattern: <code>const [value, setValue] = useState(0)</code>
    </Tip>
  </>
);

const S9_Objects = () => (
  <>
    <H3>Creating Objects</H3>
    <CodeBlock
      code={`// Object literal (most common)
let person = {
  name: "Alice",
  age: 30,
  isActive: true,
  greet: function() {
    return "Hi, I'm " + this.name;
  }
};

// Access properties
console.log(person.name);       // "Alice" (dot notation)
console.log(person["age"]);     // 30 (bracket notation)
console.log(person.greet());    // "Hi, I'm Alice"`}
      output={`Alice
30
Hi, I'm Alice`}
    />

    <H3>Adding, Updating, Deleting Properties</H3>
    <CodeBlock
      code={`let car = { brand: "Toyota", year: 2020 };

// Add
car.color = "blue";
console.log(car.color); // "blue"

// Update
car.year = 2024;
console.log(car.year); // 2024

// Delete
delete car.color;
console.log(car.color); // undefined

console.log(car); // { brand: "Toyota", year: 2024 }`}
      output={`blue
2024
undefined
{ brand: "Toyota", year: 2024 }`}
    />

    <H3>Iterating Over Objects</H3>
    <CodeBlock
      code={`let scores = { Alice: 92, Bob: 78, Charlie: 85 };

// for...in loop
for (let name in scores) {
  console.log(\`\${name}: \${scores[name]}\`);
}

// Object.keys() / values() / entries()
console.log(Object.keys(scores));
// ["Alice", "Bob", "Charlie"]

console.log(Object.values(scores));
// [92, 78, 85]

console.log(Object.entries(scores));
// [["Alice",92], ["Bob",78], ["Charlie",85]]`}
      output={`Alice: 92
Bob: 78
Charlie: 85
["Alice", "Bob", "Charlie"]
[92, 78, 85]
[["Alice",92],["Bob",78],["Charlie",85]]`}
    />

    <H3>Nested Objects</H3>
    <CodeBlock
      code={`let employee = {
  name: "Bob",
  address: {
    city: "New York",
    country: "USA"
  },
  skills: ["JS", "React", "Node"]
};

console.log(employee.address.city);  // "New York"
console.log(employee.skills[0]);      // "JS"
console.log(employee.address.zip);    // undefined (not an error)`}
      output={`New York
JS
undefined`}
    />

    <H3>Object Destructuring</H3>
    <CodeBlock
      code={`let user = { name: "Alice", age: 25, role: "admin" };

// Extract properties into variables
const { name, age } = user;
console.log(name); // Alice
console.log(age);  // 25

// Rename while destructuring
const { role: userRole } = user;
console.log(userRole); // admin

// Default values
const { country = "Unknown" } = user;
console.log(country); // Unknown`}
      output={`Alice
25
admin
Unknown`}
    />

    <H3>Spread & Object.assign</H3>
    <CodeBlock
      code={`let defaults = { theme: "dark", lang: "en", size: "md" };
let userPrefs = { theme: "light", size: "lg" };

// Merge (user prefs override defaults)
let settings = { ...defaults, ...userPrefs };
console.log(settings);
// { theme: "light", lang: "en", size: "lg" }

// Clone an object
let original = { x: 1, y: 2 };
let copy = { ...original };
copy.x = 99;
console.log(original.x); // 1 (not affected)`}
      output={`{ theme: "light", lang: "en", size: "lg" }
1`}
    />

    <H3>Shorthand Properties & Methods (ES6)</H3>
    <CodeBlock
      code={`let name = "Alice";
let age = 30;

// Old way
let person1 = { name: name, age: age };

// New shorthand
let person2 = { name, age };

console.log(person2); // { name: "Alice", age: 30 }

// Method shorthand
let obj = {
  greet() {  // no need for 'function' keyword
    return "Hello!";
  }
};
console.log(obj.greet()); // Hello!`}
      output={`{ name: "Alice", age: 30 }
Hello!`}
    />

    <H3>this keyword in Objects</H3>
    <CodeBlock
      code={`let dog = {
  name: "Rex",
  breed: "Labrador",
  describe() {
    // 'this' refers to the object the method belongs to
    return \`\${this.name} is a \${this.breed}\`;
  }
};

console.log(dog.describe()); // "Rex is a Labrador"`}
      output={`Rex is a Labrador`}
    />
    <Warning>
      Arrow functions do NOT have their own <code>this</code>. If you use an
      arrow function as an object method, <code>this</code> won't refer to the
      object. Always use regular functions for object methods that use{" "}
      <code>this</code>.
    </Warning>
  </>
);

const S10_MathDate = () => (
  <>
    <H3>The Math Object</H3>
    <P>
      JavaScript provides a built-in <code>Math</code> object with mathematical
      constants and methods. You don't need to create it — it's always
      available.
    </P>

    <H4>Constants</H4>
    <CodeBlock
      code={`console.log(Math.PI);    // 3.141592653589793
console.log(Math.E);     // 2.718281828459045
console.log(Math.SQRT2); // 1.4142135623730951`}
      output={`3.141592653589793
2.718281828459045
1.4142135623730951`}
    />

    <H4>Rounding Methods</H4>
    <CodeBlock
      code={`console.log(Math.round(4.5));  // 5  (normal rounding)
console.log(Math.round(4.4));  // 4
console.log(Math.floor(4.9));  // 4  (round DOWN)
console.log(Math.ceil(4.1));   // 5  (round UP)
console.log(Math.trunc(4.9));  // 4  (remove decimal)
console.log(Math.trunc(-4.9)); // -4`}
      output={`5
4
4
5
4
-4`}
    />

    <H4>Math Utilities</H4>
    <CodeBlock
      code={`console.log(Math.abs(-15));         // 15 (absolute value)
console.log(Math.max(3, 7, 1, 9));  // 9
console.log(Math.min(3, 7, 1, 9));  // 1
console.log(Math.pow(2, 10));       // 1024
console.log(Math.sqrt(144));        // 12
console.log(Math.cbrt(27));         // 3 (cube root)
console.log(Math.sign(-5));         // -1
console.log(Math.sign(0));          // 0
console.log(Math.sign(5));          // 1`}
      output={`15
9
1
1024
12
3
-1
0
1`}
    />

    <H4>Random Numbers</H4>
    <CodeBlock
      code={`// Math.random() returns 0 to 0.999...
console.log(Math.random()); // e.g. 0.7381...

// Random integer between 1 and 6 (dice roll!)
function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}
console.log(rollDice()); // 1-6

// Random integer between min and max (inclusive)
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(randomInt(10, 20)); // 10-20`}
      output={`0.7381924...
4
15`}
    />
    <Tip>
      The formula for a random integer between <code>min</code> and{" "}
      <code>max</code> (inclusive) is:{" "}
      <code>Math.floor(Math.random() * (max - min + 1)) + min</code> — memorise
      this!
    </Tip>

    <H3>The Date Object</H3>
    <P>
      The <code>Date</code> object lets you work with dates and times.
    </P>
    <CodeBlock
      code={`// Current date and time
let now = new Date();
console.log(now); // e.g. Mon Jan 01 2025 10:30:00

// Specific date
let birthday = new Date("1995-06-15");
console.log(birthday);

// From numbers: new Date(year, month, day, hrs, mins, secs)
// Note: month is 0-indexed! (0 = January, 11 = December)
let date = new Date(2024, 0, 15); // January 15, 2024
console.log(date);`}
      output={`Mon Jan 01 2024 10:30:00 GMT+0000
Thu Jun 15 1995 00:00:00 GMT+0000
Mon Jan 15 2024 00:00:00 GMT+0000`}
    />

    <H4>Getting Date Parts</H4>
    <CodeBlock
      code={`let d = new Date("2024-07-20T15:30:00");

console.log(d.getFullYear()); // 2024
console.log(d.getMonth());    // 6  (July is month 6, 0-indexed!)
console.log(d.getDate());     // 20 (day of month)
console.log(d.getDay());      // 6  (Saturday: 0=Sun, 6=Sat)
console.log(d.getHours());    // 15
console.log(d.getMinutes());  // 30
console.log(d.getSeconds());  // 0`}
      output={`2024
6
20
6
15
30
0`}
    />
    <Warning>
      Months in JavaScript's Date are <strong>0-indexed</strong>! January = 0,
      December = 11. This trips up almost every developer at some point.
    </Warning>

    <H4>Formatting Dates</H4>
    <CodeBlock
      code={`let d = new Date("2024-01-15");

console.log(d.toDateString());
// "Mon Jan 15 2024"

console.log(d.toLocaleDateString("en-IN"));
// "15/1/2024"

console.log(d.toLocaleDateString("en-US"));
// "1/15/2024"

// Timestamp (milliseconds since Jan 1, 1970)
console.log(Date.now());
// 1705276800000 (example)

// Calculate days between two dates
let d1 = new Date("2024-01-01");
let d2 = new Date("2024-12-31");
let diff = d2 - d1; // milliseconds
let days = Math.floor(diff / (1000 * 60 * 60 * 24));
console.log(days + " days"); // "365 days"`}
      output={`Mon Jan 15 2024
15/1/2024
1/15/2024
1705276800000
365 days`}
    />
    <Note>
      For real-world date manipulation (timezones, formatting, date arithmetic),
      consider using a library like <strong>date-fns</strong> or{" "}
      <strong>Day.js</strong>. But understanding the native Date object is
      essential first!
    </Note>
  </>
);

// ─────────────────────────────────────────────
// TABLE OF CONTENTS DATA
// ─────────────────────────────────────────────
const sections = [
  { id: "s1", number: "01", title: "Introduction to JavaScript", icon: "🌐" },
  { id: "s2", number: "02", title: "How JavaScript Works", icon: "⚙️" },
  { id: "s3", number: "03", title: "Variables & Data Types", icon: "📦" },
  { id: "s4", number: "04", title: "Operators", icon: "🔢" },
  { id: "s5", number: "05", title: "Control Statements", icon: "🔀" },
  { id: "s6", number: "06", title: "Functions", icon: "🔧" },
  { id: "s7", number: "07", title: "Strings (Deep Dive)", icon: "📝" },
  { id: "s8", number: "08", title: "Arrays (Deep Dive)", icon: "📋" },
  { id: "s9", number: "09", title: "Objects (Deep Dive)", icon: "🏗️" },
  { id: "s10", number: "10", title: "Math & Date", icon: "🔢" },
];

const sectionContent = {
  s1: <S1_Intro />,
  s2: <S2_HowJSWorks />,
  s3: <S3_Variables />,
  s4: <S4_Operators />,
  s5: <S5_Control />,
  s6: <S6_Functions />,
  s7: <S7_Strings />,
  s8: <S8_Arrays />,
  s9: <S9_Objects />,
  s10: <S10_MathDate />,
};

// ─────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────
export default function Javascript1() {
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
      {/* ── HEADER ── */}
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
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚡</span>
                <span className="text-amber-400 font-black text-xl tracking-tight">
                  JS Master Course
                </span>
                <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-2 py-0.5 rounded-full border border-amber-500/40">
                  PART 1
                </span>
              </div>
              <p className="text-slate-500 text-xs mt-0.5">
                Beginner → Intermediate · 10 Sections
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-28 h-2 rounded-full bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="text-xs text-slate-400 font-mono">{pct}%</span>
            </div>
            <div className="text-xs text-slate-500">
              {progress.size}/{sections.length} done
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        {/* ── SIDEBAR ── */}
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
            <nav className="space-y-1">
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
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 group ${
                    activeSection === s.id
                      ? "bg-amber-500/15 border border-amber-500/30 text-amber-300"
                      : "hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-transparent"
                  }`}
                >
                  <span className="text-base flex-shrink-0">{s.icon}</span>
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
                    className={`flex-shrink-0 w-5 h-5 rounded-full border-2 transition-all ${
                      progress.has(s.id)
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-slate-600 hover:border-green-500"
                    } flex items-center justify-center`}
                    title="Mark as done"
                  >
                    {progress.has(s.id) && <span className="text-xs">✓</span>}
                  </button>
                </button>
              ))}
            </nav>

            <div className="mt-6 p-3 bg-slate-800/60 rounded-xl border border-slate-700">
              <p className="text-xs text-slate-400 mb-2 font-semibold">
                Your Progress
              </p>
              <div className="w-full h-2 rounded-full bg-slate-700 overflow-hidden mb-1">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p className="text-xs text-slate-500">
                {progress.size} of {sections.length} sections completed
              </p>
            </div>
          </div>
        </aside>

        {/* overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-20 bg-black/60 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── MAIN CONTENT ── */}
        <main className="flex-1 min-w-0 px-4 lg:px-8 py-8">
          {/* Hero */}
          <div className="mb-10 rounded-2xl overflow-hidden relative bg-gradient-to-br from-slate-800 via-slate-800 to-amber-900/30 border border-slate-700 p-8">
            <div className="absolute inset-0 opacity-5 pointer-events-none">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(0deg,transparent,transparent 40px,rgba(251,191,36,0.3) 40px,rgba(251,191,36,0.3) 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,rgba(251,191,36,0.3) 40px,rgba(251,191,36,0.3) 41px)",
                }}
              />
            </div>
            <div className="relative">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-green-500/20 text-green-400 text-xs font-bold px-3 py-1 rounded-full border border-green-500/30">
                  🟢 Beginner Friendly
                </span>
                <span className="bg-blue-500/20 text-blue-400 text-xs font-bold px-3 py-1 rounded-full border border-blue-500/30">
                  10 Sections
                </span>
                <span className="bg-purple-500/20 text-purple-400 text-xs font-bold px-3 py-1 rounded-full border border-purple-500/30">
                  Deep Coverage
                </span>
                <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-3 py-1 rounded-full border border-amber-500/30">
                  Part 1 of 3
                </span>
              </div>
              <h1 className="text-3xl lg:text-4xl font-black text-white mb-3 leading-tight">
                JavaScript Master Course
                <span className="block text-amber-400 text-2xl lg:text-3xl">
                  From Zero to Intermediate
                </span>
              </h1>
              <p className="text-slate-300 text-sm leading-7 max-w-2xl">
                Welcome! This course teaches JavaScript step by step — from
                absolute basics to building real programs. Click any section
                below to expand it. Take your time, read the code examples
                carefully, and try them yourself. You've got this! 🚀
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                {[
                  ["📖", "Read at your own pace"],
                  ["🧪", "Live code examples"],
                  ["💡", "Tips & warnings"],
                  ["✅", "Track your progress"],
                ].map(([icon, label]) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 text-sm text-slate-400"
                  >
                    <span>{icon}</span>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sections */}
          {sections.map((s) => (
            <Section
              key={s.id}
              id={s.id}
              number={s.number}
              title={s.title}
              icon={s.icon}
              activeSection={activeSection}
              setActiveSection={(id) => {
                setActiveSection(id);
                if (id) toggleProgress(id);
              }}
            >
              {sectionContent[s.id]}
            </Section>
          ))}

          {/* Footer */}
          <div className="mt-12 rounded-2xl bg-gradient-to-r from-amber-900/20 to-orange-900/20 border border-amber-700/30 p-8 text-center">
            <div className="text-4xl mb-3">🎉</div>
            <h2 className="text-xl font-black text-amber-400 mb-2">
              You've completed Part 1!
            </h2>
            <p className="text-slate-300 text-sm max-w-lg mx-auto leading-relaxed">
              You now know JavaScript fundamentals — variables, types,
              operators, control flow, functions, strings, arrays, objects, and
              the Math & Date APIs. Part 2 will cover DOM manipulation, events,
              async JS, promises, fetch API, and more!
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {[
                "Closures",
                "DOM API",
                "Events",
                "Promises",
                "Async/Await",
                "Fetch API",
                "ES Modules",
              ].map((topic) => (
                <span
                  key={topic}
                  className="bg-slate-800 border border-slate-700 text-slate-400 text-xs px-3 py-1.5 rounded-full"
                >
                  {topic} → Part 2
                </span>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
