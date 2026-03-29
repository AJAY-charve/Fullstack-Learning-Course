import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const CHAPTERS = [
  { id: "intro", num: "01", title: "Introduction to HTML", icon: "🌐" },
  { id: "web", num: "02", title: "How the Web Works", icon: "🔗" },
  { id: "basics", num: "03", title: "HTML Basics", icon: "📄" },
  { id: "tags", num: "04", title: "HTML Tags Deep Dive", icon: "🏷️" },
  { id: "text", num: "05", title: "Text Elements", icon: "✍️" },
  { id: "links", num: "06", title: "Links & Images", icon: "🖼️" },
  { id: "lists", num: "07", title: "Lists", icon: "📋" },
  { id: "tables", num: "08", title: "Tables", icon: "📊" },
  { id: "forms", num: "09", title: "Forms (Deep Coverage)", icon: "📝" },
  { id: "media", num: "10", title: "Media Elements", icon: "🎬" },
  { id: "semantic", num: "11", title: "Semantic HTML", icon: "🧱" },
  { id: "meta", num: "12", title: "Meta Tags & SEO", icon: "🔍" },
  { id: "accessibility", num: "13", title: "Accessibility", icon: "♿" },
  { id: "html5", num: "14", title: "HTML5 Features", icon: "🚀" },
  { id: "bestpractices", num: "15", title: "Best Practices", icon: "✅" },
  { id: "realworld", num: "16", title: "Real World Examples", icon: "💼" },
  { id: "projects", num: "17", title: "Mini Projects", icon: "🛠️" },
];

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────

function CodeBlock({ code, language = "html" }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative my-4 rounded-xl overflow-hidden border border-slate-700 shadow-xl">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
        </div>
        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
          {language}
        </span>
        <button
          onClick={handleCopy}
          className="text-xs text-slate-400 hover:text-white transition-colors px-2 py-0.5 rounded border border-slate-600 hover:border-slate-400"
        >
          {copied ? "✓ Copied!" : "Copy"}
        </button>
      </div>
      <pre className="p-5 overflow-x-auto bg-slate-900 text-sm leading-relaxed">
        <code className="text-slate-200 font-mono whitespace-pre">
          {code.trim()}
        </code>
      </pre>
    </div>
  );
}

function Tip({ children, type = "tip" }) {
  const styles = {
    tip: {
      bg: "bg-emerald-950/60 border-emerald-500/40",
      icon: "💡",
      label: "Pro Tip",
      text: "text-emerald-300",
      labelColor: "text-emerald-400",
    },
    note: {
      bg: "bg-blue-950/60 border-blue-500/40",
      icon: "📌",
      label: "Note",
      text: "text-blue-200",
      labelColor: "text-blue-400",
    },
    warning: {
      bg: "bg-amber-950/60 border-amber-500/40",
      icon: "⚠️",
      label: "Important",
      text: "text-amber-200",
      labelColor: "text-amber-400",
    },
    info: {
      bg: "bg-violet-950/60 border-violet-500/40",
      icon: "ℹ️",
      label: "Info",
      text: "text-violet-200",
      labelColor: "text-violet-400",
    },
  };
  const s = styles[type];
  return (
    <div className={`flex gap-3 p-4 rounded-xl border ${s.bg} my-4`}>
      <span className="text-xl flex-shrink-0 mt-0.5">{s.icon}</span>
      <div>
        <span
          className={`text-xs font-bold uppercase tracking-wider ${s.labelColor}`}
        >
          {s.label} —{" "}
        </span>
        <span className={`text-sm leading-relaxed ${s.text}`}>{children}</span>
      </div>
    </div>
  );
}

