import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const chapters = [
  {
    id: "ch1",
    num: "01",
    title: "Introduction to CSS",
    level: "Beginner",
    icon: "🎨",
    color: "emerald",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🎨"
          title="What is CSS?"
          subtitle="The language that makes the web beautiful"
        />

        <p className="text-slate-300 leading-relaxed">
          <strong className="text-white">CSS</strong> stands for{" "}
          <strong className="text-white">Cascading Style Sheets</strong>. It is
          a stylesheet language used to describe how HTML elements should look
          on screen — their colors, sizes, fonts, spacing, layout, and
          animations.
        </p>

        <p className="text-slate-300 leading-relaxed">
          Think of HTML as the skeleton of a web page, and CSS as the skin,
          clothes, and makeup. Without CSS, every website would look like a
          plain text document.
        </p>

        <CodeBlock
          label="Your first CSS"
          code={`/* This is a CSS rule */
body {
  background-color: #1a1a2e;
  color: white;
  font-family: 'Segoe UI', sans-serif;
}`}
        />

        <h3 className="text-lg font-bold text-white mt-6 mb-2">
          📅 Brief History of CSS
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { year: "1994", event: "CSS first proposed by Håkon Wium Lie" },
            { year: "1996", event: "CSS1 officially released by W3C" },
            {
              year: "1998",
              event: "CSS2 released — added positioning, media types",
            },
            {
              year: "2011+",
              event: "CSS3 — modules, animations, flexbox, grid",
            },
          ].map(({ year, event }) => (
            <div
              key={year}
              className="flex gap-3 bg-slate-700/40 rounded-xl p-3 border border-slate-600/30"
            >
              <span className="text-orange-400 font-mono font-bold text-sm shrink-0">
                {year}
              </span>
              <span className="text-slate-300 text-sm">{event}</span>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-bold text-white mt-6 mb-2">
          🌍 Why CSS Matters
        </h3>
        <ul className="space-y-2 text-slate-300 text-sm">
          {[
            "Controls layout — where elements go on a page",
            "Typography — fonts, sizes, line-height, spacing",
            "Colors and backgrounds — including gradients",
            "Animations and transitions — smooth, interactive UIs",
            "Responsive design — mobile, tablet, desktop support",
          ].map((item) => (
            <li key={item} className="flex gap-2 items-start">
              <span className="text-orange-400 mt-0.5">→</span>
              {item}
            </li>
          ))}
        </ul>

        <Callout type="tip" title="Real World Usage">
          Every website you visit uses CSS. From Google to Netflix to Instagram
          — CSS controls every pixel of how they look.
        </Callout>
      </div>
    ),
  },

  {
    id: "ch2",
    num: "02",
    title: "How CSS Works",
    level: "Beginner",
    icon: "⚙️",
    color: "sky",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="⚙️"
          title="How CSS Works Internally"
          subtitle="Browser rendering, DOM, CSSOM & the Cascade"
        />

        <h3 className="text-lg font-bold text-white">
          🖥️ Browser Rendering Process
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          When you load a webpage, here is what happens step by step:
        </p>

        <div className="space-y-2">
          {[
            {
              step: "1",
              title: "Parse HTML",
              desc: "Browser reads HTML and builds the DOM (Document Object Model) — a tree of all elements.",
            },
            {
              step: "2",
              title: "Parse CSS",
              desc: "Browser reads all CSS (inline, internal, external) and builds the CSSOM (CSS Object Model).",
            },
            {
              step: "3",
              title: "Render Tree",
              desc: "DOM + CSSOM are combined into a Render Tree — only visible elements are included.",
            },
            {
              step: "4",
              title: "Layout (Reflow)",
              desc: "Browser calculates the exact position and size of every element on screen.",
            },
            {
              step: "5",
              title: "Paint",
              desc: "Browser draws pixels — colors, text, borders, shadows — on screen.",
            },
            {
              step: "6",
              title: "Composite",
              desc: "Layers are combined and sent to your GPU for display.",
            },
          ].map(({ step, title, desc }) => (
            <div
              key={step}
              className="flex gap-3 bg-slate-700/30 rounded-xl p-3 border border-slate-600/20"
            >
              <span className="w-7 h-7 rounded-full bg-sky-500 text-white text-xs font-bold flex items-center justify-center shrink-0">
                {step}
              </span>
              <div>
                <p className="text-white text-sm font-semibold">{title}</p>
                <p className="text-slate-400 text-xs">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          🌊 What is the Cascade?
        </h3>
        <p className="text-slate-300 text-sm leading-relaxed">
          The "C" in CSS stands for{" "}
          <strong className="text-white">Cascading</strong>. It means: when
          multiple CSS rules target the same element, there are rules to decide
          which one wins.
        </p>
        <p className="text-slate-300 text-sm">
          Three factors decide the winner (in order of priority):
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              label: "1. Specificity",
              desc: "ID > Class > Element. More specific selector wins.",
              color: "bg-orange-500/20 border-orange-500/30 text-orange-300",
            },
            {
              label: "2. Source Order",
              desc: "If specificity is equal, the last rule in CSS wins.",
              color: "bg-sky-500/20 border-sky-500/30 text-sky-300",
            },
            {
              label: "3. Importance",
              desc: "!important overrides everything (use sparingly!).",
              color: "bg-red-500/20 border-red-500/30 text-red-300",
            },
          ].map(({ label, desc, color }) => (
            <div key={label} className={`rounded-xl p-3 border ${color}`}>
              <p className="font-bold text-sm mb-1">{label}</p>
              <p className="text-xs opacity-80">{desc}</p>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          🔢 Specificity Calculator
        </h3>
        <CodeBlock
          label="Specificity examples"
          code={`/* Specificity = (ID, Class, Element) */

p              { }  /* (0, 0, 1) = 1   */
.card          { }  /* (0, 1, 0) = 10  */
#header        { }  /* (1, 0, 0) = 100 */
#header .title { }  /* (1, 1, 0) = 110 */
style="..."       /* (1, 0, 0, 0) = 1000 — inline */
color: red !important;  /* Overrides ALL */`}
        />

        <Callout type="warn" title="Reflow is Expensive">
          Avoid changing layout properties (width, height, margin) frequently in
          JavaScript. It forces the browser to recalculate the entire layout
          (reflow), which is slow.
        </Callout>
      </div>
    ),
  },

  {
    id: "ch3",
    num: "03",
    title: "CSS Basics",
    level: "Beginner",
    icon: "📝",
    color: "violet",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="📝"
          title="CSS Basics"
          subtitle="Syntax, Comments & Linking CSS to HTML"
        />

        <h3 className="text-lg font-bold text-white">📐 CSS Syntax</h3>
        <p className="text-slate-300 text-sm">
          Every CSS rule has two parts: a{" "}
          <strong className="text-white">selector</strong> and a{" "}
          <strong className="text-white">declaration block</strong>.
        </p>

        <CodeBlock
          label="CSS Syntax Anatomy"
          code={`/* selector  {  property: value;  } */

h1 {
  color: red;          /* property: value */
  font-size: 32px;
  margin-bottom: 16px;
}

/* Multiple selectors */
h1, h2, h3 {
  font-family: 'Georgia', serif;
}`}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            {
              term: "Selector",
              def: "Targets the HTML element(s) you want to style",
              example: "h1, .card, #nav",
            },
            {
              term: "Property",
              def: "The aspect you want to change",
              example: "color, font-size, margin",
            },
            {
              term: "Value",
              def: "What you want to set the property to",
              example: "red, 16px, 2rem",
            },
          ].map(({ term, def, example }) => (
            <div
              key={term}
              className="bg-slate-700/30 border border-slate-600/30 rounded-xl p-3"
            >
              <p className="text-violet-400 font-bold text-sm mb-1">{term}</p>
              <p className="text-slate-300 text-xs mb-2">{def}</p>
              <code className="text-orange-300 text-xs bg-slate-800 px-2 py-0.5 rounded">
                {example}
              </code>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          💬 Comments in CSS
        </h3>
        <CodeBlock
          label="Comments"
          code={`/* This is a single-line comment */

/*
  This is a
  multi-line comment
*/

h1 {
  color: red; /* This changes the text color */
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🔗 3 Ways to Link CSS
        </h3>

        <CodeBlock
          label="1. Inline CSS (avoid for big projects)"
          code={`<h1 style="color: red; font-size: 24px;">Hello World</h1>`}
        />
        <Callout type="warn" title="Inline CSS Drawback">
          Inline styles are hard to maintain, can't be reused, and have very
          high specificity. Use sparingly!
        </Callout>

        <CodeBlock
          label="2. Internal CSS (in the HTML file)"
          code={`<head>
  <style>
    h1 {
      color: blue;
      font-size: 2rem;
    }
  </style>
</head>`}
        />

        <CodeBlock
          label="3. External CSS (Best Practice ✅)"
          code={`<!-- In HTML <head> -->
<link rel="stylesheet" href="styles.css">

/* In styles.css file */
h1 {
  color: green;
  font-size: 2rem;
}`}
        />

        <Callout type="tip" title="Always Use External CSS">
          External CSS is the professional way. It separates your HTML and CSS,
          making your code clean, reusable, and easy to maintain.
        </Callout>
      </div>
    ),
  },

  {
    id: "ch4",
    num: "04",
    title: "Selectors (Deep Dive)",
    level: "Beginner",
    icon: "🎯",
    color: "amber",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🎯"
          title="CSS Selectors"
          subtitle="The most important skill in CSS — targeting elements precisely"
        />

        <h3 className="text-lg font-bold text-white">🔤 Basic Selectors</h3>
        <CodeBlock
          label="Element, Class, ID"
          code={`/* Element selector — targets ALL <p> tags */
p { color: gray; }

/* Class selector — targets elements with class="card" */
.card { background: white; border-radius: 8px; }

/* ID selector — targets ONE element with id="header" */
#header { background: navy; height: 60px; }

/* Universal selector — targets EVERYTHING */
* { box-sizing: border-box; margin: 0; padding: 0; }`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🌲 Combinator Selectors
        </h3>
        <CodeBlock
          label="Descendant, Child, Sibling"
          code={`/* Descendant — any <p> inside .card (at any depth) */
.card p { font-size: 14px; }

/* Child (>) — only DIRECT children */
.card > h2 { color: navy; }

/* Adjacent Sibling (+) — first element immediately after */
h1 + p { font-size: 1.1rem; font-weight: bold; }

/* General Sibling (~) — ALL siblings after the element */
h1 ~ p { color: gray; }`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🏷️ Attribute Selectors
        </h3>
        <CodeBlock
          label="Attribute selectors"
          code={`/* Has the attribute */
input[type]         { border: 1px solid gray; }

/* Exact value */
input[type="text"]  { border-color: blue; }

/* Starts with */
a[href^="https"]    { color: green; }

/* Ends with */
a[href$=".pdf"]     { color: red; }

/* Contains */
img[src*="logo"]    { width: 100px; }`}
        />

        <h3 className="text-lg font-bold text-white mt-4">✨ Pseudo-classes</h3>
        <CodeBlock
          label="Pseudo-classes — based on state or position"
          code={`/* User interaction states */
a:hover   { color: orange; text-decoration: underline; }
a:focus   { outline: 2px solid blue; }
a:visited { color: purple; }
a:active  { color: red; }

/* Position-based */
li:first-child   { font-weight: bold; }
li:last-child    { border-bottom: none; }
li:nth-child(2)  { background: lightyellow; }
li:nth-child(odd){ background: #f5f5f5; }

/* Input states */
input:focus    { border-color: blue; box-shadow: 0 0 0 3px rgba(0,0,255,0.2); }
input:disabled { opacity: 0.5; cursor: not-allowed; }
input:checked  { accent-color: green; }

/* Structural */
p:not(.special) { color: gray; }  /* NOT selector */`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🎭 Pseudo-elements
        </h3>
        <p className="text-slate-300 text-sm">
          Pseudo-elements let you style a <em>part</em> of an element, or insert
          content before/after it.
        </p>
        <CodeBlock
          label="Pseudo-elements (double colon ::)"
          code={`/* Insert content before element */
.card::before {
  content: "★ ";
  color: gold;
}

/* Insert content after element */
.card::after {
  content: "";
  display: block;
  height: 2px;
  background: orange;
}

/* Style first line of a paragraph */
p::first-line { font-weight: bold; color: navy; }

/* Style first letter */
p::first-letter { font-size: 3rem; float: left; margin-right: 8px; }

/* Style selected text */
::selection { background: orange; color: white; }`}
        />

        <Callout type="tip" title=":: vs :">
          Use <code className="text-orange-300">::</code> for pseudo-elements
          (::before, ::after) and <code className="text-orange-300">:</code> for
          pseudo-classes (:hover, :focus). This helps distinguish between them!
        </Callout>

        <h3 className="text-lg font-bold text-white mt-4">
          📊 Selector Specificity Table
        </h3>
        <RefTable
          headers={["Selector", "Example", "Specificity"]}
          rows={[
            ["Universal", "* { }", "0"],
            ["Element", "p { }", "1"],
            ["Class", ".card { }", "10"],
            ["Attribute", "[type='text'] { }", "10"],
            ["Pseudo-class", ":hover { }", "10"],
            ["ID", "#nav { }", "100"],
            ["Inline style", "style='...'", "1000"],
            ["!important", "color: red !important", "Overrides all"],
          ]}
        />
      </div>
    ),
  },

  {
    id: "ch5",
    num: "05",
    title: "Colors & Units",
    level: "Beginner",
    icon: "🌈",
    color: "pink",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🌈"
          title="Colors & Units"
          subtitle="Every format you'll ever need"
        />

        <h3 className="text-lg font-bold text-white">🎨 Color Formats</h3>
        <CodeBlock
          label="All color formats"
          code={`/* Named colors */
color: red;
color: tomato;
color: cornflowerblue;

/* Hex — #RRGGBB or #RGB shorthand */
color: #ff5733;    /* orange-red */
color: #fff;       /* white (short for #ffffff) */
color: #000;       /* black */

/* RGB */
color: rgb(255, 87, 51);      /* red, green, blue (0-255) */
color: rgba(255, 87, 51, 0.5); /* + alpha (0-1) = 50% transparent */

/* HSL — Hue Saturation Lightness */
color: hsl(14, 100%, 60%);          /* vivid orange */
color: hsla(14, 100%, 60%, 0.8);    /* + alpha */

/* Modern: oklch (best for accessibility, 2024+) */
color: oklch(0.65 0.2 30);`}
        />

        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 my-3">
          {[
            { bg: "#ff5733", label: "#ff5733" },
            { bg: "#28a745", label: "#28a745" },
            { bg: "#007bff", label: "#007bff" },
            { bg: "hsl(280,70%,50%)", label: "hsl()" },
            { bg: "rgba(255,200,0,0.8)", label: "rgba()" },
            { bg: "#343a40", label: "#343a40" },
          ].map(({ bg, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div
                className="w-10 h-10 rounded-lg border border-white/10"
                style={{ background: bg }}
              />
              <span className="text-slate-400 text-xs font-mono">{label}</span>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-bold text-white mt-4">📏 CSS Units</h3>

        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-3">
          Absolute Units
        </h4>
        <CodeBlock
          label="Absolute (fixed size)"
          code={`/* px — pixels, most common absolute unit */
font-size: 16px;
width: 300px;

/* Others (rarely used in web) */
width: 1cm;   /* centimeters */
width: 1in;   /* inches (96px) */
width: 1pt;   /* points (1/72 inch) */`}
        />

        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-3">
          Relative Units
        </h4>
        <CodeBlock
          label="Relative (adapt to context)"
          code={`/* % — relative to parent element */
width: 50%;     /* 50% of parent's width */

/* em — relative to parent's font-size */
/* If parent font-size = 16px, then: */
font-size: 2em;   /* = 32px */
margin: 1.5em;    /* = 24px */

/* rem — relative to ROOT font-size (html element) */
/* Root = 16px by default */
font-size: 1.5rem;  /* = 24px — always consistent */

/* vw / vh — relative to viewport */
width: 100vw;   /* full screen width */
height: 100vh;  /* full screen height */
font-size: 4vw; /* 4% of screen width */

/* vmin / vmax */
font-size: 5vmin;  /* 5% of the smaller dimension */`}
        />

        <RefTable
          headers={["Unit", "Based on", "Use for"]}
          rows={[
            ["px", "Screen pixels", "Borders, box shadows, fixed layouts"],
            ["%", "Parent element", "Fluid widths, responsive layouts"],
            ["em", "Parent font-size", "Padding, margin, components"],
            ["rem", "Root (html) font-size", "Font sizes, spacing (preferred)"],
            ["vw", "Viewport width", "Full-width sections, fluid type"],
            ["vh", "Viewport height", "Full-height sections"],
            [
              "clamp()",
              "min + preferred + max",
              "Responsive font sizes (best!)",
            ],
          ]}
        />

        <Callout type="tip" title="Pro Tip — Use rem for font-size">
          Always use <code className="text-orange-300">rem</code> for font
          sizes. It respects the user's browser font size settings, making your
          site more accessible.
        </Callout>
      </div>
    ),
  },

  {
    id: "ch6",
    num: "06",
    title: "The Box Model",
    level: "Intermediate",
    icon: "📦",
    color: "orange",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="📦"
          title="The Box Model"
          subtitle="Every element is a box — master this, master CSS"
        />

        <p className="text-slate-300 text-sm leading-relaxed">
          Every HTML element is a rectangular box. The CSS Box Model describes
          the four layers that make up that box:{" "}
          <strong className="text-white">
            content → padding → border → margin
          </strong>
          .
        </p>

        {/* Visual Box Model Diagram */}
        <div className="flex justify-center py-4">
          <div className="border-2 border-dashed border-yellow-400/50 bg-yellow-400/10 p-4 rounded-lg text-center text-xs font-bold text-yellow-300">
            <div className="text-yellow-400/70 mb-1">MARGIN</div>
            <div className="border-4 border-blue-400/60 bg-blue-400/10 p-4 rounded">
              <div className="text-blue-300/80 mb-1">BORDER</div>
              <div className="border-2 border-dashed border-emerald-400/60 bg-emerald-400/10 p-4 rounded">
                <div className="text-emerald-300/80 mb-1">PADDING</div>
                <div className="bg-orange-500 text-white px-8 py-3 rounded text-sm font-bold shadow-lg">
                  CONTENT
                </div>
              </div>
            </div>
          </div>
        </div>

        <CodeBlock
          label="Box Model in code"
          code={`div {
  /* Content area */
  width: 200px;
  height: 100px;

  /* Padding — space INSIDE the border */
  padding: 20px;          /* all sides */
  padding: 10px 20px;     /* top/bottom  left/right */
  padding: 5px 10px 15px 20px; /* top right bottom left */

  /* Border — the edge of the element */
  border: 2px solid navy;
  border-radius: 8px;     /* rounded corners */

  /* Margin — space OUTSIDE the border */
  margin: 20px;
  margin: 0 auto;         /* center horizontally! */
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          ⚠️ box-sizing — The Most Important Property
        </h3>
        <p className="text-slate-300 text-sm">
          By default, <code className="text-orange-300">width</code> only sets
          the <em>content</em> width. Padding and border are{" "}
          <em>added on top</em> — which causes layout bugs.
        </p>

        <CodeBlock
          label="box-sizing difference"
          code={`/* DEFAULT: content-box (confusing!) */
div {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  /* ACTUAL width = 200 + 20+20 + 5+5 = 250px */
}

/* SOLUTION: border-box (always use this!) */
div {
  box-sizing: border-box;
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  /* ACTUAL width = 200px (padding + border included) */
}

/* Best practice — apply globally */
*, *::before, *::after {
  box-sizing: border-box;
}`}
        />

        <Callout type="danger" title="Always Set border-box Globally">
          Add <code className="text-orange-300">box-sizing: border-box</code> to
          all elements using the <code className="text-orange-300">*</code>{" "}
          selector. This prevents the most common CSS layout bugs.
        </Callout>

        <h3 className="text-lg font-bold text-white mt-4">
          🔧 Border Properties
        </h3>
        <CodeBlock
          label="Border details"
          code={`border: 1px solid red;           /* shorthand */
border-width: 2px;
border-style: solid | dashed | dotted | double | none;
border-color: #333;

/* Individual sides */
border-top: 3px solid blue;
border-bottom: 1px dashed gray;

/* Rounded corners */
border-radius: 8px;              /* all corners */
border-radius: 50%;              /* perfect circle */
border-radius: 4px 16px;         /* top-left/right  bottom-right/left */`}
        />

        <h3 className="text-lg font-bold text-white mt-4">📐 Margin Tricks</h3>
        <CodeBlock
          label="Margin tricks"
          code={`/* Center a block element horizontally */
.container {
  width: 800px;
  margin: 0 auto;   /* top/bottom=0, left/right=auto */
}

/* Margin collapse! — top+bottom margins of siblings merge */
p { margin-bottom: 20px; }
h2 { margin-top: 30px; }
/* Gap between them = 30px (not 50px!) */

/* Fix: use padding on parent or add overflow:hidden */`}
        />
      </div>
    ),
  },

  {
    id: "ch7",
    num: "07",
    title: "Typography",
    level: "Beginner",
    icon: "✍️",
    color: "teal",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="✍️"
          title="Typography"
          subtitle="Make your text beautiful and readable"
        />

        <CodeBlock
          label="Font properties"
          code={`/* Font family — always provide fallbacks */
font-family: 'Poppins', Arial, sans-serif;
font-family: 'Georgia', 'Times New Roman', serif;
font-family: 'Courier New', monospace;

/* Font size */
font-size: 16px;     /* absolute */
font-size: 1rem;     /* relative to root (best practice) */
font-size: 1.125em;  /* relative to parent */

/* Font weight */
font-weight: normal;  /* = 400 */
font-weight: bold;    /* = 700 */
font-weight: 300;     /* light */
font-weight: 900;     /* black / extra bold */

/* Font style */
font-style: normal | italic | oblique;`}
        />

        <CodeBlock
          label="Text properties"
          code={`/* Text alignment */
text-align: left | center | right | justify;

/* Line height — space between lines */
line-height: 1;      /* exact font-size */
line-height: 1.5;    /* 1.5x font-size (recommended) */
line-height: 24px;   /* absolute */

/* Letter and word spacing */
letter-spacing: 0.05em;  /* slightly spread letters */
word-spacing: 0.2em;

/* Text decoration */
text-decoration: none;          /* remove link underline */
text-decoration: underline;
text-decoration: line-through;

/* Text transform */
text-transform: uppercase;
text-transform: capitalize;
text-transform: lowercase;

/* Text overflow (for truncation) */
white-space: nowrap;
overflow: hidden;
text-overflow: ellipsis;  /* shows "..." */`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🌐 Using Google Fonts
        </h3>
        <CodeBlock
          label="Importing Google Fonts"
          code={`/* In your HTML <head> */
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">

/* Then use in CSS */
body {
  font-family: 'Poppins', sans-serif;
}

h1 { font-weight: 700; }
p  { font-weight: 400; }`}
        />

        <Callout type="tip" title="Typography Best Practices">
          <ul className="text-sm space-y-1 mt-1">
            <li>→ Keep body text at 16px minimum for readability</li>
            <li>→ Use line-height: 1.5–1.7 for body text</li>
            <li>→ Limit font families to 2 (one for headings, one for body)</li>
            <li>→ Use rem for font-size, not px, for accessibility</li>
          </ul>
        </Callout>
      </div>
    ),
  },

  {
    id: "ch8",
    num: "08",
    title: "Backgrounds",
    level: "Intermediate",
    icon: "🖼️",
    color: "fuchsia",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🖼️"
          title="Backgrounds"
          subtitle="Colors, images, gradients & more"
        />

        <CodeBlock
          label="Background properties"
          code={`/* Solid color */
background-color: #1a1a2e;
background-color: rgba(0,0,0,0.5); /* semi-transparent */

/* Background image */
background-image: url('hero.jpg');
background-size: cover;     /* fill the whole area */
background-size: contain;   /* show the whole image */
background-size: 300px 200px; /* custom size */
background-position: center center;
background-repeat: no-repeat;
background-attachment: fixed; /* parallax effect! */`}
        />

        <CodeBlock
          label="CSS Gradients"
          code={`/* Linear gradient */
background: linear-gradient(to right, #ff5733, #ffd700);
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
background: linear-gradient(
  to bottom,
  rgba(0,0,0,0) 0%,
  rgba(0,0,0,0.8) 100%
); /* dark overlay over image */

/* Radial gradient (circular) */
background: radial-gradient(circle, #f7b731, #e55039);

/* Multiple backgrounds! */
background:
  linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
  url('hero.jpg') center/cover no-repeat;`}
        />

        {/* Live gradient demos */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { bg: "linear-gradient(135deg,#667eea,#764ba2)", label: "Purple" },
            { bg: "linear-gradient(135deg,#f093fb,#f5576c)", label: "Pink" },
            { bg: "linear-gradient(135deg,#4facfe,#00f2fe)", label: "Sky" },
            { bg: "linear-gradient(135deg,#43e97b,#38f9d7)", label: "Mint" },
          ].map(({ bg, label }) => (
            <div
              key={label}
              className="rounded-xl h-20 flex items-end p-2"
              style={{ background: bg }}
            >
              <span className="text-white text-xs font-bold bg-black/30 px-2 py-0.5 rounded">
                {label}
              </span>
            </div>
          ))}
        </div>

        <Callout type="tip" title="Shorthand background">
          You can combine all background properties in one line:{" "}
          <code className="text-orange-300">
            background: url('img.jpg') center/cover no-repeat;
          </code>
        </Callout>
      </div>
    ),
  },

  {
    id: "ch9",
    num: "09",
    title: "Display & Visibility",
    level: "Intermediate",
    icon: "👁️",
    color: "cyan",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="👁️"
          title="Display & Visibility"
          subtitle="Controlling how elements appear and flow"
        />

        <CodeBlock
          label="display property"
          code={`/* Block — takes full width, starts on new line */
display: block;   /* div, p, h1, h2, section... */

/* Inline — only takes content width, no line break */
display: inline;  /* span, a, strong, em... */

/* Inline-block — inline but accepts width/height */
display: inline-block;  /* Great for buttons! */

/* None — completely removes from layout */
display: none;  /* element is invisible AND takes no space */

/* Flex — enable flexbox layout */
display: flex;

/* Grid — enable grid layout */
display: grid;`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          display:none vs visibility:hidden
        </h3>
        <RefTable
          headers={["Property", "Element visible?", "Takes up space?"]}
          rows={[
            ["display: none", "No", "No (removed from flow)"],
            ["visibility: hidden", "No", "Yes (space preserved)"],
            ["opacity: 0", "No (transparent)", "Yes (space preserved)"],
          ]}
        />

        <CodeBlock
          label="Overflow — controlling content that spills out"
          code={`overflow: visible; /* default — content spills out */
overflow: hidden;  /* clips extra content */
overflow: scroll;  /* always shows scrollbar */
overflow: auto;    /* scrollbar only when needed */

/* Control axes separately */
overflow-x: hidden; /* hide horizontal overflow */
overflow-y: scroll; /* scroll vertical */`}
        />
      </div>
    ),
  },

  {
    id: "ch10",
    num: "10",
    title: "Flexbox (Deep Dive)",
    level: "Intermediate",
    icon: "🧲",
    color: "blue",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🧲"
          title="CSS Flexbox"
          subtitle="The most useful layout tool in CSS — master it completely"
        />

        <p className="text-slate-300 text-sm">
          Flexbox is a <strong className="text-white">one-dimensional</strong>{" "}
          layout system — it works in either a row OR a column. You apply it to
          the <strong className="text-white">parent container</strong> and the
          child items respond automatically.
        </p>

        <CodeBlock
          label="Enabling Flexbox"
          code={`/* Turn any element into a flex container */
.container {
  display: flex;
  flex-direction: row;    /* default — items go LEFT to RIGHT */
  /* flex-direction: column; — items go TOP to BOTTOM */
  /* flex-direction: row-reverse; */
  /* flex-direction: column-reverse; */
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🎛️ Container Properties
        </h3>
        <CodeBlock
          label="Flex container properties"
          code={`/* justify-content — align on MAIN AXIS (horizontal by default) */
justify-content: flex-start;    /* default — pack to start */
justify-content: flex-end;      /* pack to end */
justify-content: center;        /* center all items */
justify-content: space-between; /* equal space between */
justify-content: space-around;  /* equal space around */
justify-content: space-evenly;  /* equal space everywhere */

/* align-items — align on CROSS AXIS (vertical by default) */
align-items: stretch;           /* default — fill container height */
align-items: flex-start;        /* align to top */
align-items: flex-end;          /* align to bottom */
align-items: center;            /* center vertically */
align-items: baseline;          /* align text baselines */

/* flex-wrap — what happens when items overflow */
flex-wrap: nowrap;  /* default — force single line */
flex-wrap: wrap;    /* wrap to next line */

/* gap — space between items */
gap: 16px;
column-gap: 20px;
row-gap: 10px;`}
        />

        {/* Live Flex Demos */}
        <h3 className="text-lg font-bold text-white mt-4">
          🎪 Live Flex Demos
        </h3>
        <div className="space-y-3">
          {[
            {
              label: "justify-content: space-between",
              style: { display: "flex", justifyContent: "space-between" },
            },
            {
              label: "justify-content: center",
              style: { display: "flex", justifyContent: "center", gap: "8px" },
            },
            {
              label: "align-items: center (fixed height)",
              style: {
                display: "flex",
                alignItems: "center",
                height: "80px",
                gap: "8px",
              },
            },
          ].map(({ label, style }) => (
            <div key={label}>
              <p className="text-xs text-slate-400 font-mono mb-1">{label}</p>
              <div
                className="bg-blue-950/50 border border-blue-400/20 rounded-xl p-3"
                style={style}
              >
                {["Item 1", "Item 2", "Item 3"].map((i) => (
                  <div
                    key={i}
                    className="bg-blue-500 text-white text-xs font-bold px-3 py-2 rounded-lg"
                  >
                    {i}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          📦 Flex Item Properties
        </h3>
        <CodeBlock
          label="Flex item properties"
          code={`/* flex-grow — how much space to take up */
.item { flex-grow: 0; }    /* default — don't grow */
.item { flex-grow: 1; }    /* take equal share of space */

/* flex-shrink — can it shrink when space is tight? */
.item { flex-shrink: 0; }  /* don't shrink (keep fixed) */
.item { flex-shrink: 1; }  /* default — can shrink */

/* flex-basis — initial size before growing/shrinking */
.item { flex-basis: 200px; }
.item { flex-basis: auto; }   /* default */

/* Shorthand */
.item { flex: 1; }            /* grow:1, shrink:1, basis:0 */
.item { flex: 0 0 200px; }    /* fixed 200px width */

/* align-self — override align-items for ONE item */
.special { align-self: flex-end; }

/* order — change visual order without changing HTML */
.first  { order: -1; }  /* move to front */
.last   { order: 99; }  /* move to back */`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🏗️ Real-World Flex Layouts
        </h3>
        <CodeBlock
          label="Perfect center (classic)"
          code={`/* Center anything perfectly */
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}`}
        />

        <CodeBlock
          label="Navbar layout"
          code={`.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  height: 64px;
  background: #1a1a2e;
}

.nav-logo { font-size: 1.5rem; font-weight: bold; color: white; }
.nav-links { display: flex; gap: 1.5rem; list-style: none; }
.nav-cta   { margin-left: auto; }`}
        />

        <Callout type="tip" title="Flexbox Mental Model">
          Always think in terms of the <strong>main axis</strong> (direction of
          flex) and <strong>cross axis</strong> (perpendicular).{" "}
          <code className="text-orange-300">justify-content</code> controls the
          main axis, <code className="text-orange-300">align-items</code>{" "}
          controls the cross axis.
        </Callout>
      </div>
    ),
  },

  {
    id: "ch11",
    num: "11",
    title: "CSS Grid (Advanced)",
    level: "Advanced",
    icon: "🔲",
    color: "violet",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🔲"
          title="CSS Grid"
          subtitle="Two-dimensional layout — rows AND columns together"
        />

        <p className="text-slate-300 text-sm">
          Grid is <strong className="text-white">two-dimensional</strong> — it
          handles rows AND columns at the same time. While Flexbox is best for
          1D (rows OR columns), Grid is best for full page layouts.
        </p>

        <CodeBlock
          label="Grid basics"
          code={`/* Enable grid */
.container {
  display: grid;

  /* Define columns */
  grid-template-columns: 200px 1fr 200px;  /* 3 columns */
  grid-template-columns: repeat(3, 1fr);    /* 3 equal columns */
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); /* responsive! */

  /* Define rows */
  grid-template-rows: auto 1fr auto;  /* header + content + footer */

  /* Gap between cells */
  gap: 20px;
  column-gap: 20px;
  row-gap: 10px;
}`}
        />

        {/* Live grid demo */}
        <div className="bg-violet-950/40 border border-violet-400/20 rounded-xl p-4">
          <p className="text-xs text-slate-400 font-mono mb-3">
            grid-template-columns: repeat(3, 1fr)
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "8px",
            }}
          >
            {["1", "2", "3", "4", "5", "6"].map((n) => (
              <div
                key={n}
                className="bg-violet-500 text-white text-sm font-bold p-3 rounded-lg text-center"
              >
                {n}
              </div>
            ))}
          </div>
        </div>

        <CodeBlock
          label="Placing items on the grid"
          code={`/* Place item by grid line numbers */
.header {
  grid-column: 1 / 4;    /* span from line 1 to line 4 (full width) */
  grid-row: 1 / 2;
}

/* Span shorthand */
.sidebar { grid-column: span 1; grid-row: span 2; }
.main    { grid-column: span 2; }

/* Named areas — easiest to understand! */
.container {
  grid-template-areas:
    "header  header  header"
    "sidebar main    main"
    "footer  footer  footer";
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }`}
        />

        <CodeBlock
          label="The fr unit (fraction)"
          code={`/* fr = fraction of available space */
grid-template-columns: 1fr 2fr 1fr;
/* Column 2 gets TWICE the space of columns 1 and 3 */

/* Mix fixed and flexible */
grid-template-columns: 250px 1fr;  /* fixed sidebar + flexible main */`}
        />

        <CodeBlock
          label="Responsive grid without media queries"
          code={`/* Magic responsive grid */
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}
/* Creates as many 280px+ columns as will fit — auto responsive! */`}
        />

        <Callout type="tip" title="Grid vs Flexbox — When to use which?">
          <ul className="text-sm space-y-1 mt-1">
            <li>
              <strong>Flexbox:</strong> Navigation bars, card rows, centering
              elements, 1D layouts
            </li>
            <li>
              <strong>Grid:</strong> Full page layouts, image galleries,
              dashboard layouts, 2D layouts
            </li>
            <li>
              <strong>Tip:</strong> Use them together! Grid for the outer
              layout, Flexbox inside cards.
            </li>
          </ul>
        </Callout>
      </div>
    ),
  },

  {
    id: "ch12",
    num: "12",
    title: "Positioning",
    level: "Intermediate",
    icon: "📍",
    color: "rose",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="📍"
          title="CSS Positioning"
          subtitle="Controlling exactly where elements live on screen"
        />

        <RefTable
          headers={["Position", "Flow?", "Offset from", "Use case"]}
          rows={[
            ["static", "Yes (default)", "N/A", "Normal page flow"],
            [
              "relative",
              "Yes",
              "Its own normal position",
              "Small nudges, z-index",
            ],
            [
              "absolute",
              "No",
              "Nearest positioned ancestor",
              "Tooltips, badges, overlays",
            ],
            [
              "fixed",
              "No",
              "Viewport (browser window)",
              "Sticky navbars, floating buttons",
            ],
            ["sticky", "Both!", "Scroll position", "Table headers, sidebars"],
          ]}
        />

        <CodeBlock
          label="All position types"
          code={`/* static — default, follows normal flow */
.box { position: static; }

/* relative — moves relative to WHERE IT WOULD BE */
.box {
  position: relative;
  top: 10px;    /* move down 10px */
  left: 20px;   /* move right 20px */
  /* OTHER ELEMENTS STAY IN THEIR ORIGINAL PLACE */
}

/* absolute — positioned relative to nearest non-static ancestor */
.parent { position: relative; }  /* anchor point */
.child {
  position: absolute;
  top: 0; right: 0;  /* place at top-right of parent */
}

/* fixed — always relative to the BROWSER WINDOW */
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 1000;
}

/* sticky — normal flow until scroll threshold, then sticks */
.header {
  position: sticky;
  top: 0;  /* sticks when 0px from top of viewport */
  z-index: 100;
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🎚️ Z-Index — Stacking Order
        </h3>
        <CodeBlock
          label="z-index"
          code={`/* z-index controls which element appears ON TOP */
/* Higher number = closer to front */

.modal-overlay { z-index: 100; position: fixed; }
.modal-box     { z-index: 101; position: relative; }
.dropdown      { z-index: 50;  position: absolute; }
.navbar        { z-index: 1000; position: fixed; }

/* z-index ONLY works on positioned elements! */
/* (position: relative, absolute, fixed, or sticky) */`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🎯 Common Positioning Patterns
        </h3>
        <CodeBlock
          label="Center an absolute element"
          code={`/* Classic center trick */
.overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

/* Modern: inset shorthand + margin auto */
.overlay {
  position: absolute;
  inset: 0;           /* top:0, right:0, bottom:0, left:0 */
  margin: auto;
  width: fit-content;
  height: fit-content;
}`}
        />
      </div>
    ),
  },

  {
    id: "ch13",
    num: "13",
    title: "Responsive Design",
    level: "Advanced",
    icon: "📱",
    color: "green",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="📱"
          title="Responsive Design"
          subtitle="Build once — works on any screen size"
        />

        <p className="text-slate-300 text-sm">
          Responsive design means your website looks great on all devices —
          phones, tablets, laptops, and desktops. The key tools are{" "}
          <strong className="text-white">media queries</strong>.
        </p>

        <h3 className="text-lg font-bold text-white">📐 Media Queries</h3>
        <CodeBlock
          label="Media query syntax"
          code={`/* Apply styles ONLY when condition is true */
@media (max-width: 768px) {
  /* Styles for screens 768px wide OR LESS */
  .sidebar { display: none; }
  .main { width: 100%; }
}

/* Min-width (mobile-first approach) */
@media (min-width: 640px) {
  /* Styles for 640px and UP */
}

/* Multiple conditions */
@media (min-width: 640px) and (max-width: 1024px) {
  /* Tablet only */
}

/* Orientation */
@media (orientation: landscape) { }
@media (orientation: portrait)  { }

/* Dark mode! */
@media (prefers-color-scheme: dark) {
  body { background: #111; color: #eee; }
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          📏 Common Breakpoints
        </h3>
        <RefTable
          headers={["Name", "Width", "Devices"]}
          rows={[
            ["Mobile (XS)", "< 480px", "Small phones"],
            ["Mobile (SM)", "480–640px", "Large phones"],
            ["Tablet", "640–768px", "Tablets portrait"],
            ["Tablet (LG)", "768–1024px", "Tablets landscape"],
            ["Desktop", "1024–1280px", "Laptops, small desktops"],
            ["Large (XL)", "1280–1536px", "Large desktops"],
            ["2XL", "> 1536px", "Wide monitors"],
          ]}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          📱 Mobile-First Approach (Best Practice)
        </h3>
        <CodeBlock
          label="Mobile-first with min-width"
          code={`/* Start with mobile styles (no media query) */
.container {
  padding: 1rem;
  flex-direction: column;
}

/* Then add styles for larger screens */
@media (min-width: 768px) {
  .container {
    padding: 2rem;
    flex-direction: row;
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
  }
}`}
        />

        <Callout type="tip" title="Always Start Mobile-First">
          Design for the smallest screen first, then add complexity for larger
          screens. This results in better performance and simpler code. It's the
          industry standard.
        </Callout>

        <h3 className="text-lg font-bold text-white mt-4">
          🔧 Responsive Utilities
        </h3>
        <CodeBlock
          label="Responsive images & text"
          code={`/* Responsive image */
img { max-width: 100%; height: auto; }

/* Fluid typography with clamp() */
font-size: clamp(1rem, 2.5vw, 2rem);
/* min=1rem, preferred=2.5vw, max=2rem */

/* Responsive container */
.container {
  width: min(90%, 1200px);  /* 90% of screen, max 1200px */
  margin: 0 auto;
}`}
        />
      </div>
    ),
  },

  {
    id: "ch14",
    num: "14",
    title: "Transitions & Animations",
    level: "Advanced",
    icon: "✨",
    color: "yellow",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="✨"
          title="Transitions & Animations"
          subtitle="Bring your UI to life"
        />

        <h3 className="text-lg font-bold text-white">🔄 CSS Transitions</h3>
        <p className="text-slate-300 text-sm">
          Transitions create smooth changes between two states (e.g., default →
          hover).
        </p>
        <CodeBlock
          label="Transitions"
          code={`/* Syntax: property duration timing-function delay */
button {
  background: #3498db;
  transition: background 0.3s ease;
}

button:hover {
  background: #2980b9;
}

/* Transition multiple properties */
.card {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 16px 32px rgba(0,0,0,0.2);
}

/* Transition ALL properties */
.element { transition: all 0.3s ease; }  /* use sparingly */

/* Timing functions */
transition-timing-function: ease;         /* default */
transition-timing-function: linear;       /* constant speed */
transition-timing-function: ease-in;      /* slow start */
transition-timing-function: ease-out;     /* slow end */
transition-timing-function: ease-in-out;  /* slow start and end */
transition-timing-function: cubic-bezier(0.68, -0.55, 0.27, 1.55); /* bounce! */`}
        />

        {/* Live hover demo */}
        <div className="flex gap-4 flex-wrap my-2">
          {[
            {
              label: "Lift",
              cls: "bg-blue-500 hover:bg-blue-600 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:shadow-blue-500/30",
            },
            {
              label: "Scale",
              cls: "bg-emerald-500 hover:bg-emerald-600 transition-all duration-300 hover:scale-110",
            },
            {
              label: "Glow",
              cls: "bg-orange-500 hover:bg-orange-400 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/50",
            },
          ].map(({ label, cls }) => (
            <button
              key={label}
              className={`text-white font-bold px-5 py-2.5 rounded-xl text-sm ${cls}`}
            >
              Hover: {label}
            </button>
          ))}
        </div>

        <h3 className="text-lg font-bold text-white mt-4">
          🎬 CSS Animations (Keyframes)
        </h3>
        <CodeBlock
          label="Keyframe animations"
          code={`/* Step 1: Define the animation */
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50%       { transform: scale(1.05); }
}

@keyframes slideIn {
  0%   { transform: translateX(-100%); opacity: 0; }
  100% { transform: translateX(0);     opacity: 1; }
}

/* Step 2: Apply the animation */
.card {
  animation-name: fadeIn;
  animation-duration: 0.6s;
  animation-timing-function: ease-out;
  animation-delay: 0.2s;
  animation-fill-mode: both;    /* keep end state after animation */
  animation-iteration-count: 1; /* or 'infinite' */

  /* Shorthand */
  animation: fadeIn 0.6s ease-out 0.2s both;
}`}
        />

        <Callout
          type="tip"
          title="Performance Tip — Animate only these properties"
        >
          For smooth 60fps animations, only animate{" "}
          <code className="text-orange-300">transform</code> and{" "}
          <code className="text-orange-300">opacity</code>. Animating width,
          height, margin, or padding causes expensive reflows!
        </Callout>
      </div>
    ),
  },

  {
    id: "ch15",
    num: "15",
    title: "CSS Transforms",
    level: "Advanced",
    icon: "🔄",
    color: "indigo",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🔄"
          title="CSS Transforms"
          subtitle="Move, rotate, scale, and skew elements"
        />

        <CodeBlock
          label="All transform functions"
          code={`/* Translate — move without affecting layout */
transform: translateX(50px);    /* move right 50px */
transform: translateY(-20px);   /* move up 20px */
transform: translate(50px, -20px);  /* move right & up */
transform: translate(-50%, -50%);   /* centering trick! */

/* Scale — resize */
transform: scale(1.2);      /* 120% size */
transform: scale(0.8);      /* shrink to 80% */
transform: scaleX(1.5);     /* only horizontal */
transform: scaleY(0.5);     /* only vertical */

/* Rotate */
transform: rotate(45deg);   /* clockwise 45° */
transform: rotate(-90deg);  /* counter-clockwise */

/* Skew — slant */
transform: skewX(20deg);
transform: skewY(-10deg);

/* Combine multiple transforms */
transform: translate(-50%, -50%) scale(1.2) rotate(10deg);

/* 3D Transforms */
transform: rotateX(45deg);   /* flip forward */
transform: rotateY(180deg);  /* card flip! */
transform: perspective(500px) rotateY(30deg);`}
        />

        <h3 className="text-lg font-bold text-white mt-4">transform-origin</h3>
        <CodeBlock
          label="Change the pivot point"
          code={`/* Default: transform-origin: center center */

.arrow { transform-origin: left center; }  /* rotate from left side */
.icon  { transform-origin: top right; }    /* scale from top-right corner */

/* Useful for dropdown arrows, accordion toggles */
.arrow.open {
  transform: rotate(180deg);
  transform-origin: center;
}`}
        />

        {/* Interactive transform demos */}
        <div className="grid grid-cols-3 gap-3 my-2">
          {[
            { label: "rotate(45deg)", style: { transform: "rotate(45deg)" } },
            { label: "scale(1.3)", style: { transform: "scale(1.3)" } },
            { label: "skewX(20deg)", style: { transform: "skewX(20deg)" } },
          ].map(({ label, style }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-3 bg-slate-700/30 rounded-xl p-4"
            >
              <div
                className="w-12 h-12 bg-indigo-500 rounded-lg"
                style={style}
              />
              <code className="text-indigo-300 text-xs">{label}</code>
            </div>
          ))}
        </div>
      </div>
    ),
  },

  {
    id: "ch16",
    num: "16",
    title: "Advanced CSS",
    level: "Pro",
    icon: "🚀",
    color: "orange",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🚀"
          title="Advanced CSS"
          subtitle="Variables, calc(), clamp(), filters & more"
        />

        <h3 className="text-lg font-bold text-white">
          🎨 CSS Custom Properties (Variables)
        </h3>
        <CodeBlock
          label="CSS Variables"
          code={`/* Define variables in :root (global scope) */
:root {
  --color-primary:   #3498db;
  --color-secondary: #2ecc71;
  --color-text:      #333333;
  --spacing-sm:      8px;
  --spacing-md:      16px;
  --spacing-lg:      32px;
  --border-radius:   8px;
  --font-size-base:  1rem;
}

/* Use them anywhere */
.button {
  background: var(--color-primary);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--border-radius);
}

/* Override for dark mode! */
[data-theme="dark"] {
  --color-text: #ffffff;
  --color-bg:   #111111;
}

/* Fallback value */
color: var(--color-accent, orange); /* uses orange if undefined */`}
        />

        <h3 className="text-lg font-bold text-white mt-4">🧮 calc()</h3>
        <CodeBlock
          label="CSS calc() — do math in CSS"
          code={`/* Mix units in calculations! */
width: calc(100% - 40px);        /* full width minus 40px */
width: calc(50% - var(--gap));   /* can use variables! */
margin-top: calc(1rem * 2.5);
height: calc(100vh - 64px);      /* full screen minus navbar */

/* Use case: full-width minus sidebar */
.main {
  width: calc(100% - var(--sidebar-width));
  margin-left: var(--sidebar-width);
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">📐 clamp()</h3>
        <CodeBlock
          label="clamp(min, preferred, max)"
          code={`/* clamp(minimum, preferred, maximum) */

/* Fluid typography — no media queries needed! */
font-size: clamp(1rem, 2.5vw, 2rem);
/* min: 1rem | grows with screen | max: 2rem */

padding: clamp(1rem, 5%, 3rem);
width: clamp(280px, 80%, 800px);`}
        />

        <h3 className="text-lg font-bold text-white mt-4">🖼️ object-fit</h3>
        <CodeBlock
          label="object-fit for images"
          code={`img {
  width: 300px;
  height: 200px;
  object-fit: cover;    /* fill box, crop excess (most common) */
  object-fit: contain;  /* fit inside box, letterbox */
  object-fit: fill;     /* stretch to fill (distorted) */
  object-fit: none;     /* original size */
  object-position: center top;  /* where to focus when cropping */
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">🎭 CSS Filters</h3>
        <CodeBlock
          label="filter property"
          code={`/* Apply visual effects to elements */
img {
  filter: grayscale(100%);       /* black and white */
  filter: blur(4px);             /* blur */
  filter: brightness(1.2);       /* 20% brighter */
  filter: contrast(1.5);         /* more contrast */
  filter: saturate(0.5);         /* less saturated */
  filter: sepia(80%);            /* vintage look */
  filter: invert(1);             /* invert colors (dark mode hack) */

  /* Combine filters! */
  filter: brightness(0.8) saturate(1.3) contrast(1.1);

  /* Hover to reveal color */
  filter: grayscale(1);
  transition: filter 0.4s;
}
img:hover { filter: grayscale(0); }`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          🔲 CSS Logical Properties (Modern)
        </h3>
        <CodeBlock
          label="Logical properties for internationalization"
          code={`/* Instead of left/right (direction-dependent): */
margin-inline-start: 1rem;   /* = margin-left in LTR */
margin-inline-end:   1rem;   /* = margin-right in LTR */
padding-block-start: 1rem;   /* = padding-top */
padding-block-end:   1rem;   /* = padding-bottom */

/* Auto works for both LTR and RTL languages! */
margin-inline: auto;  /* center horizontally */`}
        />
      </div>
    ),
  },

  {
    id: "ch17",
    num: "17",
    title: "Best Practices",
    level: "Pro",
    icon: "🏆",
    color: "emerald",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🏆"
          title="CSS Best Practices"
          subtitle="Write professional, maintainable, and performant CSS"
        />

        <h3 className="text-lg font-bold text-white">📁 File Organization</h3>
        <CodeBlock
          label="Recommended file structure"
          code={`/* Organize CSS in layers */

/* 1. Reset / Normalize */
/* 2. Variables (custom properties) */
/* 3. Base styles (html, body, typography) */
/* 4. Layout (containers, grids) */
/* 5. Components (cards, buttons, forms) */
/* 6. Utilities (helper classes) */
/* 7. Media queries (or use mobile-first throughout) */`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          ✍️ Naming Conventions — BEM
        </h3>
        <CodeBlock
          label="BEM: Block__Element--Modifier"
          code={`/* BEM naming: Block__Element--Modifier */

/* Block — a standalone component */
.card { }

/* Element — part of the block (double underscore) */
.card__title { }
.card__image { }
.card__body  { }
.card__footer { }

/* Modifier — variant or state (double hyphen) */
.card--featured  { }   /* featured variant */
.card--dark      { }   /* dark theme */
.card__title--large { } /* large title */`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          ⚡ Performance Tips
        </h3>
        <ul className="space-y-2">
          {[
            {
              icon: "✅",
              tip: "Use transform & opacity for animations (GPU-accelerated)",
            },
            {
              icon: "✅",
              tip: "Avoid universal selectors (*) in complex selectors",
            },
            {
              icon: "✅",
              tip: "Use will-change: transform sparingly on animated elements",
            },
            {
              icon: "✅",
              tip: "Load web fonts with font-display: swap to prevent invisible text",
            },
            {
              icon: "✅",
              tip: "Minimize CSS file size — remove unused styles",
            },
            {
              icon: "❌",
              tip: "Don't use @import inside CSS files (blocks rendering)",
            },
            {
              icon: "❌",
              tip: "Don't use !important regularly — it makes debugging hell",
            },
            {
              icon: "❌",
              tip: "Don't use IDs for styling — too specific, hard to override",
            },
          ].map(({ icon, tip }) => (
            <li
              key={tip}
              className="flex gap-2 items-start text-sm text-slate-300"
            >
              <span>{icon}</span>
              {tip}
            </li>
          ))}
        </ul>

        <h3 className="text-lg font-bold text-white mt-4">
          ♿ Accessibility in CSS
        </h3>
        <CodeBlock
          label="Accessible CSS patterns"
          code={`/* Never remove focus styles — keyboard users need them */
:focus { outline: 2px solid blue; outline-offset: 2px; }
:focus:not(:focus-visible) { outline: none; } /* only show for keyboard */

/* Respect user preferences */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

/* High contrast mode support */
@media (prefers-contrast: high) {
  .card { border: 2px solid; }
}

/* Don't rely on color alone for information */
.error-text { color: red; font-weight: bold; }  /* color + weight */`}
        />
      </div>
    ),
  },

  {
    id: "ch18",
    num: "18",
    title: "Real World UI Examples",
    level: "Pro",
    icon: "💎",
    color: "rose",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="💎"
          title="Real World UI Components"
          subtitle="Navbar, Cards, Buttons, Forms — production-ready code"
        />

        <h3 className="text-lg font-bold text-white">🧭 Responsive Navbar</h3>
        <CodeBlock
          label="Navbar HTML + CSS"
          code={`<!-- HTML -->
<nav class="navbar">
  <a class="navbar__logo" href="/">MyBrand</a>
  <ul class="navbar__links">
    <li><a href="/about">About</a></li>
    <li><a href="/work">Work</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
  <a class="navbar__cta" href="/start">Get Started</a>
</nav>

/* CSS */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  height: 64px;
  background: #0d0f14;
  position: sticky;
  top: 0;
  z-index: 100;
}

.navbar__logo {
  font-size: 1.25rem;
  font-weight: 800;
  color: white;
  text-decoration: none;
}

.navbar__links {
  display: flex;
  gap: 2rem;
  list-style: none;
}

.navbar__links a {
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}

.navbar__links a:hover { color: white; }

.navbar__cta {
  background: #d4500c;
  color: white;
  padding: 0.5rem 1.2rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.875rem;
  transition: background 0.2s;
}

.navbar__cta:hover { background: #b84008; }`}
        />

        <h3 className="text-lg font-bold text-white mt-4">🃏 Modern Card UI</h3>
        <CodeBlock
          label="Card component"
          code={`.card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px rgba(0,0,0,0.15);
}

.card__image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.card__body { padding: 1.5rem; }

.card__tag {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #d4500c;
  margin-bottom: 0.5rem;
}

.card__title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.75rem;
  color: #0d0f14;
}

.card__description {
  color: #5a6075;
  font-size: 0.9rem;
  line-height: 1.6;
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">🔘 Button Styles</h3>
        {/* Live button demo */}
        <div className="flex flex-wrap gap-3 my-3">
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-5 py-2.5 rounded-xl transition-all text-sm">
            Primary
          </button>
          <button className="bg-transparent border-2 border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white font-bold px-5 py-2.5 rounded-xl transition-all text-sm">
            Outline
          </button>
          <button className="bg-slate-700 hover:bg-slate-600 text-white font-bold px-5 py-2.5 rounded-xl transition-all text-sm">
            Ghost
          </button>
          <button className="bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold px-5 py-2.5 rounded-xl transition-all text-sm hover:shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5">
            Gradient
          </button>
        </div>

        <CodeBlock
          label="Button styles"
          code={`/* Base button */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  border-radius: 10px;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;
  border: none;
  transition: all 0.2s ease;
  text-decoration: none;
}

/* Primary */
.btn--primary { background: #d4500c; color: white; }
.btn--primary:hover { background: #b84008; transform: translateY(-1px); }

/* Outline */
.btn--outline {
  background: transparent;
  border: 2px solid #d4500c;
  color: #d4500c;
}
.btn--outline:hover { background: #d4500c; color: white; }

/* Gradient */
.btn--gradient {
  background: linear-gradient(135deg, #d4500c, #e91e8c);
  color: white;
  box-shadow: 0 4px 12px rgba(212,80,12,0.35);
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">📝 Styled Form</h3>
        <CodeBlock
          label="Form UI CSS"
          code={`.form-group { margin-bottom: 1.25rem; }

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.4rem;
  color: #2c303c;
}

.form-input {
  width: 100%;
  padding: 0.625rem 0.875rem;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.9rem;
  color: #0d0f14;
  background: white;
  transition: border-color 0.2s, box-shadow 0.2s;
  outline: none;
}

.form-input:focus {
  border-color: #d4500c;
  box-shadow: 0 0 0 4px rgba(212,80,12,0.12);
}

.form-input.is-error {
  border-color: #e53e3e;
  box-shadow: 0 0 0 4px rgba(229,62,62,0.1);
}

.form-error {
  font-size: 0.8rem;
  color: #e53e3e;
  margin-top: 0.3rem;
}`}
        />
      </div>
    ),
  },

  {
    id: "ch19",
    num: "19",
    title: "Mini Projects",
    level: "Pro",
    icon: "🛠️",
    color: "purple",
    content: () => (
      <div className="space-y-5">
        <Intro
          icon="🛠️"
          title="Mini Projects"
          subtitle="Apply everything you've learned — build real things"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
          {[
            {
              tag: "Project 1",
              title: "Responsive Landing Page",
              desc: "Hero section + navbar + features grid + CTA. Uses Flex, Grid, media queries.",
              color: "from-orange-500 to-red-500",
            },
            {
              tag: "Project 2",
              title: "Modern Card Design",
              desc: "Image card with hover effects, tags, and gradient overlays.",
              color: "from-violet-500 to-purple-500",
            },
            {
              tag: "Project 3",
              title: "Styled Form UI",
              desc: "Login form with validation states, floating labels, and animations.",
              color: "from-teal-500 to-cyan-500",
            },
            {
              tag: "Project 4",
              title: "Grid Portfolio",
              desc: "Masonry-style image portfolio using CSS Grid with hover overlays.",
              color: "from-rose-500 to-pink-500",
            },
          ].map(({ tag, title, desc, color }) => (
            <div
              key={tag}
              className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700/50"
            >
              <div className={`h-2 bg-gradient-to-r ${color}`} />
              <div className="p-4">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {tag}
                </span>
                <h4 className="text-white font-bold mt-1 mb-1">{title}</h4>
                <p className="text-slate-400 text-sm">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="text-lg font-bold text-white">
          Project 1: Responsive Landing Page
        </h3>
        <CodeBlock
          label="Landing Page — HTML Structure"
          code={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Landing Page</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <nav class="navbar">
    <div class="logo">Brand</div>
    <ul class="nav-links">
      <li><a href="#features">Features</a></li>
      <li><a href="#pricing">Pricing</a></li>
    </ul>
    <a href="#" class="btn btn--primary">Get Started</a>
  </nav>

  <section class="hero">
    <div class="hero__content">
      <h1>Build Something <span class="highlight">Amazing</span></h1>
      <p>The modern platform for building fast, beautiful websites.</p>
      <div class="hero__ctas">
        <a href="#" class="btn btn--primary btn--lg">Start Free</a>
        <a href="#" class="btn btn--outline btn--lg">See Demo</a>
      </div>
    </div>
  </section>

  <section class="features" id="features">
    <h2 class="section-title">Why Choose Us</h2>
    <div class="features__grid">
      <div class="feature-card">
        <div class="feature-card__icon">⚡</div>
        <h3>Fast</h3>
        <p>Blazing fast performance out of the box.</p>
      </div>
      <!-- More cards... -->
    </div>
  </section>
</body>
</html>`}
        />

        <CodeBlock
          label="Landing Page — CSS"
          code={`/* style.css */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --primary: #6366f1;
  --dark: #0f0f1a;
  --text: #e2e8f0;
}

body { font-family: 'Inter', sans-serif; background: var(--dark); color: var(--text); }

/* Navbar */
.navbar {
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 2rem; height: 64px; position: sticky; top: 0;
  background: rgba(15,15,26,0.9); backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255,255,255,0.05);
}

/* Hero */
.hero {
  min-height: 90vh; display: flex; align-items: center;
  justify-content: center; text-align: center; padding: 4rem 2rem;
  background: radial-gradient(ellipse at center, rgba(99,102,241,0.2) 0%, transparent 70%);
}

.hero h1 { font-size: clamp(2.5rem, 8vw, 5rem); font-weight: 900; line-height: 1.1; }
.hero .highlight { color: var(--primary); }
.hero p { font-size: 1.2rem; color: rgba(255,255,255,0.6); margin: 1.5rem 0 2.5rem; }

.hero__ctas { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }

/* Features Grid */
.features { padding: 6rem 2rem; }
.section-title { text-align: center; font-size: 2.5rem; font-weight: 800; margin-bottom: 3rem; }

.features__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
  max-width: 1100px; margin: 0 auto;
}

.feature-card {
  background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px; padding: 2rem;
  transition: transform 0.3s, border-color 0.3s;
}

.feature-card:hover { transform: translateY(-4px); border-color: var(--primary); }
.feature-card__icon { font-size: 2.5rem; margin-bottom: 1rem; }

/* Responsive */
@media (max-width: 768px) {
  .nav-links { display: none; }
}`}
        />

        <h3 className="text-lg font-bold text-white mt-4">
          Project 3: Styled Login Form
        </h3>
        <CodeBlock
          label="Login Form — CSS"
          code={`.form-container {
  max-width: 420px; margin: 4rem auto;
  background: white; border-radius: 20px;
  padding: 2.5rem; box-shadow: 0 20px 60px rgba(0,0,0,0.12);
}

.form-title { font-size: 1.75rem; font-weight: 800; text-align: center; margin-bottom: 0.5rem; }
.form-subtitle { color: #718096; text-align: center; font-size: 0.9rem; margin-bottom: 2rem; }

/* Floating label effect */
.input-wrap { position: relative; margin-bottom: 1.5rem; }

.input-wrap input {
  width: 100%; padding: 1rem; padding-top: 1.5rem;
  border: 2px solid #e2e8f0; border-radius: 12px;
  font-size: 1rem; outline: none;
  transition: border-color 0.2s;
}

.input-wrap label {
  position: absolute; top: 1rem; left: 1rem;
  font-size: 0.875rem; color: #718096;
  transition: all 0.2s ease; pointer-events: none;
}

.input-wrap input:focus,
.input-wrap input:not(:placeholder-shown) {
  border-color: #6366f1;
}

.input-wrap input:focus ~ label,
.input-wrap input:not(:placeholder-shown) ~ label {
  top: 0.3rem; font-size: 0.7rem;
  color: #6366f1; font-weight: 600;
}`}
        />

        <Callout type="tip" title="You've Made It! 🎉">
          You now know everything from the fundamentals of CSS to advanced
          techniques. Keep practicing by rebuilding sites you admire, one
          component at a time. The best CSS developers are the ones who
          experiment constantly.
        </Callout>
      </div>
    ),
  },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function Intro({ icon, title, subtitle }) {
  return (
    <div className="flex items-start gap-4 py-4 border-b border-slate-700/50 mb-2">
      <span className="text-4xl">{icon}</span>
      <div>
        <h2 className="text-xl font-extrabold text-white">{title}</h2>
        <p className="text-slate-400 text-sm mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}

function CodeBlock({ code, label }) {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="relative group rounded-xl overflow-hidden border border-slate-700/50 shadow-lg my-3">
      <div className="flex items-center justify-between bg-slate-900 px-4 py-2 border-b border-slate-700/50">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
          {label}
        </span>
        <button
          onClick={copy}
          className="text-xs text-slate-500 hover:text-white transition-colors flex items-center gap-1"
        >
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>
      <pre className="bg-slate-950 p-5 overflow-x-auto">
        <code className="text-sm text-slate-300 font-mono leading-relaxed whitespace-pre">
          {code}
        </code>
      </pre>
    </div>
  );
}

function Callout({ type, title, children }) {
  const styles = {
    tip: {
      bg: "bg-emerald-900/30 border-emerald-500/40",
      icon: "💡",
      iconColor: "text-emerald-400",
      titleColor: "text-emerald-300",
    },
    warn: {
      bg: "bg-amber-900/30  border-amber-500/40",
      icon: "⚠️",
      iconColor: "text-amber-400",
      titleColor: "text-amber-300",
    },
    info: {
      bg: "bg-sky-900/30    border-sky-500/40",
      icon: "ℹ️",
      iconColor: "text-sky-400",
      titleColor: "text-sky-300",
    },
    danger: {
      bg: "bg-red-900/30    border-red-500/40",
      icon: "🚨",
      iconColor: "text-red-400",
      titleColor: "text-red-300",
    },
    pro: {
      bg: "bg-violet-900/30 border-violet-500/40",
      icon: "🚀",
      iconColor: "text-violet-400",
      titleColor: "text-violet-300",
    },
  };
  const s = styles[type] || styles.info;
  return (
    <div className={`${s.bg} border rounded-xl p-4 flex gap-3 my-3`}>
      <span className={`text-xl ${s.iconColor} shrink-0`}>{s.icon}</span>
      <div>
        <p
          className={`text-xs font-bold uppercase tracking-wider mb-1 ${s.titleColor}`}
        >
          {title}
        </p>
        <div className="text-slate-300 text-sm">{children}</div>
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
                className="text-left py-2.5 px-4 text-xs font-bold text-slate-400 uppercase tracking-wider"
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
                  className="py-2.5 px-4 text-slate-300 font-mono text-xs"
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

// ─── LEVEL BADGE ─────────────────────────────────────────────────────────────

const levelStyles = {
  Beginner: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  Intermediate: "bg-amber-500/20   text-amber-300   border-amber-500/30",
  Advanced: "bg-orange-500/20  text-orange-300  border-orange-500/30",
  Pro: "bg-violet-500/20  text-violet-300  border-violet-500/30",
};

function LevelBadge({ level }) {
  return (
    <span
      className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${levelStyles[level] || ""}`}
    >
      {level}
    </span>
  );
}

// ─── CHAPTER CARD ─────────────────────────────────────────────────────────────

function ChapterCard({ chapter, isOpen, toggle }) {
  return (
    <div
      id={chapter.id}
      className="border border-slate-700/50 rounded-2xl overflow-hidden bg-slate-800/60 backdrop-blur-sm scroll-mt-20"
    >
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between gap-3 p-5 hover:bg-slate-700/40 transition-colors text-left group"
      >
        <div className="flex items-center gap-4">
          <span className="text-2xl">{chapter.icon}</span>
          <div>
            <p className="text-xs text-slate-500 font-mono font-bold">
              Chapter {chapter.num}
            </p>
            <p className="text-white font-bold text-base group-hover:text-orange-300 transition-colors">
              {chapter.title}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <LevelBadge level={chapter.level} />
          <span
            className={`text-slate-400 transition-transform duration-300 text-sm ${isOpen ? "rotate-180" : ""}`}
          >
            ▼
          </span>
        </div>
      </button>

      {isOpen && (
        <div className="border-t border-slate-700/50 p-5 bg-slate-900/40">
          {chapter.content()}
        </div>
      )}
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function CSS() {
  const [openChapters, setOpenChapters] = useState({ ch1: true });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState("ch1");
  const searchRef = useRef(null);

  const toggle = (id) =>
    setOpenChapters((prev) => ({ ...prev, [id]: !prev[id] }));

  const expandAll = () => {
    const all = {};
    chapters.forEach((c) => {
      all[c.id] = true;
    });
    setOpenChapters(all);
  };

  const collapseAll = () => setOpenChapters({});

  const filteredChapters = search.trim()
    ? chapters.filter(
        (c) =>
          c.title.toLowerCase().includes(search.toLowerCase()) ||
          c.level.toLowerCase().includes(search.toLowerCase()),
      )
    : chapters;

  // Observe sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveId(e.target.id);
        });
      },
      { rootMargin: "-20% 0px -60% 0px" },
    );
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen bg-slate-950 text-white"
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      {/* Google Fonts */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap');`}</style>

      {/* ── Topbar ── */}
      <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-4 h-14 gap-3">
        <button
          className="lg:hidden text-white p-1"
          onClick={() => setSidebarOpen((o) => !o)}
        >
          ☰
        </button>

        <div className="flex items-center gap-2 font-extrabold text-lg">
          🎨 <span>CSS Master</span>
          <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
            2025
          </span>
        </div>

        <div className="hidden sm:flex flex-1 max-w-sm bg-slate-800 border border-slate-700 rounded-xl items-center px-3 py-2 gap-2 mx-4">
          <span className="text-slate-400 text-sm">🔍</span>
          <input
            ref={searchRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chapters…"
            className="flex-1 bg-transparent outline-none text-sm text-white placeholder-slate-500"
          />
        </div>

        <div className="text-slate-500 text-xs hidden md:block">
          19 Chapters · Zero to Pro
        </div>
      </header>

      <div className="flex">
        {/* ── Sidebar Overlay ── */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* ── Sidebar ── */}
        <aside
          className={`
          fixed lg:sticky top-14 left-0 h-[calc(100vh-56px)] w-72 z-40
          bg-slate-900 border-r border-slate-800 overflow-y-auto
          transition-transform duration-300 lg:translate-x-0 shrink-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
          <div className="p-4 border-b border-slate-800">
            <div className="flex gap-2">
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
                className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors border-l-2 ${
                  activeId === ch.id
                    ? "border-orange-500 bg-orange-500/10 text-white"
                    : "border-transparent text-slate-400 hover:text-white hover:bg-slate-800"
                }`}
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
          <div className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 p-8 sm:p-12">
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 border border-orange-500/20 px-3 py-1 rounded-full mb-4">
                Complete Course — 2025
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-4">
                CSS Master Course
                <br />
                <span className="text-orange-400">Zero to Pro</span>
              </h1>
              <p className="text-slate-400 text-base leading-relaxed mb-6 max-w-lg">
                Every CSS concept you'll ever need — from basic syntax to
                advanced animations, grid layouts, and production-ready
                patterns. No external docs needed.
              </p>
              <div className="flex flex-wrap gap-6">
                {[
                  { val: "19", label: "Chapters" },
                  { val: "100+", label: "Code Examples" },
                  { val: "4", label: "Mini Projects" },
                  { val: "0→Pro", label: "Skill Range" },
                ].map(({ val, label }) => (
                  <div key={label}>
                    <p className="text-2xl font-extrabold text-orange-400">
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
            {/* Mobile search */}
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
                Found {filteredChapters.length} chapter
                {filteredChapters.length !== 1 ? "s" : ""} for "{search}"
              </p>
            )}

            {filteredChapters.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <p className="text-4xl mb-3">🔍</p>
                <p>No chapters found for "{search}"</p>
              </div>
            )}

            {filteredChapters.map((ch) => (
              <ChapterCard
                key={ch.id}
                chapter={ch}
                isOpen={!!openChapters[ch.id]}
                toggle={() => toggle(ch.id)}
              />
            ))}

            {/* Footer */}
            <div className="text-center py-12 border-t border-slate-800 mt-8">
              <p className="text-3xl mb-3">🎉</p>
              <h3 className="text-xl font-extrabold text-white mb-2">
                Course Complete!
              </h3>
              <p className="text-slate-400 text-sm max-w-md mx-auto">
                You now know everything from beginner CSS to advanced pro-level
                techniques. Keep building, keep experimenting!
              </p>
            </div>
          </div>
        </main>
      </div>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-6 right-6 bg-orange-500 hover:bg-orange-600 text-white w-11 h-11 rounded-full shadow-lg flex items-center justify-center text-lg transition-all hover:-translate-y-1 z-50"
      >
        ↑
      </button>
    </div>
  );
}