function Badge({ children, color = "violet" }) {
  const colors = {
    violet: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    emerald: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    amber: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    blue: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    rose: "bg-rose-500/20 text-rose-300 border-rose-500/30",
  };
  return (
    <span
      className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border ${colors[color]} mr-1.5 mb-1`}
    >
      {children}
    </span>
  );
}

function SectionTitle({ children }) {
  return (
    <h3 className="text-xl font-bold text-white mt-8 mb-3 flex items-center gap-2">
      <span className="w-1 h-6 rounded-full bg-gradient-to-b from-violet-400 to-fuchsia-500 flex-shrink-0"></span>
      {children}
    </h3>
  );
}

function SubTitle({ children }) {
  return (
    <h4 className="text-base font-semibold text-violet-300 mt-5 mb-2">
      {children}
    </h4>
  );
}

function Prose({ children }) {
  return <p className="text-slate-300 text-sm leading-7 mb-3">{children}</p>;
}

function Table({ headers, rows }) {
  return (
    <div className="overflow-x-auto my-4 rounded-xl border border-slate-700">
      <table className="w-full text-sm text-left">
        <thead className="bg-slate-800 border-b border-slate-700">
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                className="px-4 py-3 text-violet-300 font-semibold text-xs uppercase tracking-wider"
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
              className={`${i % 2 === 0 ? "bg-slate-900" : "bg-slate-800/50"} border-b border-slate-700/50`}
            >
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-3 text-slate-300">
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

// ─── CHAPTER CONTENT ─────────────────────────────────────────────────────────

function ChapterIntro() {
  return (
    <div>
      <SectionTitle>What is HTML?</SectionTitle>
      <Prose>
        HTML stands for{" "}
        <strong className="text-white">HyperText Markup Language</strong>. It is
        the <em>skeleton</em> of every webpage you have ever visited. Think of a
        house — HTML is the bricks and walls. CSS adds paint and decoration.
        JavaScript adds electricity and doors that open.
      </Prose>
      <Prose>
        HTML is NOT a programming language. It is a{" "}
        <strong className="text-white">markup language</strong> — meaning you
        use special tags to "mark up" plain text and tell the browser how to
        display it.
      </Prose>
      <Tip type="info">
        When you visit google.com, your browser downloads an HTML file and draws
        everything you see — the search bar, the logo, the buttons — all from
        that file.
      </Tip>

      <SectionTitle>A Brief History of HTML</SectionTitle>
      <Table
        headers={["Year", "Version", "What Changed"]}
        rows={[
          [
            "1991",
            "HTML 1.0",
            "Tim Berners-Lee invented HTML for sharing documents at CERN",
          ],
          ["1995", "HTML 2.0", "First formal standard; added forms"],
          ["1997", "HTML 3.2", "Tables, applets, text flow around images"],
          ["1999", "HTML 4.01", "CSS separation, accessibility improvements"],
          [
            "2014",
            "HTML5",
            "Massive update: video, audio, canvas, semantic tags, APIs",
          ],
          ["Today", "HTML Living Standard", "Continuously updated by WHATWG"],
        ]}
      />

      <SectionTitle>Why is HTML Important?</SectionTitle>
      <Prose>
        Every single website — from Facebook to NASA — uses HTML. It is the
        universal language of the web. Learning HTML means you can:
      </Prose>
      <ul className="list-none space-y-2 mb-4">
        {[
          "Build any kind of webpage from scratch",
          "Understand how websites are structured",
          "Work as a web developer (frontend, backend, full-stack)",
          "Create emails, dashboards, apps, games in the browser",
          "Understand SEO and how Google reads your content",
        ].map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
            <span className="text-emerald-400 mt-0.5">▹</span> {item}
          </li>
        ))}
      </ul>
      <Tip>
        HTML is always the first step. No matter what framework or library you
        learn later (React, Vue, Angular), they all produce HTML in the end.
      </Tip>
    </div>
  );
}

function ChapterWeb() {
  const steps = [
    {
      step: "1",
      title: "DNS Lookup",
      desc: `Your computer asks a DNS (Domain Name System) server: "What is the IP address for example.com?" — like looking up a phone number in a directory.`,
    },
    {
      step: "2",
      title: "TCP Connection",
      desc: `Your browser connects to that IP address through the internet using the TCP protocol — like dialing the phone number.`,
    },
    {
      step: "3",
      title: "HTTP Request",
      desc: `Your browser sends an HTTP GET request: "Please send me the homepage." The server receives this.`,
    },
    {
      step: "4",
      title: "Server Response",
      desc: `The server sends back an HTML file (plus CSS, JS, images as needed). Status 200 means success.`,
    },
    {
      step: "5",
      title: "Browser Renders",
      desc: `Your browser reads the HTML and draws the page on screen. This is called rendering.`,
    },
  ];

  return (
    <div>
      <SectionTitle>How Does the Web Work?</SectionTitle>

      <Prose>
        When you type a URL like{" "}
        <code className="text-violet-300 bg-slate-800 px-1.5 py-0.5 rounded text-xs">
          https://example.com
        </code>{" "}
        in your browser, here is what happens step by step:
      </Prose>

      {steps.map(({ step, title, desc }) => (
        <div key={step} className="flex gap-4 mb-4">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-white text-sm font-bold">
            {step}
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{title}</p>
            <p className="text-slate-400 text-sm leading-6">{desc}</p>
          </div>
        </div>
      ))}

      <SectionTitle>HTML Parsing</SectionTitle>
      <Prose>
        When the browser receives your HTML file, it reads it top-to-bottom,
        character by character. This is called{" "}
        <strong className="text-white">parsing</strong>. As it reads, it builds
        a tree of objects in memory.
      </Prose>

      <Tip type="note">
        The browser reads HTML sequentially. That's why you should put CSS in
        the <code className="text-blue-300">&lt;head&gt;</code> and JavaScript
        before <code className="text-blue-300">&lt;/body&gt;</code> for best
        performance.
      </Tip>

      <SectionTitle>The DOM (Document Object Model)</SectionTitle>
      <Prose>
        The DOM is the browser's internal representation of your HTML page as a{" "}
        <strong className="text-white">tree of objects</strong>. Every tag
        becomes a "node" in this tree. JavaScript uses the DOM to read, change,
        add, or delete elements on the page.
      </Prose>

      <CodeBlock
        code={`<!-- Your HTML -->
<html>
  <body>
    <h1>Hello</h1>
    <p>World</p>
  </body>
</html>

<!-- Becomes this DOM tree:
Document
└── html
    └── body
        ├── h1  → "Hello"
        └── p   → "World"
-->`}
      />

      <SectionTitle>Rendering Flow</SectionTitle>
      <Prose>The browser follows these steps to draw your page:</Prose>

      <div className="flex flex-wrap gap-2 my-4">
        {[
          "Parse HTML → DOM",
          "Parse CSS → CSSOM",
          "Combine → Render Tree",
          "Layout (positions)",
          "Paint (pixels)",
          "Composite (layers)",
        ].map((step, i) => (
          <span key={i} className="flex items-center gap-1">
            <span className="bg-slate-800 border border-slate-600 text-slate-200 text-xs px-3 py-1.5 rounded-lg">
              {step}
            </span>
            {i < 5 && <span className="text-violet-400 text-xs">→</span>}
          </span>
        ))}
      </div>

      <Tip type="warning">
        Heavy HTML with too many nested elements slows down rendering. Keep your
        HTML clean and lean!
      </Tip>
    </div>
  );
}

function ChapterBasics() {
  return (
    <div>
      <SectionTitle>The DOCTYPE Declaration</SectionTitle>
      <Prose>
        Every HTML file must start with{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          &lt;!DOCTYPE html&gt;
        </code>
        . This tells the browser: "This is an HTML5 document." Without it,
        browsers go into "quirks mode" and may render things differently.
      </Prose>
      <CodeBlock
        code={`<!DOCTYPE html>
<!-- Always the very first line of every HTML file -->`}
      />

      <SectionTitle>The Basic HTML Structure</SectionTitle>
      <Prose>
        Every HTML page has the same skeleton. Memorize this — you will type it
        thousands of times:
      </Prose>
      <CodeBlock
        code={`<!DOCTYPE html>
<html lang="en">
  <head>
    <!-- Information ABOUT the page (not visible) -->
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My First Page</title>
  </head>
  <body>
    <!-- Everything VISIBLE goes here -->
    <h1>Hello, World!</h1>
    <p>This is my first webpage.</p>
  </body>
</html>`}
      />

      <SubTitle>Breaking It Down</SubTitle>
      <Table
        headers={["Tag", "Purpose"]}
        rows={[
          [
            '<html lang="en">',
            'Root element. lang="en" tells browsers and screen readers the language',
          ],
          [
            "<head>",
            "Contains metadata — title, CSS links, SEO info, charset. NOT visible on page",
          ],
          [
            '<meta charset="UTF-8">',
            "Allows all characters (emojis, Arabic, Chinese, etc.) to display correctly",
          ],
          [
            '<meta name="viewport">',
            "Makes the page responsive on mobile devices",
          ],
          ["<title>", "The text shown on the browser tab"],
          ["<body>", "Everything the user SEES goes here"],
        ]}
      />

      <SectionTitle>Nesting and Structure</SectionTitle>
      <Prose>
        HTML tags can contain other tags. This is called{" "}
        <strong className="text-white">nesting</strong>. Always close tags in
        the reverse order you opened them (like Russian dolls).
      </Prose>
      <CodeBlock
        code={`<!-- ✅ CORRECT nesting -->
<div>
  <p>This is <strong>bold</strong> text.</p>
</div>

<!-- ❌ WRONG nesting — tags overlap incorrectly -->
<div>
  <p>This is <strong>wrong</div></p></strong>`}
      />
      <Tip>
        Use 2-space indentation consistently. It makes your HTML infinitely
        easier to read and debug.
      </Tip>
    </div>
  );
}

function ChapterTags() {
  return (
    <div>
      <SectionTitle>Paired vs Unpaired Tags</SectionTitle>
      <Prose>
        <strong className="text-white">Paired tags</strong> have an opening and
        a closing tag. Most tags are paired.
      </Prose>
      <CodeBlock
        code={`<!-- Paired tags: have opening AND closing -->
<p>This is a paragraph.</p>
<div>This is a division.</div>
<h1>This is a heading.</h1>

<!-- Unpaired (self-closing) tags: no closing tag needed -->
<img src="photo.jpg" alt="A photo" />
<br />     <!-- Line break -->
<hr />     <!-- Horizontal rule -->
<input type="text" />
<meta charset="UTF-8" />`}
      />

      <SectionTitle>Semantic vs Non-Semantic Tags</SectionTitle>
      <Prose>
        <strong className="text-white">Semantic tags</strong> have meaning —
        they tell you WHAT the content is.{" "}
        <strong className="text-white">Non-semantic tags</strong> tell you
        nothing about the content.
      </Prose>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
        <div className="bg-emerald-950/40 border border-emerald-700/40 rounded-xl p-4">
          <p className="text-emerald-400 font-semibold text-sm mb-2">
            ✅ Semantic Tags
          </p>
          <CodeBlock
            code={`<header>   <!-- page header -->
<nav>      <!-- navigation -->
<main>     <!-- main content -->
<article>  <!-- blog post -->
<section>  <!-- topic section -->
<aside>    <!-- sidebar -->
<footer>   <!-- page footer -->
<figure>   <!-- image + caption -->`}
          />
        </div>
        <div className="bg-rose-950/40 border border-rose-700/40 rounded-xl p-4">
          <p className="text-rose-400 font-semibold text-sm mb-2">
            ⚪ Non-Semantic Tags
          </p>
          <CodeBlock
            code={`<div>    <!-- generic container -->
<span>   <!-- generic inline -->

<!-- These say NOTHING about
     their content — use only
     when no semantic tag fits -->`}
          />
        </div>
      </div>
      <Tip type="info">
        Google and screen readers understand semantic tags. Using them improves
        your SEO score and makes your site accessible.
      </Tip>

      <SectionTitle>Block vs Inline Elements</SectionTitle>
      <Prose>
        <strong className="text-white">Block elements</strong> take up the full
        width available and start on a new line.{" "}
        <strong className="text-white">Inline elements</strong> only take up as
        much width as needed and stay in the flow of text.
      </Prose>
      <Table
        headers={["Type", "Behavior", "Common Examples"]}
        rows={[
          [
            "Block",
            "Full width, starts new line",
            "div, p, h1-h6, header, footer, section, ul, li, table, form",
          ],
          [
            "Inline",
            "Only as wide as content, no new line",
            "span, a, strong, em, img, input, label, button, code",
          ],
        ]}
      />
      <CodeBlock
        code={`<!-- Block elements stack vertically -->
<p>First paragraph</p>
<p>Second paragraph — starts on new line</p>

<!-- Inline elements flow horizontally -->
<p>This has <strong>bold</strong> and <em>italic</em> inline.</p>`}
      />
    </div>
  );
}

function ChapterText() {
  return (
    <div>
      <SectionTitle>Headings (h1 – h6)</SectionTitle>
      <Prose>
        HTML has 6 levels of headings.{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          h1
        </code>{" "}
        is the biggest (most important),{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          h6
        </code>{" "}
        is the smallest.
      </Prose>
      <CodeBlock
        code={`<h1>This is h1 — Main Page Title (use only once per page)</h1>
<h2>This is h2 — Major Section</h2>
<h3>This is h3 — Sub-section</h3>
<h4>This is h4 — Sub-sub-section</h4>
<h5>This is h5 — Rarely used</h5>
<h6>This is h6 — Smallest heading</h6>`}
      />
      <Tip type="warning">
        Never use headings just for their size! Use CSS for sizing. Use headings
        for DOCUMENT STRUCTURE. Also, use only one &lt;h1&gt; per page — Google
        counts it for SEO.
      </Tip>

      <SectionTitle>Paragraphs and Text Formatting</SectionTitle>
      <CodeBlock
        code={`<p>This is a paragraph. It auto-wraps text.</p>

<p>You can make text <strong>bold (important)</strong> or <b>just bold visually</b>.</p>
<p>You can make text <em>italic (emphasized)</em> or <i>just italic visually</i>.</p>
<p>This is <mark>highlighted text</mark>.</p>
<p>This is <small>small text</small> — great for footnotes.</p>
<p>Price: <del>$99</del> <ins>$49</ins> — deleted and inserted text.</p>
<p>Water is H<sub>2</sub>O — subscript.</p>
<p>E = mc<sup>2</sup> — superscript.</p>
<p>Press <kbd>Ctrl</kbd> + <kbd>C</kbd> to copy — keyboard keys.</p>
<p><code>const x = 5;</code> — inline code.</p>
<p><abbr title="HyperText Markup Language">HTML</abbr> — abbreviation with tooltip.</p>`}
      />

      <SectionTitle>span vs div</SectionTitle>
      <Prose>
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          span
        </code>{" "}
        is an inline container — use it to style part of a sentence.{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          div
        </code>{" "}
        is a block container — use it to group bigger sections.
      </Prose>
      <CodeBlock
        code={`<p>My favorite color is <span style="color: red;">red</span>.</p>

<div class="card">
  <h2>Product Title</h2>
  <p>Description goes here.</p>
</div>`}
      />

      <SectionTitle>Blockquote and Pre</SectionTitle>
      <CodeBlock
        code={`<!-- Blockquote: for quoted text from another source -->
<blockquote cite="https://example.com">
  "The only way to do great work is to love what you do."
  — Steve Jobs
</blockquote>

<!-- Pre: preserves whitespace and line breaks (for code/poetry) -->
<pre>
  Line 1
  Line 2   has   spaces
  Line 3
</pre>`}
      />
      <Tip>
        Use <code className="text-emerald-300">&lt;strong&gt;</code> and{" "}
        <code className="text-emerald-300">&lt;em&gt;</code> instead of{" "}
        <code className="text-emerald-300">&lt;b&gt;</code> and{" "}
        <code className="text-emerald-300">&lt;i&gt;</code>. Screen readers
        announce &lt;strong&gt; and &lt;em&gt; as important/emphasized.
      </Tip>
    </div>
  );
}

function ChapterLinks() {
  return (
    <div>
      <SectionTitle>The Anchor Tag (&lt;a&gt;)</SectionTitle>
      <Prose>
        The{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          &lt;a&gt;
        </code>{" "}
        tag creates hyperlinks — the clickable links that connect the whole web
        together.
      </Prose>
      <CodeBlock
        code={`<!-- Basic link -->
<a href="https://google.com">Visit Google</a>

<!-- Open in new tab -->
<a href="https://google.com" target="_blank" rel="noopener noreferrer">
  Open Google in New Tab
</a>

<!-- Link to another page in your site (relative path) -->
<a href="/about.html">About Us</a>

<!-- Link to a section on the SAME page (anchor link) -->
<a href="#contact">Jump to Contact Section</a>
<section id="contact">...</section>

<!-- Email link -->
<a href="mailto:hello@example.com">Send Email</a>

<!-- Phone link (great for mobile) -->
<a href="tel:+919876543210">Call Us</a>

<!-- Download link -->
<a href="/resume.pdf" download>Download Resume</a>`}
      />

      <Table
        headers={["Attribute", "Value", "What it does"]}
        rows={[
          ["href", "URL or path", "The destination address (required)"],
          ["target", "_blank", "Opens link in a new tab"],
          ["target", "_self", "Opens in same tab (default)"],
          [
            "rel",
            "noopener noreferrer",
            "Security: prevents the new tab from accessing your page",
          ],
          [
            "download",
            "(any string)",
            "Triggers file download instead of navigation",
          ],
          ["title", "text", "Tooltip shown on hover"],
        ]}
      />
      <Tip type="warning">
        Always add{" "}
        <code className="text-amber-300">rel="noopener noreferrer"</code> when
        using <code className="text-amber-300">target="_blank"</code>. Without
        it, the new tab can access your page via{" "}
        <code className="text-amber-300">window.opener</code> — a security risk.
      </Tip>

      <SectionTitle>The Image Tag (&lt;img&gt;)</SectionTitle>
      <Prose>
        Images are embedded using the self-closing{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          &lt;img&gt;
        </code>{" "}
        tag.
      </Prose>
      <CodeBlock
        code={`<!-- Basic image -->
<img src="photo.jpg" alt="A sunset over the mountains" />

<!-- Image from a URL -->
<img src="https://example.com/logo.png" alt="Company Logo" />

<!-- Set dimensions -->
<img src="banner.jpg" alt="Sale Banner" width="800" height="400" />

<!-- Lazy loading (performance!) -->
<img src="big-photo.jpg" alt="Photo" loading="lazy" />

<!-- Responsive image with srcset -->
<img
  src="photo-400.jpg"
  srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1200.jpg 1200w"
  sizes="(max-width: 600px) 400px, (max-width: 900px) 800px, 1200px"
  alt="Responsive photo"
/>`}
      />
      <Tip type="warning">
        The <code className="text-amber-300">alt</code> attribute is MANDATORY.
        It describes the image for: blind users using screen readers, slow
        connections where images don't load, and Google's image search. Never
        leave it empty (unless the image is purely decorative — then use{" "}
        <code className="text-amber-300">alt=""</code>).
      </Tip>

      <SectionTitle>Image Best Practices</SectionTitle>
      <ul className="space-y-2 mb-4">
        {[
          "Use WebP format — 30% smaller than JPEG with same quality",
          "Always set width and height to prevent layout shift (CLS)",
          'Use loading="lazy" for images below the fold',
          'Use descriptive alt text: not "image1" but "team photo at conference 2024"',
          "Keep file sizes under 200KB for fast loading",
        ].map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
            <span className="text-emerald-400">✓</span> {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ChapterLists() {
  return (
    <div>
      <SectionTitle>Unordered Lists (ul)</SectionTitle>
      <Prose>
        Use{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          &lt;ul&gt;
        </code>{" "}
        when the order does NOT matter (shopping list, features, etc.).
      </Prose>
      <CodeBlock
        code={`<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<!-- Renders as:
  • HTML
  • CSS
  • JavaScript
-->`}
      />

      <SectionTitle>Ordered Lists (ol)</SectionTitle>
      <Prose>
        Use{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          &lt;ol&gt;
        </code>{" "}
        when the order DOES matter (steps, rankings, recipes).
      </Prose>
      <CodeBlock
        code={`<ol>
  <li>Boil water</li>
  <li>Add pasta</li>
  <li>Cook for 8 minutes</li>
  <li>Drain and serve</li>
</ol>

<!-- With custom start number -->
<ol start="5">
  <li>Step 5</li>
  <li>Step 6</li>
</ol>

<!-- Reversed -->
<ol reversed>
  <li>Third place</li>
  <li>Second place</li>
  <li>First place</li>
</ol>`}
      />

      <SectionTitle>Nested Lists</SectionTitle>
      <Prose>
        Lists can be nested inside each other — great for menus, outlines, and
        categories.
      </Prose>
      <CodeBlock
        code={`<ul>
  <li>Frontend
    <ul>
      <li>HTML</li>
      <li>CSS</li>
      <li>JavaScript
        <ul>
          <li>React</li>
          <li>Vue</li>
        </ul>
      </li>
    </ul>
  </li>
  <li>Backend
    <ul>
      <li>Node.js</li>
      <li>Python</li>
    </ul>
  </li>
</ul>`}
      />

      <SectionTitle>Description Lists (dl)</SectionTitle>
      <Prose>
        A special list type for term/definition pairs — perfect for glossaries
        or FAQs.
      </Prose>
      <CodeBlock
        code={`<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language — the structure of web pages.</dd>

  <dt>CSS</dt>
  <dd>Cascading Style Sheets — controls appearance and layout.</dd>

  <dt>JavaScript</dt>
  <dd>A programming language that adds interactivity to pages.</dd>
</dl>`}
      />
      <Tip>
        Always put <code className="text-emerald-300">&lt;li&gt;</code> tags
        directly inside <code className="text-emerald-300">&lt;ul&gt;</code> or{" "}
        <code className="text-emerald-300">&lt;ol&gt;</code>. Never put raw text
        directly inside the list — it breaks structure.
      </Tip>
    </div>
  );
}

function ChapterTables() {
  return (
    <div>
      <SectionTitle>Basic Table Structure</SectionTitle>
      <Prose>
        Tables are used to display data in rows and columns. Never use them for
        page layout — that's what CSS is for!
      </Prose>
      <CodeBlock
        code={`<table>
  <thead>                        <!-- Table header section -->
    <tr>                         <!-- Table row -->
      <th>Name</th>              <!-- Table header cell -->
      <th>Age</th>
      <th>City</th>
    </tr>
  </thead>
  <tbody>                        <!-- Table body section -->
    <tr>
      <td>Alice</td>             <!-- Table data cell -->
      <td>28</td>
      <td>Mumbai</td>
    </tr>
    <tr>
      <td>Bob</td>
      <td>32</td>
      <td>Delhi</td>
    </tr>
  </tbody>
  <tfoot>                        <!-- Table footer section -->
    <tr>
      <td colspan="2">Total Users</td>
      <td>2</td>
    </tr>
  </tfoot>
</table>`}
      />

      <SectionTitle>colspan and rowspan</SectionTitle>
      <Prose>
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          colspan
        </code>{" "}
        makes a cell span multiple COLUMNS.{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          rowspan
        </code>{" "}
        makes a cell span multiple ROWS.
      </Prose>
      <CodeBlock
        code={`<table border="1">
  <tr>
    <th colspan="2">Full Name</th>   <!-- Spans 2 columns -->
    <th>Score</th>
  </tr>
  <tr>
    <td>First</td>
    <td>Last</td>
    <td rowspan="2">95</td>  <!-- Spans 2 rows -->
  </tr>
  <tr>
    <td>John</td>
    <td>Doe</td>
  </tr>
</table>`}
      />

      <SectionTitle>Accessible Table with caption</SectionTitle>
      <CodeBlock
        code={`<table>
  <caption>Monthly Sales Data for 2024</caption>
  <thead>
    <tr>
      <th scope="col">Month</th>
      <th scope="col">Sales</th>
      <th scope="col">Revenue</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">January</th>
      <td>120</td>
      <td>₹60,000</td>
    </tr>
    <tr>
      <th scope="row">February</th>
      <td>98</td>
      <td>₹49,000</td>
    </tr>
  </tbody>
</table>`}
      />
      <Tip type="info">
        Always use <code className="text-blue-300">scope="col"</code> on column
        headers and <code className="text-blue-300">scope="row"</code> on row
        headers. Screen readers use these to describe each cell's context to
        blind users.
      </Tip>
    </div>
  );
}

function ChapterForms() {
  return (
    <div>
      <SectionTitle>The Form Tag</SectionTitle>
      <Prose>
        Forms let users send data to a server — login, search, checkout, contact
        — all forms. The{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          &lt;form&gt;
        </code>{" "}
        tag wraps all form controls.
      </Prose>
      <CodeBlock
        code={`<form action="/submit" method="POST">
  <!-- action: WHERE to send data (URL) -->
  <!-- method: HOW to send it — GET (visible in URL) or POST (hidden) -->
  ...form controls...
</form>`}
      />

      <SectionTitle>All Input Types</SectionTitle>
      <CodeBlock
        code={`<!-- Text inputs -->
<input type="text"     placeholder="Your name" />
<input type="email"    placeholder="you@example.com" />
<input type="password" placeholder="Password" />
<input type="number"   min="1" max="100" step="1" />
<input type="tel"      placeholder="+91 98765 43210" />
<input type="url"      placeholder="https://yoursite.com" />
<input type="search"   placeholder="Search..." />

<!-- Date and time inputs -->
<input type="date" />
<input type="time" />
<input type="datetime-local" />
<input type="month" />
<input type="week" />

<!-- Special inputs -->
<input type="color" value="#6d28d9" />         <!-- Color picker -->
<input type="range" min="0" max="100" step="5" /> <!-- Slider -->
<input type="file" accept=".pdf,.jpg" />        <!-- File upload -->
<input type="file" multiple />                  <!-- Multiple files -->
<input type="hidden" name="token" value="abc123" /> <!-- Hidden data -->

<!-- Buttons -->
<input type="submit" value="Submit Form" />
<input type="reset"  value="Reset Form" />
<input type="button" value="Click Me" />`}
      />

      <SectionTitle>Labels (Very Important!)</SectionTitle>
      <Prose>
        Every input MUST have a label. Labels make forms accessible — clicking
        the label focuses its input, and screen readers read the label to blind
        users.
      </Prose>
      <CodeBlock
        code={`<!-- Method 1: for + id (most common) -->
<label for="username">Username</label>
<input type="text" id="username" name="username" />

<!-- Method 2: wrap input inside label -->
<label>
  Email Address
  <input type="email" name="email" />
</label>

<!-- Hidden label (aria-label for icon buttons) -->
<input type="search" aria-label="Search products" />`}
      />

      <SectionTitle>Radio Buttons and Checkboxes</SectionTitle>
      <CodeBlock
        code={`<!-- Radio buttons: pick ONE from a group -->
<fieldset>
  <legend>Choose your plan:</legend>
  <label>
    <input type="radio" name="plan" value="free" /> Free
  </label>
  <label>
    <input type="radio" name="plan" value="pro" checked /> Pro
  </label>
  <label>
    <input type="radio" name="plan" value="enterprise" /> Enterprise
  </label>
</fieldset>

<!-- Checkboxes: pick MULTIPLE -->
<fieldset>
  <legend>Select skills:</legend>
  <label><input type="checkbox" name="skills" value="html" checked /> HTML</label>
  <label><input type="checkbox" name="skills" value="css" /> CSS</label>
  <label><input type="checkbox" name="skills" value="js" /> JavaScript</label>
</fieldset>`}
      />

      <SectionTitle>Select (Dropdown) and Textarea</SectionTitle>
      <CodeBlock
        code={`<!-- Dropdown select -->
<label for="country">Country:</label>
<select id="country" name="country">
  <option value="">-- Select your country --</option>
  <optgroup label="South Asia">
    <option value="in">India</option>
    <option value="pk">Pakistan</option>
    <option value="bd">Bangladesh</option>
  </optgroup>
  <optgroup label="East Asia">
    <option value="jp">Japan</option>
    <option value="cn">China</option>
  </optgroup>
</select>

<!-- Multi-select -->
<select name="languages" multiple size="4">
  <option value="html">HTML</option>
  <option value="css">CSS</option>
  <option value="js">JavaScript</option>
  <option value="python">Python</option>
</select>

<!-- Textarea: multi-line text -->
<label for="message">Message:</label>
<textarea id="message" name="message" rows="5" cols="40"
          placeholder="Write your message here..."></textarea>`}
      />

      <SectionTitle>Form Validation</SectionTitle>
      <CodeBlock
        code={`<form action="/register" method="POST" novalidate>

  <!-- required: field must be filled -->
  <input type="text" name="name" required />

  <!-- minlength/maxlength: text length limits -->
  <input type="text" name="username" minlength="3" maxlength="20" required />

  <!-- min/max: number range -->
  <input type="number" name="age" min="18" max="120" required />

  <!-- pattern: regex pattern -->
  <input type="text" name="zip"
         pattern="[0-9]{6}"
         title="Enter a 6-digit PIN code"
         required />

  <!-- Email auto-validates format -->
  <input type="email" name="email" required />

  <!-- Custom error message with oninvalid -->
  <input type="text" name="phone"
         pattern="[0-9]{10}"
         oninvalid="this.setCustomValidity('Enter a 10-digit phone number')"
         oninput="this.setCustomValidity('')"
         required />

  <button type="submit">Register</button>
</form>`}
      />

      <SectionTitle>Complete Real-World Contact Form</SectionTitle>
      <CodeBlock
        code={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Contact Us</title>
</head>
<body>
  <form action="/contact" method="POST">
    <h2>Contact Us</h2>

    <!-- Name row -->
    <div>
      <label for="fname">First Name *</label>
      <input type="text" id="fname" name="fname"
             placeholder="John" required minlength="2" />
    </div>
    <div>
      <label for="lname">Last Name *</label>
      <input type="text" id="lname" name="lname"
             placeholder="Doe" required />
    </div>

    <!-- Email -->
    <div>
      <label for="email">Email Address *</label>
      <input type="email" id="email" name="email"
             placeholder="john@example.com" required />
    </div>

    <!-- Phone -->
    <div>
      <label for="phone">Phone Number</label>
      <input type="tel" id="phone" name="phone"
             placeholder="+91 98765 43210"
             pattern="[+]?[0-9]{10,15}" />
    </div>

    <!-- Subject dropdown -->
    <div>
      <label for="subject">Subject *</label>
      <select id="subject" name="subject" required>
        <option value="">Choose a topic</option>
        <option value="general">General Inquiry</option>
        <option value="support">Technical Support</option>
        <option value="billing">Billing</option>
        <option value="other">Other</option>
      </select>
    </div>

    <!-- Message -->
    <div>
      <label for="message">Message *</label>
      <textarea id="message" name="message"
                rows="5" placeholder="How can we help?"
                required minlength="20" maxlength="1000"></textarea>
    </div>

    <!-- Checkbox consent -->
    <div>
      <label>
        <input type="checkbox" name="consent" required />
        I agree to the <a href="/privacy">Privacy Policy</a> *
      </label>
    </div>

    <!-- Newsletter opt-in -->
    <div>
      <label>
        <input type="checkbox" name="newsletter" />
        Subscribe to our newsletter
      </label>
    </div>

    <button type="submit">Send Message</button>
    <button type="reset">Clear Form</button>
  </form>
</body>
</html>`}
      />
      <Tip type="warning">
        HTML validation is a convenience — never rely on it for security! Always
        validate data on the SERVER too. Users can bypass browser validation
        easily.
      </Tip>
    </div>
  );
}

function ChapterMedia() {
  return (
    <div>
      <SectionTitle>Audio Tag</SectionTitle>
      <CodeBlock
        code={`<!-- Basic audio player -->
<audio src="song.mp3" controls></audio>

<!-- With fallback sources (for browser compatibility) -->
<audio controls autoplay loop muted preload="auto">
  <source src="song.mp3" type="audio/mpeg" />
  <source src="song.ogg" type="audio/ogg" />
  <p>Your browser doesn't support audio. 
     <a href="song.mp3">Download it</a> instead.</p>
</audio>

<!-- Attributes:
  controls  → show play/pause/volume controls
  autoplay  → play automatically (usually blocked by browsers)
  loop      → repeat forever
  muted     → start muted
  preload   → "auto" | "metadata" | "none"
-->`}
      />

      <SectionTitle>Video Tag</SectionTitle>
      <CodeBlock
        code={`<!-- Basic video player -->
<video src="movie.mp4" controls width="640" height="360"></video>

<!-- Full-featured with poster image -->
<video
  controls
  width="640"
  height="360"
  poster="thumbnail.jpg"
  preload="metadata"
>
  <source src="movie.mp4"  type="video/mp4" />
  <source src="movie.webm" type="video/webm" />

  <!-- Subtitles/Captions (accessibility!) -->
  <track kind="subtitles" src="subtitles-en.vtt" srclang="en" label="English" default />
  <track kind="subtitles" src="subtitles-hi.vtt" srclang="hi" label="Hindi" />

  <p>Your browser doesn't support video.</p>
</video>`}
      />
      <Tip type="info">
        Always provide <code className="text-blue-300">&lt;track&gt;</code>{" "}
        captions for videos! It's legally required in many countries and helps
        deaf users, people in loud environments, and non-native speakers.
      </Tip>

      <SectionTitle>iFrame (Embed External Content)</SectionTitle>
      <CodeBlock
        code={`<!-- Embed a YouTube video -->
<iframe
  width="560"
  height="315"
  src="https://www.youtube.com/embed/VIDEO_ID"
  title="Video title"
  frameborder="0"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope"
  allowfullscreen
></iframe>

<!-- Embed Google Maps -->
<iframe
  src="https://maps.google.com/maps?q=Mumbai&output=embed"
  width="600"
  height="450"
  style="border:0;"
  allowfullscreen
  loading="lazy"
  title="Map of Mumbai"
></iframe>

<!-- Embed another website (if it allows) -->
<iframe src="https://example.com" width="100%" height="500"
        title="Example website" sandbox="allow-scripts"></iframe>`}
      />
      <Tip type="warning">
        iFrames can be a security risk. Use{" "}
        <code className="text-amber-300">sandbox</code> attribute to restrict
        what the embedded content can do. Never embed untrusted sites without
        sandboxing.
      </Tip>
    </div>
  );
}

function ChapterSemantic() {
  return (
    <div>
      <SectionTitle>Why Semantic HTML?</SectionTitle>
      <Prose>
        Semantic tags tell the browser AND developers AND search engines WHAT
        the content is. Compare these two pages — they look identical in the
        browser, but one is professional and one is spaghetti:
      </Prose>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
        <div className="bg-rose-950/30 border border-rose-700/30 rounded-xl p-4">
          <p className="text-rose-400 text-sm font-semibold mb-2">
            ❌ Without Semantics (div soup)
          </p>
          <CodeBlock
            code={`<div class="header">
  <div class="nav">...</div>
</div>
<div class="main">
  <div class="post">
    <div class="title">...</div>
    <div class="content">...</div>
  </div>
  <div class="sidebar">...</div>
</div>
<div class="footer">...</div>`}
          />
        </div>
        <div className="bg-emerald-950/30 border border-emerald-700/30 rounded-xl p-4">
          <p className="text-emerald-400 text-sm font-semibold mb-2">
            ✅ With Semantics
          </p>
          <CodeBlock
            code={`<header>
  <nav>...</nav>
</header>
<main>
  <article>
    <h1>...</h1>
    <p>...</p>
  </article>
  <aside>...</aside>
</main>
<footer>...</footer>`}
          />
        </div>
      </div>

      <SectionTitle>Complete Page Structure with Semantics</SectionTitle>
      <CodeBlock
        code={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>My Blog</title>
</head>
<body>

  <header>                          <!-- Page header: logo, site title -->
    <a href="/" aria-label="Home"><img src="logo.png" alt="MyBlog Logo" /></a>
    <nav aria-label="Main navigation">
      <ul>
        <li><a href="/home">Home</a></li>
        <li><a href="/blog">Blog</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  </header>

  <main>                            <!-- Primary page content -->

    <section aria-labelledby="featured-title">
      <h2 id="featured-title">Featured Articles</h2>

      <article>                     <!-- A self-contained piece of content -->
        <header>
          <h3>How to Learn HTML Fast</h3>
          <time datetime="2024-01-15">January 15, 2024</time>
          <address>By <a href="/author/jane">Jane Doe</a></address>
        </header>
        <p>HTML is the foundation of the web...</p>
        <figure>
          <img src="html-tutorial.jpg" alt="HTML code on screen" />
          <figcaption>A beginner setting up their first HTML file.</figcaption>
        </figure>
        <footer>
          <p>Tags: <a href="/tag/html">HTML</a>, <a href="/tag/web">Web Dev</a></p>
        </footer>
      </article>

    </section>

    <aside aria-label="Related links">   <!-- Sidebar content -->
      <h2>Related Posts</h2>
      <nav>
        <ul>
          <li><a href="/css-basics">CSS Basics</a></li>
          <li><a href="/js-intro">JS Introduction</a></li>
        </ul>
      </nav>
    </aside>

  </main>

  <footer>                          <!-- Page footer -->
    <nav aria-label="Footer navigation">
      <a href="/privacy">Privacy Policy</a>
      <a href="/terms">Terms</a>
    </nav>
    <p><small>&copy; 2024 MyBlog. All rights reserved.</small></p>
  </footer>

</body>
</html>`}
      />

      <Table
        headers={["Tag", "Meaning", "When to use"]}
        rows={[
          [
            "<header>",
            "Introductory content",
            "Top of page or top of article/section",
          ],
          [
            "<nav>",
            "Navigation links",
            "Menus, breadcrumbs, table of contents",
          ],
          [
            "<main>",
            "Main unique content",
            "Once per page — the primary content",
          ],
          [
            "<section>",
            "Thematic grouping",
            "A chunk of related content with a heading",
          ],
          [
            "<article>",
            "Self-contained content",
            "Blog post, news article, product card",
          ],
          [
            "<aside>",
            "Tangentially related",
            "Sidebar, callout boxes, ads, related links",
          ],
          ["<footer>", "Footer content", "Copyright, links, author info"],
          [
            "<figure>",
            "Media + caption group",
            "Images, code snippets, charts with captions",
          ],
          ["<figcaption>", "Caption for figure", "Inside <figure>"],
          ["<time>", "Date or time", "Publish dates, event times"],
          ["<address>", "Contact info", "Author or business contact info"],
          ["<mark>", "Highlighted text", "Search results, key terms"],
          [
            "<details>/<summary>",
            "Expandable content",
            "FAQ, collapsed sections",
          ],
        ]}
      />
    </div>
  );
}

function ChapterMeta() {
  return (
    <div>
      <SectionTitle>Meta Tags</SectionTitle>
      <Prose>
        Meta tags go inside{" "}
        <code className="text-violet-300 bg-slate-800 px-1 rounded text-xs">
          &lt;head&gt;
        </code>{" "}
        and provide information ABOUT the page to browsers, search engines, and
        social media platforms. Users never see them directly.
      </Prose>
      <CodeBlock
        code={`<head>
  <!-- Character encoding: ALWAYS first -->
  <meta charset="UTF-8" />

  <!-- Responsive design: ALWAYS second -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <!-- Page title: appears in browser tab and Google results -->
  <title>HTML Master Course — Learn From Zero to Pro | MyBlog</title>

  <!-- Description: shown in Google search results (150-160 chars) -->
  <meta name="description"
    content="Learn HTML from scratch with this complete course.
    Covers tags, forms, semantics, accessibility and more." />

  <!-- Keywords (ignored by Google, but some engines use it) -->
  <meta name="keywords" content="html tutorial, learn html, web development" />

  <!-- Author -->
  <meta name="author" content="Jane Doe" />

  <!-- Prevent search engine indexing (for dev/staging sites) -->
  <meta name="robots" content="noindex, nofollow" />

  <!-- For production: allow indexing -->
  <meta name="robots" content="index, follow" />

  <!-- Refresh page after 5 seconds (use sparingly) -->
  <meta http-equiv="refresh" content="5; url=https://newpage.com" />

  <!-- Theme color (mobile browser toolbar color) -->
  <meta name="theme-color" content="#6d28d9" />
</head>`}
      />

      <SectionTitle>Open Graph (Social Media Preview)</SectionTitle>
      <Prose>
        When someone shares your link on Facebook, Twitter, WhatsApp — these
        tags control the preview card.
      </Prose>
      <CodeBlock
        code={`<!-- Open Graph (Facebook, LinkedIn, WhatsApp) -->
<meta property="og:title"       content="Learn HTML from Zero to Pro" />
<meta property="og:description" content="The most complete HTML course online." />
<meta property="og:image"       content="https://example.com/og-image.jpg" />
<meta property="og:url"         content="https://example.com/html-course" />
<meta property="og:type"        content="website" />
<meta property="og:site_name"   content="MyBlog" />

<!-- Twitter Card -->
<meta name="twitter:card"        content="summary_large_image" />
<meta name="twitter:title"       content="Learn HTML from Zero to Pro" />
<meta name="twitter:description" content="The most complete HTML course." />
<meta name="twitter:image"       content="https://example.com/twitter-card.jpg" />
<meta name="twitter:creator"     content="@yourtwitterhandle" />`}
      />

      <SectionTitle>Basic SEO Principles</SectionTitle>
      {[
        {
          title: "One H1 Per Page",
          desc: "Google treats h1 as the page's main topic. Use it once, make it descriptive.",
        },
        {
          title: "Logical Heading Order",
          desc: "h1 → h2 → h3 — never skip levels. Google and screen readers follow this outline.",
        },
        {
          title: "Descriptive URLs",
          desc: "example.com/html-forms is better than example.com/page?id=123",
        },
        {
          title: "Alt Text for Images",
          desc: "Google reads alt attributes for image search. Be descriptive.",
        },
        {
          title: "Semantic HTML",
          desc: "Google understands article, header, nav. It helps rank the right content.",
        },
        {
          title: "Page Speed",
          desc: "Compress images, use lazy loading, minimize HTML. Google rewards fast pages.",
        },
        {
          title: "Internal Links",
          desc: "Link related pages together with <a> tags. Helps Google discover your content.",
        },
        {
          title: "Mobile-First",
          desc: "Google uses mobile-first indexing. Always use the viewport meta tag.",
        },
      ].map(({ title, desc }) => (
        <div key={title} className="flex gap-3 mb-3">
          <span className="text-violet-400 mt-1 flex-shrink-0">◆</span>
          <div>
            <span className="text-white font-semibold text-sm">{title}: </span>
            <span className="text-slate-400 text-sm">{desc}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function ChapterAccessibility() {
  return (
    <div>
      <SectionTitle>What is Accessibility?</SectionTitle>
      <Prose>
        Accessibility (often written as{" "}
        <strong className="text-white">a11y</strong> — "a" + 11 letters + "y")
        means building websites that EVERYONE can use — including people with
        visual, motor, hearing, or cognitive disabilities. About 15% of the
        world's population has some form of disability.
      </Prose>
      <Tip type="warning">
        In many countries, inaccessible websites are ILLEGAL. The Web Content
        Accessibility Guidelines (WCAG) are the international standard. Lawsuits
        for inaccessible websites are increasing.
      </Tip>

      <SectionTitle>Alt Text for Images</SectionTitle>
      <CodeBlock
        code={`<!-- For informative images: describe content -->
<img src="team.jpg" alt="The Acme Corp team of 12 people at their 2024 retreat" />

<!-- For functional images (buttons/links): describe the action -->
<a href="/home">
  <img src="logo.png" alt="Acme Corp — Go to homepage" />
</a>

<!-- For decorative images: EMPTY alt (screen reader skips it) -->
<img src="squiggle-divider.png" alt="" role="presentation" />

<!-- Never do this: -->
<img src="photo.jpg" alt="image" />    <!-- meaningless -->
<img src="photo.jpg" />                <!-- missing alt -->`}
      />

      <SectionTitle>Labels for Form Inputs</SectionTitle>
      <CodeBlock
        code={`<!-- ALWAYS label every input -->
<label for="email">Email Address</label>
<input type="email" id="email" name="email" required
       aria-describedby="email-hint" />
<span id="email-hint">We'll never share your email with anyone.</span>

<!-- Error state with aria-invalid -->
<label for="password">Password</label>
<input type="password" id="password"
       aria-invalid="true"
       aria-describedby="password-error" />
<span id="password-error" role="alert">
  Password must be at least 8 characters.
</span>`}
      />

      <SectionTitle>
        ARIA Basics (Accessible Rich Internet Applications)
      </SectionTitle>
      <Prose>
        ARIA attributes add semantic meaning to HTML when native semantics
        aren't enough. The first rule: always use native HTML elements when
        possible!
      </Prose>
      <CodeBlock
        code={`<!-- aria-label: names an element without visible text -->
<button aria-label="Close dialog">✕</button>
<nav aria-label="Breadcrumb navigation">...</nav>

<!-- aria-labelledby: points to an element that names this one -->
<section aria-labelledby="section-title">
  <h2 id="section-title">Our Services</h2>
  ...
</section>

<!-- aria-describedby: points to description text -->
<input type="text" aria-describedby="hint" />
<p id="hint">Enter your full legal name as on your ID.</p>

<!-- aria-hidden: hide from screen readers (decorative) -->
<span aria-hidden="true">🎉</span> Congratulations!

<!-- role: give an element a semantic role -->
<div role="alert">Your form was submitted successfully!</div>
<div role="dialog" aria-modal="true" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Confirm Delete</h2>
</div>

<!-- aria-expanded: for accordions and dropdowns -->
<button aria-expanded="false" aria-controls="menu">Menu</button>
<ul id="menu" hidden>...</ul>

<!-- aria-live: announce dynamic content changes -->
<div aria-live="polite" aria-atomic="true">
  <!-- Content changed here will be announced by screen readers -->
  Cart: 3 items
</div>`}
      />

      <SectionTitle>Keyboard Navigation</SectionTitle>
      <CodeBlock
        code={`<!-- All interactive elements must be keyboard-accessible -->
<!-- Native HTML elements work automatically: -->
<button>Click me</button>          <!-- Tab to focus, Enter/Space to click -->
<a href="/page">Link</a>           <!-- Tab to focus, Enter to follow -->
<input type="text" />              <!-- Tab to focus, type -->
<select>...</select>               <!-- Tab to focus, arrows to pick -->

<!-- If using div as button, add tabindex and role -->
<div role="button" tabindex="0"
     onclick="doSomething()"
     onkeypress="if(event.key==='Enter') doSomething()">
  Custom Button
</div>
<!-- But really — just use a <button>! -->`}
      />

      <SectionTitle>Colour Contrast and Skip Links</SectionTitle>
      <CodeBlock
        code={`<!-- Skip link: lets keyboard users skip to main content -->
<!-- This should be the FIRST element in body -->
<a href="#main-content" class="skip-link">
  Skip to main content
</a>

<style>
  .skip-link {
    position: absolute;
    top: -40px;
    left: 0;
    background: #000;
    color: #fff;
    padding: 8px;
    z-index: 100;
  }
  /* Show when focused with keyboard */
  .skip-link:focus { top: 0; }
</style>

<main id="main-content">
  <!-- page content -->
</main>`}
      />
      <Tip>
        Test your site with a screen reader! Use VoiceOver (Mac/iOS), NVDA
        (Windows, free), or TalkBack (Android). Tab through your page using only
        the keyboard. If you can't use it with a keyboard, disabled users can't
        either.
      </Tip>
    </div>
  );
}

function ChapterHTML5() {
  return (
    <div>
      <SectionTitle>New Semantic Tags in HTML5</SectionTitle>
      <Prose>
        HTML5 (released in 2014) was the biggest update in HTML's history. It
        added dozens of new tags, input types, and browser APIs.
      </Prose>
      <div className="flex flex-wrap gap-2 my-4">
        {[
          "<header>",
          "<footer>",
          "<nav>",
          "<main>",
          "<section>",
          "<article>",
          "<aside>",
          "<figure>",
          "<figcaption>",
          "<time>",
          "<mark>",
          "<details>",
          "<summary>",
          "<dialog>",
          "<progress>",
          "<meter>",
          "<template>",
          "<canvas>",
          "<svg>",
        ].map((tag) => (
          <Badge key={tag} color="violet">
            {tag}
          </Badge>
        ))}
      </div>

      <SectionTitle>New HTML5 Input Types</SectionTitle>
      <Table
        headers={["Input Type", "What it Shows"]}
        rows={[
          [
            'type="email"',
            "Mobile shows email keyboard; browser validates format",
          ],
          [
            'type="url"',
            "Mobile shows URL keyboard; browser validates URL format",
          ],
          ['type="tel"', "Mobile shows numeric telephone keyboard"],
          ['type="number"', "Shows spinners; min, max, step attributes"],
          ['type="range"', "Displays as a slider control"],
          ['type="date"', "Native date picker calendar"],
          ['type="time"', "Native time picker"],
          ['type="datetime-local"', "Date + time picker combined"],
          ['type="month"', "Month and year picker"],
          ['type="week"', "Week picker"],
          ['type="color"', "Native color picker"],
          ['type="search"', "With clear (×) button; optimized for search"],
        ]}
      />

      <SectionTitle>details and summary (Native Accordion)</SectionTitle>
      <CodeBlock
        code={`<!-- No JavaScript needed! Native expand/collapse -->
<details>
  <summary>What is HTML?</summary>
  <p>HTML is the standard markup language for web pages.
  It describes the structure of a webpage using tags.</p>
</details>

<details open>   <!-- open attribute makes it start expanded -->
  <summary>Is HTML hard to learn?</summary>
  <p>Not at all! HTML is one of the easiest languages to start with.
  You can build a basic webpage in under an hour.</p>
</details>`}
      />

      <SectionTitle>dialog Tag (Native Modal)</SectionTitle>
      <CodeBlock
        code={`<dialog id="myModal">
  <h2>Confirm Action</h2>
  <p>Are you sure you want to delete this?</p>
  <button onclick="document.getElementById('myModal').close()">
    Cancel
  </button>
  <button>Delete</button>
</dialog>

<button onclick="document.getElementById('myModal').showModal()">
  Open Modal
</button>`}
      />

      <SectionTitle>progress and meter</SectionTitle>
      <CodeBlock
        code={`<!-- progress: shows task completion -->
<label for="upload">Uploading file:</label>
<progress id="upload" value="70" max="100">70%</progress>

<!-- meter: shows a value within a range (not progress) -->
<label for="battery">Battery:</label>
<meter id="battery" value="0.75" min="0" max="1"
       low="0.2" high="0.8" optimum="0.9">75%</meter>

<label>Disk usage:</label>
<meter value="8" min="0" max="10" low="2" high="8">8 of 10 GB</meter>`}
      />

      <SectionTitle>HTML5 API Overview</SectionTitle>
      <Table
        headers={["API", "What it does"]}
        rows={[
          ["Geolocation API", "Get user's GPS location (with permission)"],
          [
            "localStorage / sessionStorage",
            "Store data in browser (no server needed)",
          ],
          ["Drag and Drop API", "Native drag-and-drop interactions"],
          ["Canvas API", "Draw 2D graphics with JavaScript"],
          ["Web Workers", "Run JavaScript in background threads"],
          ["Fetch API", "Make network requests (replaced XMLHttpRequest)"],
          ["Service Workers", "Enable offline mode and push notifications"],
          ["WebSockets", "Real-time bidirectional communication"],
          ["History API", "Manipulate browser history without reload"],
          ["Notifications API", "Send browser push notifications"],
        ]}
      />
    </div>
  );
}

function ChapterBestPractices() {
  return (
    <div>
      <SectionTitle>Clean Structure</SectionTitle>
      <CodeBlock
        code={`<!-- ✅ Good: Properly structured, semantic, indented -->
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Descriptive Page Title — Brand Name</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>

  <header>
    <nav aria-label="Main">
      <a href="/" aria-label="Home">Logo</a>
      <ul>
        <li><a href="/about">About</a></li>
      </ul>
    </nav>
  </header>

  <main id="main-content">
    <h1>Page Heading</h1>
    <p>Content here...</p>
  </main>

  <footer>
    <p>&copy; 2024 Company</p>
  </footer>

  <!-- Scripts at end of body for performance -->
  <script src="app.js"></script>

</body>
</html>`}
      />

      <SectionTitle>Naming Conventions</SectionTitle>
      <CodeBlock
        code={`<!-- IDs and class names: lowercase, hyphen-separated (kebab-case) -->
<div id="main-content" class="hero-section">
<button class="btn-primary">

<!-- NOT like this: -->
<div id="MainContent" class="HeroSection">   <!-- PascalCase: avoid -->
<div id="main_content" class="hero_section"> <!-- snake_case: avoid -->
<div id="maincontent" class="herosection">   <!-- no separator: avoid -->

<!-- File names: also lowercase with hyphens -->
<!-- about-us.html  hero-image.jpg  main-styles.css -->`}
      />

      <SectionTitle>Performance Best Practices</SectionTitle>
      {[
        {
          icon: "🖼️",
          title: "Optimize Images",
          desc: 'Convert to WebP, compress images, use srcset for responsive, add loading="lazy"',
        },
        {
          icon: "📜",
          title: "Script Placement",
          desc: "Put <script> tags just before </body>, or use defer/async attributes on <script> in <head>",
        },
        {
          icon: "🎨",
          title: "CSS in Head",
          desc: 'Always put <link rel="stylesheet"> in <head> to prevent FOUC (Flash of Unstyled Content)',
        },
        {
          icon: "🔗",
          title: "Preload Critical Resources",
          desc: '<link rel="preload" href="font.woff2" as="font" crossorigin /> for important fonts/images',
        },
        {
          icon: "📦",
          title: "Minimize HTML",
          desc: "Remove unnecessary comments, whitespace in production. Use a build tool like Vite or Webpack",
        },
        {
          icon: "♻️",
          title: "Reuse Components",
          desc: "Avoid repeating the same HTML. Use templates, includes, or components",
        },
        {
          icon: "✅",
          title: "Validate HTML",
          desc: "Use validator.w3.org to check your HTML for errors regularly",
        },
      ].map(({ icon, title, desc }) => (
        <div
          key={title}
          className="flex gap-3 mb-3 p-3 bg-slate-800/50 rounded-xl border border-slate-700/50"
        >
          <span className="text-xl flex-shrink-0">{icon}</span>
          <div>
            <p className="text-white font-semibold text-sm">{title}</p>
            <p className="text-slate-400 text-xs mt-0.5">{desc}</p>
          </div>
        </div>
      ))}

      <SectionTitle>Common Mistakes to Avoid</SectionTitle>
      <CodeBlock
        code={`<!-- ❌ Using tables for layout -->
<table><tr><td>Navigation</td><td>Content</td></tr></table>
<!-- ✅ Use flexbox/grid via CSS instead -->

<!-- ❌ Using <br> for spacing -->
<p>First paragraph</p><br /><br /><br /><p>Second paragraph</p>
<!-- ✅ Use CSS margin/padding -->

<!-- ❌ Inline styles everywhere -->
<p style="color:red; font-size:20px; margin:10px;">Text</p>
<!-- ✅ Use CSS classes -->

<!-- ❌ Missing alt on images -->
<img src="photo.jpg" />
<!-- ✅ Always have alt -->
<img src="photo.jpg" alt="Description" />

<!-- ❌ Using <div> for everything -->
<div class="button" onclick="...">Click me</div>
<!-- ✅ Use semantic button -->
<button type="button">Click me</button>

<!-- ❌ Empty heading tags -->
<h1></h1>
<!-- ✅ Only use headings with actual content -->`}
      />
    </div>
  );
}

function ChapterRealWorld() {
  return (
    <div>
      <SectionTitle>Simple Webpage Layout</SectionTitle>
      <CodeBlock
        code={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>My Website</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: sans-serif; }
    header { background: #1e1b4b; color: white; padding: 1rem 2rem;
             display: flex; justify-content: space-between; align-items: center; }
    nav a { color: white; text-decoration: none; margin-left: 1.5rem; }
    main { max-width: 1100px; margin: 2rem auto; padding: 0 1rem;
           display: grid; grid-template-columns: 2fr 1fr; gap: 2rem; }
    footer { background: #111; color: #aaa; text-align: center; padding: 1rem; }
    @media (max-width: 768px) {
      main { grid-template-columns: 1fr; }
    }
  </style>
</head>
<body>
  <header>
    <a href="/" style="color:white; font-size:1.5rem; font-weight:bold;">MySite</a>
    <nav>
      <a href="/about">About</a>
      <a href="/blog">Blog</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>

  <main>
    <section>
      <h1>Welcome to MySite</h1>
      <p>This is the main content area...</p>
    </section>
    <aside>
      <h2>Recent Posts</h2>
      <ul>
        <li><a href="#">Post One</a></li>
        <li><a href="#">Post Two</a></li>
      </ul>
    </aside>
  </main>

  <footer>
    <p>&copy; 2024 MySite. Built with HTML.</p>
  </footer>
</body>
</html>`}
      />

      <SectionTitle>Blog Page Structure</SectionTitle>
      <CodeBlock
        code={`<main>
  <article class="blog-post">
    <header>
      <h1>10 HTML Tips Every Developer Should Know</h1>
      <div class="post-meta">
        <address>By <a href="/about/john" rel="author">John Doe</a></address>
        <time datetime="2024-03-15">March 15, 2024</time>
        <span>5 min read</span>
      </div>
      <img src="hero.jpg" alt="Developer coding at desk" />
    </header>

    <section>
      <h2>1. Always Use Semantic HTML</h2>
      <p>Semantic HTML is the foundation of...</p>
      <figure>
        <img src="semantic-diagram.png" alt="Diagram of semantic HTML structure" />
        <figcaption>Fig 1: How semantic elements structure a page.</figcaption>
      </figure>
    </section>

    <section>
      <h2>2. Label Every Input</h2>
      <p>Screen readers depend on labels to...</p>
    </section>

    <footer>
      <div class="tags">
        Tags:
        <a href="/tag/html" rel="tag">HTML</a>
        <a href="/tag/tips" rel="tag">Tips</a>
      </div>
      <div class="share">
        Share: <a href="...">Twitter</a> | <a href="...">LinkedIn</a>
      </div>
    </footer>
  </article>

  <section class="comments">
    <h2>Comments (3)</h2>
    <!-- Comments would go here -->
  </section>
</main>`}
      />

      <SectionTitle>Landing Page Structure</SectionTitle>
      <CodeBlock
        code={`<body>
  <!-- 1. Sticky Navigation -->
  <header>
    <nav>Logo + Links + CTA Button</nav>
  </header>

  <!-- 2. Hero Section -->
  <section class="hero">
    <h1>The Tagline That Sells</h1>
    <p>Supporting description in 1-2 sentences.</p>
    <a href="/signup" class="cta">Get Started Free →</a>
  </section>

  <!-- 3. Social Proof / Logos -->
  <section class="trusted-by">
    <p>Trusted by 10,000+ developers</p>
    <div class="logos">
      <img src="google.svg" alt="Google" />
      <img src="microsoft.svg" alt="Microsoft" />
    </div>
  </section>

  <!-- 4. Features Grid -->
  <section class="features">
    <h2>Everything you need</h2>
    <div class="features-grid">
      <article class="feature-card">
        <img src="icon1.svg" alt="" aria-hidden="true" />
        <h3>Fast</h3>
        <p>Lightning quick performance.</p>
      </article>
      <!-- More cards... -->
    </div>
  </section>

  <!-- 5. Testimonials -->
  <section class="testimonials">
    <h2>What people say</h2>
    <blockquote>
      "This product changed my workflow." — Sarah, Developer
    </blockquote>
  </section>

  <!-- 6. Pricing -->
  <section class="pricing">
    <h2>Simple, transparent pricing</h2>
    <!-- Pricing cards -->
  </section>

  <!-- 7. Final CTA -->
  <section class="cta-banner">
    <h2>Ready to get started?</h2>
    <a href="/signup">Sign up free today</a>
  </section>

  <!-- 8. Footer -->
  <footer>
    Links + Social + Copyright
  </footer>
</body>`}
      />
    </div>
  );
}

function ChapterProjects() {
  return (
    <div>
      <SectionTitle>Project 1: Contact Form</SectionTitle>
      <Tip type="info">
        Build this yourself! Copy the code, open it in a browser, and style it
        with CSS.
      </Tip>
      <CodeBlock
        code={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Contact Us</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; background: #f5f5f5;
           display: flex; justify-content: center; padding: 2rem; }
    .form-card { background: white; padding: 2rem; border-radius: 12px;
                 width: 100%; max-width: 500px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); }
    h1 { color: #1e1b4b; margin-bottom: 0.25rem; }
    p.subtitle { color: #666; margin-bottom: 2rem; font-size: 0.9rem; }
    .field { margin-bottom: 1.25rem; }
    label { display: block; font-weight: 600; font-size: 0.875rem;
            color: #374151; margin-bottom: 0.4rem; }
    input, select, textarea {
      width: 100%; padding: 0.625rem 0.875rem;
      border: 1.5px solid #d1d5db; border-radius: 8px;
      font-size: 0.95rem; transition: border-color 0.2s;
    }
    input:focus, select:focus, textarea:focus {
      outline: none; border-color: #6d28d9;
      box-shadow: 0 0 0 3px rgba(109,40,217,0.15);
    }
    textarea { resize: vertical; min-height: 120px; }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    .checkbox-label { display: flex; align-items: flex-start; gap: 0.5rem;
                      font-weight: normal; cursor: pointer; }
    .checkbox-label input { width: auto; margin-top: 3px; }
    .btn { width: 100%; padding: 0.75rem; background: #6d28d9; color: white;
           border: none; border-radius: 8px; font-size: 1rem;
           font-weight: 600; cursor: pointer; transition: background 0.2s; }
    .btn:hover { background: #5b21b6; }
    @media (max-width: 480px) { .row { grid-template-columns: 1fr; } }
  </style>
</head>
<body>
  <div class="form-card">
    <h1>Contact Us</h1>
    <p class="subtitle">We'll get back to you within 24 hours.</p>

    <form action="/contact" method="POST">
      <div class="row">
        <div class="field">
          <label for="fname">First Name *</label>
          <input type="text" id="fname" name="fname"
                 placeholder="John" required />
        </div>
        <div class="field">
          <label for="lname">Last Name *</label>
          <input type="text" id="lname" name="lname"
                 placeholder="Doe" required />
        </div>
      </div>

      <div class="field">
        <label for="email">Email *</label>
        <input type="email" id="email" name="email"
               placeholder="john@example.com" required />
      </div>

      <div class="field">
        <label for="phone">Phone</label>
        <input type="tel" id="phone" name="phone"
               placeholder="+91 98765 43210" />
      </div>

      <div class="field">
        <label for="subject">Subject *</label>
        <select id="subject" name="subject" required>
          <option value="">Select a topic...</option>
          <option value="general">General Inquiry</option>
          <option value="support">Technical Support</option>
          <option value="billing">Billing</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div class="field">
        <label for="message">Message *</label>
        <textarea id="message" name="message" required
                  minlength="20" placeholder="How can we help?"></textarea>
      </div>

      <div class="field">
        <label class="checkbox-label">
          <input type="checkbox" name="consent" required />
          I agree to the <a href="/privacy">Privacy Policy</a> *
        </label>
      </div>

      <button type="submit" class="btn">Send Message ✉️</button>
    </form>
  </div>
</body>
</html>`}
      />

      <SectionTitle>Project 2: Data Table UI</SectionTitle>
      <CodeBlock
        code={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Student Results</title>
  <style>
    body { font-family: 'Segoe UI', sans-serif; background: #f1f5f9;
           padding: 2rem; }
    .table-wrapper { background: white; border-radius: 12px;
                     overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.08); }
    .table-header { padding: 1.25rem 1.5rem; border-bottom: 1px solid #e2e8f0;
                    display: flex; justify-content: space-between; align-items: center; }
    .table-header h2 { font-size: 1.1rem; color: #1e293b; }
    .badge { background: #ede9fe; color: #6d28d9; padding: 0.25rem 0.75rem;
             border-radius: 9999px; font-size: 0.8rem; font-weight: 600; }
    table { width: 100%; border-collapse: collapse; }
    thead { background: #f8fafc; }
    th { padding: 0.875rem 1.25rem; text-align: left; font-size: 0.78rem;
         text-transform: uppercase; letter-spacing: 0.05em; color: #64748b;
         font-weight: 600; border-bottom: 1px solid #e2e8f0; }
    td { padding: 0.875rem 1.25rem; border-bottom: 1px solid #f1f5f9;
         font-size: 0.9rem; color: #334155; }
    tr:last-child td { border-bottom: none; }
    tr:hover td { background: #f8fafc; }
    .avatar { width: 32px; height: 32px; border-radius: 50%;
              background: #6d28d9; color: white; display: inline-flex;
              align-items: center; justify-content: center;
              font-weight: 700; font-size: 0.8rem; margin-right: 0.5rem; }
    .name-cell { display: flex; align-items: center; }
    .grade { padding: 0.2rem 0.6rem; border-radius: 6px; font-weight: 600;
             font-size: 0.8rem; }
    .grade-a { background:#dcfce7; color:#166534; }
    .grade-b { background:#dbeafe; color:#1d4ed8; }
    .grade-c { background:#fef9c3; color:#854d0e; }
    .grade-f { background:#fee2e2; color:#991b1b; }
  </style>
</head>
<body>
  <div class="table-wrapper">
    <div class="table-header">
      <h2>Student Results — Semester 1</h2>
      <span class="badge">5 Students</span>
    </div>
    <table>
      <thead>
        <tr>
          <th scope="col">Student</th>
          <th scope="col">Roll No</th>
          <th scope="col">HTML</th>
          <th scope="col">CSS</th>
          <th scope="col">JavaScript</th>
          <th scope="col">Total</th>
          <th scope="col">Grade</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><div class="name-cell"><span class="avatar">A</span>Alice Singh</div></td>
          <td>101</td><td>92</td><td>88</td><td>95</td><td>275/300</td>
          <td><span class="grade grade-a">A</span></td>
        </tr>
        <tr>
          <td><div class="name-cell"><span class="avatar">B</span>Bob Kumar</div></td>
          <td>102</td><td>78</td><td>82</td><td>74</td><td>234/300</td>
          <td><span class="grade grade-b">B</span></td>
        </tr>
        <tr>
          <td><div class="name-cell"><span class="avatar">C</span>Carol Patel</div></td>
          <td>103</td><td>65</td><td>70</td><td>68</td><td>203/300</td>
          <td><span class="grade grade-c">C</span></td>
        </tr>
        <tr>
          <td><div class="name-cell"><span class="avatar">D</span>David Rao</div></td>
          <td>104</td><td>45</td><td>52</td><td>40</td><td>137/300</td>
          <td><span class="grade grade-f">F</span></td>
        </tr>
        <tr>
          <td><div class="name-cell"><span class="avatar">E</span>Eva Sharma</div></td>
          <td>105</td><td>88</td><td>91</td><td>89</td><td>268/300</td>
          <td><span class="grade grade-a">A</span></td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <td colspan="5" style="font-weight:600; color:#1e293b;">Class Average</td>
          <td style="font-weight:600; color:#6d28d9;">223.4/300</td>
          <td></td>
        </tr>
      </tfoot>
    </table>
  </div>
</body>
</html>`}
      />

      <SectionTitle>Project 3: Simple Portfolio Layout</SectionTitle>
      <CodeBlock
        code={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="John Doe — Frontend Developer Portfolio" />
  <title>John Doe | Frontend Developer</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    :root { --primary: #6d28d9; --dark: #0f172a; --gray: #64748b; }
    body { font-family: 'Segoe UI', system-ui, sans-serif;
           background: var(--dark); color: #e2e8f0; line-height: 1.6; }
    a { color: var(--primary); text-decoration: none; }
    a:hover { text-decoration: underline; }

    /* Nav */
    nav { position: sticky; top: 0; background: rgba(15,23,42,0.95);
          backdrop-filter: blur(10px); padding: 1rem 2rem;
          display: flex; justify-content: space-between; align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.08); z-index: 100; }
    .nav-logo { font-weight: 800; font-size: 1.2rem; color: #fff; }
    .nav-links { display: flex; gap: 1.5rem; }
    .nav-links a { color: #94a3b8; font-size: 0.9rem; }
    .nav-links a:hover { color: #fff; text-decoration: none; }

    /* Hero */
    .hero { min-height: 90vh; display: flex; align-items: center;
            justify-content: center; text-align: center; padding: 4rem 2rem;
            background: radial-gradient(ellipse at 50% 50%, #1e1b4b 0%, var(--dark) 70%); }
    .hero-avatar { width: 100px; height: 100px; border-radius: 50%;
                   background: var(--primary); display: flex; align-items: center;
                   justify-content: center; font-size: 2.5rem; margin: 0 auto 1.5rem; }
    .hero h1 { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800;
               color: #fff; margin-bottom: 0.5rem; }
    .hero .role { color: var(--primary); font-size: 1.1rem; font-weight: 600;
                  margin-bottom: 1rem; }
    .hero p { color: #94a3b8; max-width: 500px; margin: 0 auto 2rem; }
    .btn-group { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
    .btn { padding: 0.75rem 1.75rem; border-radius: 8px; font-weight: 600;
           font-size: 0.9rem; transition: 0.2s; display: inline-block; }
    .btn-primary { background: var(--primary); color: #fff; border: none; }
    .btn-primary:hover { background: #5b21b6; text-decoration: none; }
    .btn-secondary { background: transparent; color: #e2e8f0;
                     border: 1.5px solid #334155; }
    .btn-secondary:hover { border-color: var(--primary); text-decoration: none; }

    /* Sections */
    section { padding: 5rem 2rem; max-width: 1000px; margin: 0 auto; }
    .section-title { font-size: 1.75rem; font-weight: 800; color: #fff;
                     text-align: center; margin-bottom: 0.5rem; }
    .section-sub { color: var(--gray); text-align: center; margin-bottom: 3rem; }

    /* Skills */
    .skills-grid { display: flex; flex-wrap: wrap; gap: 0.75rem;
                   justify-content: center; }
    .skill-tag { background: #1e293b; border: 1px solid #334155;
                 color: #e2e8f0; padding: 0.5rem 1.25rem;
                 border-radius: 9999px; font-size: 0.875rem; }

    /* Projects */
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                     gap: 1.5rem; }
    .project-card { background: #1e293b; border: 1px solid #334155;
                    border-radius: 16px; overflow: hidden;
                    transition: transform 0.2s, border-color 0.2s; }
    .project-card:hover { transform: translateY(-4px); border-color: var(--primary); }
    .project-img { height: 180px; background: linear-gradient(135deg, #4c1d95, #1e40af);
                   display: flex; align-items: center; justify-content: center;
                   font-size: 3rem; }
    .project-body { padding: 1.25rem; }
    .project-body h3 { color: #fff; font-weight: 700; margin-bottom: 0.5rem; }
    .project-body p { color: #94a3b8; font-size: 0.875rem; margin-bottom: 1rem; }
    .tech-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .tech { background: #0f172a; color: var(--primary); font-size: 0.75rem;
            padding: 0.2rem 0.6rem; border-radius: 4px; font-weight: 600; }

    /* Contact */
    .contact-form { max-width: 540px; margin: 0 auto; }
    .form-group { margin-bottom: 1.25rem; }
    label { display: block; font-size: 0.85rem; color: #94a3b8;
            margin-bottom: 0.4rem; font-weight: 500; }
    input, textarea { width: 100%; background: #1e293b; border: 1.5px solid #334155;
                      color: #e2e8f0; padding: 0.75rem 1rem; border-radius: 8px;
                      font-size: 0.9rem; transition: border-color 0.2s; }
    input:focus, textarea:focus { outline: none; border-color: var(--primary); }
    textarea { resize: vertical; min-height: 140px; }

    /* Footer */
    footer { text-align: center; padding: 2rem; border-top: 1px solid #1e293b;
             color: var(--gray); font-size: 0.875rem; }
    @media (max-width: 600px) {
      .nav-links { display: none; }
    }
  </style>
</head>
<body>

  <nav>
    <span class="nav-logo">JD.</span>
    <div class="nav-links">
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>

  <!-- Hero -->
  <div class="hero">
    <div>
      <div class="hero-avatar" aria-hidden="true">👨‍💻</div>
      <h1>John Doe</h1>
      <p class="role">Frontend Developer</p>
      <p>I build beautiful, accessible, and performant web experiences.
         Passionate about clean code and great user interfaces.</p>
      <div class="btn-group">
        <a href="#projects" class="btn btn-primary">View My Work</a>
        <a href="#contact"  class="btn btn-secondary">Get In Touch</a>
      </div>
    </div>
  </div>

  <!-- About / Skills -->
  <section id="about">
    <h2 class="section-title">Skills & Technologies</h2>
    <p class="section-sub">Technologies I work with every day</p>
    <div class="skills-grid">
      <span class="skill-tag">HTML5</span>
      <span class="skill-tag">CSS3</span>
      <span class="skill-tag">JavaScript</span>
      <span class="skill-tag">React</span>
      <span class="skill-tag">Tailwind CSS</span>
      <span class="skill-tag">Git & GitHub</span>
      <span class="skill-tag">Figma</span>
      <span class="skill-tag">Node.js</span>
      <span class="skill-tag">SQL</span>
      <span class="skill-tag">REST APIs</span>
    </div>
  </section>

  <!-- Projects -->
  <section id="projects">
    <h2 class="section-title">Featured Projects</h2>
    <p class="section-sub">Things I've built</p>
    <div class="projects-grid">
      <article class="project-card">
        <div class="project-img">🛒</div>
        <div class="project-body">
          <h3>E-Commerce Store</h3>
          <p>A full-featured online shop with cart, checkout, and payment integration.</p>
          <div class="tech-stack">
            <span class="tech">HTML</span>
            <span class="tech">CSS</span>
            <span class="tech">React</span>
          </div>
        </div>
      </article>
      <article class="project-card">
        <div class="project-img" style="background: linear-gradient(135deg,#064e3b,#065f46)">📊</div>
        <div class="project-body">
          <h3>Analytics Dashboard</h3>
          <p>Real-time data dashboard with charts, filters, and export functionality.</p>
          <div class="tech-stack">
            <span class="tech">HTML</span>
            <span class="tech">JS</span>
            <span class="tech">Chart.js</span>
          </div>
        </div>
      </article>
      <article class="project-card">
        <div class="project-img" style="background: linear-gradient(135deg,#7c2d12,#9a3412)">✍️</div>
        <div class="project-body">
          <h3>Blog Platform</h3>
          <p>Markdown-powered blogging platform with search and category filtering.</p>
          <div class="tech-stack">
            <span class="tech">HTML</span>
            <span class="tech">CSS</span>
            <span class="tech">Node.js</span>
          </div>
        </div>
      </article>
    </div>
  </section>

  <!-- Contact -->
  <section id="contact">
    <h2 class="section-title">Get In Touch</h2>
    <p class="section-sub">I'm currently open for new opportunities</p>
    <div class="contact-form">
      <form action="/contact" method="POST">
        <div class="form-group">
          <label for="c-name">Your Name</label>
          <input type="text" id="c-name" name="name" placeholder="Jane Smith" required />
        </div>
        <div class="form-group">
          <label for="c-email">Email Address</label>
          <input type="email" id="c-email" name="email"
                 placeholder="jane@example.com" required />
        </div>
        <div class="form-group">
          <label for="c-msg">Message</label>
          <textarea id="c-msg" name="message"
                    placeholder="Hi John, I'd love to work with you on..."
                    required></textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">
          Send Message →
        </button>
      </form>
    </div>
  </section>

  <footer>
    <p>Designed & built by <strong>John Doe</strong> with 💜 using HTML & CSS</p>
    <p style="margin-top:0.5rem;">
      <a href="https://github.com">GitHub</a> ·
      <a href="https://linkedin.com">LinkedIn</a> ·
      <a href="https://twitter.com">Twitter</a>
    </p>
  </footer>

</body>
</html>`}
      />
      <Tip type="info">
        These projects are starter templates. Add your own content, deploy them
        to GitHub Pages or Netlify (both free!), and add them to your portfolio.
      </Tip>
    </div>
  );
}

const CHAPTER_CONTENT = {
  intro: <ChapterIntro />,
  web: <ChapterWeb />,
  basics: <ChapterBasics />,
  tags: <ChapterTags />,
  text: <ChapterText />,
  links: <ChapterLinks />,
  lists: <ChapterLists />,
  tables: <ChapterTables />,
  forms: <ChapterForms />,
  media: <ChapterMedia />,
  semantic: <ChapterSemantic />,
  meta: <ChapterMeta />,
  accessibility: <ChapterAccessibility />,
  html5: <ChapterHTML5 />,
  bestpractices: <ChapterBestPractices />,
  realworld: <ChapterRealWorld />,
  projects: <ChapterProjects />,
};

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────

export default function Html2() {
  const [activeChapter, setActiveChapter] = useState("intro");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [progress, setProgress] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("html-course-progress") || "{}");
    } catch {
      return {};
    }
  });
  const contentRef = useRef(null);

  const markComplete = (id) => {
    const next = { ...progress, [id]: true };
    setProgress(next);
    try {
      localStorage.setItem("html-course-progress", JSON.stringify(next));
    } catch {}
  };

  const currentIdx = CHAPTERS.findIndex((c) => c.id === activeChapter);
  const currentChapter = CHAPTERS[currentIdx];
  const completedCount = Object.keys(progress).filter(
    (k) => progress[k],
  ).length;

  const navigate = (id) => {
    setActiveChapter(id);
    setSidebarOpen(false);
    if (contentRef.current)
      contentRef.current.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden"
      style={{
        fontFamily: "'IBM Plex Sans', 'Segoe UI', system-ui, sans-serif",
      }}
    >
      {/* ── SIDEBAR ── */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 border-r border-slate-800
          flex flex-col transition-transform duration-300
          lg:static lg:translate-x-0 lg:flex
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="px-5 py-5 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center text-white font-black text-sm">
              &lt;/&gt;
            </div>
            <div>
              <p className="font-bold text-white text-sm leading-tight">
                HTML Master Course
              </p>
              <p className="text-xs text-slate-500">Zero → Pro Level</p>
            </div>
          </div>
          {/* Progress bar */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-slate-500 mb-1.5">
              <span>Progress</span>
              <span className="text-violet-400 font-semibold">
                {completedCount}/{CHAPTERS.length} chapters
              </span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full transition-all duration-500"
                style={{
                  width: `${(completedCount / CHAPTERS.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Chapter list */}
        <nav className="flex-1 overflow-y-auto py-3 px-3">
          {CHAPTERS.map((ch) => {
            const isActive = ch.id === activeChapter;
            const isDone = progress[ch.id];
            return (
              <button
                key={ch.id}
                onClick={() => navigate(ch.id)}
                className={`
                  w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5
                  transition-all duration-150 group
                  ${
                    isActive
                      ? "bg-violet-600/20 border border-violet-500/30 text-white"
                      : "hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-transparent"
                  }
                `}
              >
                <span
                  className={`text-base flex-shrink-0 ${isActive ? "opacity-100" : "opacity-60 group-hover:opacity-100"}`}
                >
                  {ch.icon}
                </span>
                <span className="text-xs flex-1 font-medium leading-tight">
                  {ch.title}
                </span>
                <span
                  className={`flex-shrink-0 w-4 h-4 rounded-full flex items-center justify-center text-xs
                  ${isDone ? "bg-emerald-500 text-white" : "bg-slate-800 text-slate-600"}`}
                >
                  {isDone ? (
                    "✓"
                  ) : (
                    <span className="text-slate-600 text-xs">{ch.num}</span>
                  )}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ── MAIN CONTENT ── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-3 px-4 py-3 border-b border-slate-800 bg-slate-900/80 backdrop-blur flex-shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            aria-label="Open sidebar"
          >
            ☰
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-slate-500 text-xs">
                {currentChapter.num}
              </span>
              <span className="text-slate-600 text-xs">/</span>
              <span className="text-white font-semibold text-sm truncate">
                {currentChapter.title}
              </span>
              <span className="text-xl hidden sm:block">
                {currentChapter.icon}
              </span>
            </div>
          </div>
          {/* Badge labels */}
          <div className="hidden sm:flex items-center gap-2">
            {currentIdx < 6 && <Badge color="emerald">Beginner</Badge>}
            {currentIdx >= 6 && currentIdx < 12 && (
              <Badge color="blue">Intermediate</Badge>
            )}
            {currentIdx >= 12 && <Badge color="violet">Advanced</Badge>}
          </div>
        </header>

        {/* Scrollable content */}
        <main ref={contentRef} className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
            {/* Chapter hero */}
            <div className="mb-8 pb-6 border-b border-slate-800">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600/30 to-fuchsia-600/30 border border-violet-500/20 flex items-center justify-center text-3xl">
                  {currentChapter.icon}
                </div>
                <div>
                  <div className="text-violet-400 font-mono text-xs mb-1">
                    Chapter {currentChapter.num}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                    {currentChapter.title}
                  </h1>
                  {currentIdx < 6 && (
                    <p className="text-emerald-400 text-xs font-semibold mt-1">
                      🟢 Beginner Level
                    </p>
                  )}
                  {currentIdx >= 6 && currentIdx < 12 && (
                    <p className="text-blue-400 text-xs font-semibold mt-1">
                      🔵 Intermediate Level
                    </p>
                  )}
                  {currentIdx >= 12 && (
                    <p className="text-violet-400 text-xs font-semibold mt-1">
                      🟣 Advanced Level
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Chapter body */}
            <div>{CHAPTER_CONTENT[activeChapter]}</div>

            {/* Bottom navigation */}
            <div className="mt-12 pt-6 border-t border-slate-800">
              {!progress[activeChapter] && (
                <button
                  onClick={() => markComplete(activeChapter)}
                  className="w-full mb-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <span>✓</span> Mark Chapter as Complete
                </button>
              )}
              {progress[activeChapter] && (
                <div className="w-full mb-4 py-3 rounded-xl bg-emerald-900/30 border border-emerald-700/40 text-emerald-400 font-semibold text-sm text-center flex items-center justify-center gap-2">
                  <span>✓</span> Chapter Completed!
                </div>
              )}

              <div className="flex gap-3">
                {currentIdx > 0 && (
                  <button
                    onClick={() => navigate(CHAPTERS[currentIdx - 1].id)}
                    className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium text-sm transition-colors text-left flex items-center gap-2"
                  >
                    <span className="text-slate-500">←</span>
                    <span className="truncate">
                      {CHAPTERS[currentIdx - 1].title}
                    </span>
                  </button>
                )}
                {currentIdx < CHAPTERS.length - 1 && (
                  <button
                    onClick={() => navigate(CHAPTERS[currentIdx + 1].id)}
                    className="flex-1 py-3 px-4 rounded-xl bg-violet-700 hover:bg-violet-600 text-white font-semibold text-sm transition-colors text-right flex items-center justify-end gap-2"
                  >
                    <span className="truncate">
                      {CHAPTERS[currentIdx + 1].title}
                    </span>
                    <span>→</span>
                  </button>
                )}
                {currentIdx === CHAPTERS.length - 1 && (
                  <div className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-violet-700 to-fuchsia-600 text-white font-bold text-sm text-center">
                    🎉 Course Complete! You're an HTML Pro.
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
