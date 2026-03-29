import { useState, useEffect, useRef } from "react";

const sections = [
  {
    id: 1,
    icon: "🌐",
    title: "Introduction to IT Industry",
    tag: "Fundamentals",
    content: [
      {
        heading: "What is the IT Sector?",
        body: `The Information Technology (IT) sector is a massive industry that focuses on using computers, software, and networks to store, process, transmit, and manage data. Everything from your smartphone apps to banking systems, Google Search, Netflix streaming, hospital management, and space exploration software — all of it is built by people in the IT industry.

The IT sector includes:
• **Software Development** — Building apps, websites, and systems
• **Hardware Engineering** — Designing physical computers, chips, servers
• **Networking & Infrastructure** — Setting up and managing internet and internal networks
• **Cybersecurity** — Protecting systems and data from attacks
• **Data Science & AI** — Analyzing data and building intelligent systems
• **Cloud Computing** — Running services on internet-based servers
• **IT Support** — Helping users and companies maintain technology`,
      },
      {
        heading: "How the Software Industry Works",
        body: `Companies in the software industry work in different models:

**Product-Based Companies** build their own software products and sell/license them to users. Examples: Google, Microsoft, Meta, Spotify. Developers here work on a specific product and improve it continuously.

**Service-Based Companies** (also called IT services companies) take projects from other businesses and build custom software for them. Examples: Infosys, TCS, Wipro, Accenture. Developers here work on various client projects.

**Startups** are small, fast-moving companies building new products or services. They often work with cutting-edge technology and give developers exposure to many areas at once.

**Freelance / Consulting** — Independent developers who take projects directly from clients.

Knowing which type of company you're in changes HOW you work, WHAT you build, and the PACE of development.`,
      },
      {
        heading: "Real-World Development Lifecycle",
        body: `Every software product goes through a lifecycle. Understanding this is crucial for any developer:

1. **Requirement Gathering** — The business team talks to clients or users to understand what needs to be built.
2. **Design** — UI/UX designers create wireframes and mockups of how the product will look.
3. **Planning** — Developers, managers, and designers break the project into tasks and estimate time.
4. **Development** — Developers write code to build the features.
5. **Testing** — QA (Quality Assurance) engineers test the software to find bugs.
6. **Deployment** — The finished software is released to real servers so users can access it.
7. **Maintenance** — After launch, developers fix bugs, improve performance, and add new features.

💡 **Key Insight**: Real development is never perfectly linear. You'll often go back and forth between development and testing, or redesign something mid-sprint. This is normal and expected.`,
      },
    ],
  },
  {
    id: 2,
    icon: "🏗️",
    title: "How Software is Built",
    tag: "Process",
    content: [
      {
        heading:
          "Idea → Planning → Development → Testing → Deployment → Maintenance",
        body: `Let's walk through a real-world example. Imagine a company wants to build a food delivery app like Zomato.

**Step 1 — Idea**: "We want an app where users can order food from nearby restaurants."

**Step 2 — Planning**: 
• What features are needed? (User login, restaurant list, cart, payment, tracking)
• Who will build it? (Frontend dev, backend dev, database admin, designer)
• How long will it take? (Broken into 2-week sprints)
• What tech will be used? (React Native for mobile, Node.js backend, MongoDB database)

**Step 3 — Development**:
• Frontend dev builds the UI screens
• Backend dev builds APIs (the logic that handles orders, users, restaurants)
• Database admin sets up how data is stored

**Step 4 — Testing**:
• QA team tests every feature manually
• Automated tests run to catch regressions
• Performance testing ensures it handles thousands of users

**Step 5 — Deployment**:
• Code is deployed to cloud servers (AWS, Azure)
• App is submitted to the App Store / Play Store

**Step 6 — Maintenance**:
• Bugs reported by users are fixed quickly
• New features (like loyalty points) are added in future sprints`,
      },
      {
        heading: "Role of Developers in Companies",
        body: `In a company, developers don't just write code — they play specific roles:

**Frontend Developer** — Builds what users SEE and INTERACT with (buttons, forms, pages, animations).

**Backend Developer** — Builds the logic BEHIND the scenes (user authentication, data processing, business rules).

**Full-Stack Developer** — Works on BOTH frontend and backend.

**DevOps Engineer** — Ensures code is deployed smoothly and servers run reliably. Manages CI/CD pipelines.

**QA Engineer** — Writes and runs tests to ensure the software works correctly.

**Tech Lead / Senior Developer** — Reviews code written by juniors, makes architectural decisions, mentors the team.

**Product Manager (PM)** — Decides WHAT gets built and WHY. Acts as a bridge between business and tech.

⚠️ **Important**: As a developer, you'll mainly interact with these people daily. Understanding their roles helps you collaborate better.`,
      },
    ],
  },
  {
    id: 3,
    icon: "💻",
    title: "Programming Fundamentals",
    tag: "Core Skills",
    content: [
      {
        heading: "What is a Programming Language?",
        body: `A programming language is a formal set of rules and syntax that lets humans write instructions for computers to execute. Computers only understand binary (0s and 1s), so programming languages act as a translator — you write human-readable code, and the language converts it to something the computer understands.

Think of it like this: You speak Hindi or English, but the computer speaks Binary. A programming language is the interpreter between you and the machine.

**Key Concepts**:
• **Syntax** — The grammar rules of the language
• **Variables** — Named containers that store data
• **Functions** — Reusable blocks of code that perform a task
• **Conditionals** — if/else logic based on conditions
• **Loops** — Repeating code multiple times
• **Data Structures** — Arrays, objects, lists that organize data`,
      },
      {
        heading: "Types of Languages: Low-Level vs High-Level",
        body: `**Low-Level Languages** are close to machine code. They give you maximum control over hardware but are harder to write. Examples: Assembly, C.

**High-Level Languages** are easier to read and write — they look more like English. They handle memory and hardware management automatically. Examples: Python, JavaScript, Java.

Most developers work with high-level languages. Low-level is mainly used in embedded systems, operating systems, game engines, and performance-critical software.`,
      },
      {
        heading: "Popular Languages & Where They're Used",
        body: `**JavaScript** 🟡
• Created for web browsers, now runs everywhere
• Used for: Frontend web development (React, Vue), Backend (Node.js), Mobile apps (React Native)
• Why learn it: It's the ONLY language browsers understand natively. Essential for web dev.

**Python** 🐍
• Simple, readable syntax — great for beginners
• Used for: Data Science, Machine Learning, AI, Automation, Backend (Django, Flask)
• Why learn it: Fastest growing language, huge library ecosystem

**Java** ☕
• Strongly typed, runs on JVM (Java Virtual Machine)
• Used for: Android apps, Enterprise backend systems, large-scale applications
• Why learn it: Widely used in large corporations and banking systems

**C++** ⚙️
• Powerful, fast, close to hardware
• Used for: Game development (Unreal Engine), Operating systems, Compilers, Embedded systems
• Why learn it: Understanding how memory and systems work, game dev

💡 **Advice**: Don't try to learn all languages at once. Pick ONE based on your goal (JavaScript for web, Python for AI/data), master it, then expand.`,
      },
    ],
  },
  {
    id: 4,
    icon: "📱",
    title: "Web vs App Development",
    tag: "Concepts",
    content: [
      {
        heading: "Website vs Web App vs Mobile App",
        body: `**Website** — A collection of static or dynamic pages accessed via a browser. Example: A restaurant's menu page, a news website, a portfolio. Users mostly READ content.

**Web Application (Web App)** — A website with complex interactivity and logic. Example: Gmail, Google Docs, Trello. Users INTERACT heavily — creating, editing, saving data.

**Mobile App** — Software installed on a phone (Android or iOS). Example: Instagram, WhatsApp, Uber. Can access phone hardware (camera, GPS, notifications).

**Key Differences**:

| Feature | Website | Web App | Mobile App |
|---|---|---|---|
| Accessed via | Browser | Browser | App Store / Play Store |
| Interactivity | Low | High | High |
| Offline use | Limited | Limited | Possible |
| Hardware access | No | Limited | Full (camera, GPS) |
| Platform | Any device | Any device | iOS / Android |

**Progressive Web Apps (PWAs)** blur the line — they're web apps that behave like mobile apps (can be installed, work offline, send notifications).`,
      },
    ],
  },
  {
    id: 5,
    icon: "🎨",
    title: "Frontend Development",
    tag: "Must Learn",
    content: [
      {
        heading: "What is Frontend Development?",
        body: `Frontend development is everything the user SEES and TOUCHES in a web application — buttons, forms, layouts, animations, colors, fonts, navigation menus. It's the visual layer of the web.

A frontend developer's job is to translate design mockups into working, interactive web pages using code.

The "client-side" means code that runs in the user's browser (on THEIR computer), not on the server.`,
      },
      {
        heading: "Core Technologies: HTML, CSS, JavaScript",
        body: `**HTML (HyperText Markup Language)** — The skeleton of a webpage.
It defines the structure: headings, paragraphs, buttons, images, links, forms.
Think of HTML as the bones of a human body.

**CSS (Cascading Style Sheets)** — The styling/appearance layer.
It controls colors, fonts, spacing, layout, animations.
Think of CSS as the clothes and makeup.

**JavaScript** — The behavior/logic layer.
It makes pages interactive: clicking a button, submitting a form, fetching data, showing animations.
Think of JavaScript as the muscles and brain.

These three always work together:
• HTML creates a button: <button>Submit</button>
• CSS styles it: blue background, rounded corners, hover effects
• JS adds behavior: when clicked, send form data to the server`,
      },
      {
        heading: "React — The Modern Frontend Framework",
        body: `React is a JavaScript LIBRARY (made by Meta/Facebook) that makes building complex UIs much easier.

**Why React instead of plain JavaScript?**

With plain JS, building a large app becomes messy — you have to manually update the DOM (the webpage structure) every time data changes. React solves this with a **component-based** approach and **virtual DOM**.

**Key React Concepts**:

• **Components** — Reusable pieces of UI. A Button, a Navbar, a Card — each is a component.
• **JSX** — A syntax that lets you write HTML inside JavaScript (React files use .jsx extension)
• **Props** — Data passed from a parent component to a child component
• **State** — Data that lives inside a component. When state changes, React re-renders the component automatically.
• **Hooks** — Functions like useState(), useEffect() that give components special powers
• **Virtual DOM** — React keeps a copy of the UI in memory and only updates the CHANGED parts of the real DOM, making it fast

💡 **Real World**: React is used by Facebook, Instagram, Airbnb, Netflix, and thousands of companies. It's the most in-demand frontend skill in 2024.`,
      },
    ],
  },
  {
    id: 6,
    icon: "⚙️",
    title: "Backend Development",
    tag: "Must Learn",
    content: [
      {
        heading: "What is Backend Development?",
        body: `Backend development is everything that happens BEHIND the scenes — the server-side logic that users never see but always depend on.

When you log into Instagram:
• The frontend shows you the login form
• You type your email and password and click "Login"
• The BACKEND receives your credentials, checks them against the database, verifies your identity, creates a session/token, and sends back a response

Backend handles: Authentication, Business logic, Database operations, API creation, File storage, Sending emails/notifications, Payment processing.`,
      },
      {
        heading: "Node.js & Express",
        body: `**Node.js** — JavaScript runtime that allows you to run JavaScript OUTSIDE the browser (on a server). Before Node.js, JavaScript could only run in browsers. Node.js changed everything.

Why Node.js?
• Same language (JavaScript) for both frontend and backend — one language to learn
• Very fast and non-blocking (handles many requests simultaneously)
• Huge npm ecosystem (thousands of ready-made packages)

**Express.js** — A minimal, fast web framework for Node.js. It simplifies building web servers and APIs.

Example of a simple Express server:
\`\`\`
const express = require('express');
const app = express();

app.get('/users', (req, res) => {
  res.json({ users: ['Alice', 'Bob', 'Charlie'] });
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\`

This creates a server that, when you visit /users, returns a list of users as JSON.`,
      },
      {
        heading: "Server-Side Logic Explained",
        body: `The backend is responsible for:

**Routing** — Deciding what happens when different URLs are accessed (GET /products, POST /orders, DELETE /user/123)

**Middleware** — Functions that run BETWEEN receiving a request and sending a response. Examples: checking if a user is authenticated, logging requests, parsing JSON body.

**Controllers** — Functions that contain the actual business logic for each route.

**Models** — Represent the data structure (e.g., a User model with fields: name, email, password).

**Services** — Reusable logic that can be called from multiple controllers (e.g., sendEmail, processPayment).

⚠️ **Important**: Keep your business logic SEPARATE from your routes. This makes code cleaner, testable, and maintainable.`,
      },
    ],
  },
  {
    id: 7,
    icon: "🗄️",
    title: "Databases",
    tag: "Core Skills",
    content: [
      {
        heading: "What is a Database?",
        body: `A database is an organized system for storing, managing, and retrieving data. Without databases, ALL data would be lost when you close an app or restart a server.

Every app you use stores data somewhere:
• Instagram stores your profile, photos, followers, messages
• Uber stores your trips, location, payment info
• Gmail stores all your emails

A database management system (DBMS) is the software that manages these databases. Your backend code communicates with the DBMS to create, read, update, and delete (CRUD) data.`,
      },
      {
        heading: "SQL vs NoSQL",
        body: `**SQL (Relational Databases)**
• Data is stored in TABLES with rows and columns (like Excel spreadsheets)
• Tables are related to each other using foreign keys
• Uses SQL language to query data: SELECT, INSERT, UPDATE, DELETE
• Examples: MySQL, PostgreSQL, SQLite, Microsoft SQL Server
• Best for: Financial systems, e-commerce, anything with complex relationships

**NoSQL (Non-Relational Databases)**
• Data is stored in flexible formats: documents (JSON), key-value pairs, graphs
• No fixed schema — each record can have different fields
• Examples: MongoDB (document), Redis (key-value), Cassandra (wide-column)
• Best for: Social media, real-time apps, content management, big data

| Feature | SQL | NoSQL |
|---|---|---|
| Structure | Tables/rows | Documents/collections |
| Schema | Fixed | Flexible |
| Scaling | Vertical | Horizontal |
| Relationships | Strong | Limited |
| Speed | Consistent | Often faster for reads |`,
      },
      {
        heading: "MongoDB Basics",
        body: `MongoDB is the most popular NoSQL database and a great starting point.

**Key Concepts**:
• **Database** — Like a container (e.g., "myapp_db")
• **Collection** — Like a table (e.g., "users", "products", "orders")
• **Document** — Like a row, but in JSON format:

\`\`\`json
{
  "_id": "64abc123",
  "name": "Raj Kumar",
  "email": "raj@example.com",
  "age": 25,
  "hobbies": ["coding", "gaming"]
}
\`\`\`

**Basic Operations**:
• **Create**: db.users.insertOne({ name: "Raj", email: "raj@example.com" })
• **Read**: db.users.find({ age: { $gt: 18 } })
• **Update**: db.users.updateOne({ name: "Raj" }, { $set: { age: 26 } })
• **Delete**: db.users.deleteOne({ name: "Raj" })

💡 **With Node.js**: Use Mongoose (an ODM library) to work with MongoDB — it adds schema validation and makes queries cleaner.`,
      },
    ],
  },
  {
    id: 8,
    icon: "🔄",
    title: "How Frontend & Backend Work Together",
    tag: "Architecture",
    content: [
      {
        heading: "The Request-Response Cycle",
        body: `Every interaction between a user and a web app follows the same pattern: REQUEST → RESPONSE.

Here's what happens when you search on Google:

1. You type "best restaurants" and hit Enter
2. Your browser sends an HTTP REQUEST to Google's servers: GET https://google.com/search?q=best+restaurants
3. Google's BACKEND receives the request, processes it (searches through billions of pages)
4. The backend sends back an HTTP RESPONSE containing HTML with the search results
5. Your browser RENDERS the HTML, and you see the results page

This happens in milliseconds. Every page load, every button click that fetches data, every form submission — all of it is request-response.

**HTTP Methods**:
• GET — Fetch/read data
• POST — Create new data
• PUT/PATCH — Update existing data
• DELETE — Remove data`,
      },
      {
        heading: "APIs — Application Programming Interfaces",
        body: `An API is a set of defined rules that allows different software applications to communicate with each other.

Think of it like a restaurant menu:
• The menu lists what you can ORDER (the API endpoints)
• The kitchen prepares it (the backend logic)
• The waiter brings it to you (the response)
• You don't need to know HOW the kitchen works — you just order from the menu

**REST API** is the most common type of API. It uses HTTP methods and returns data in JSON format.

Example: A weather app's API might have:
• GET /weather?city=Mumbai → Returns current weather for Mumbai
• GET /forecast?city=Delhi&days=7 → Returns 7-day forecast

Your frontend app calls this API, gets the JSON data, and displays it to the user.`,
      },
      {
        heading: "Data Flow in a Full-Stack App",
        body: `Let's trace the complete data flow of logging into an app:

**Frontend (React)**:
1. User fills in email + password form
2. User clicks "Login" button
3. React makes a POST request to /api/auth/login with credentials

**Network (HTTP)**:
4. Request travels over the internet to the server

**Backend (Node.js/Express)**:
5. Server receives the request at POST /api/auth/login
6. Middleware parses the JSON body
7. Controller receives email and password
8. Service queries the database for a user with that email

**Database (MongoDB)**:
9. MongoDB finds the user document
10. Backend compares the password hash
11. If valid, creates a JWT token

**Response travels back**:
12. Server sends: { success: true, token: "eyJhbGci..." }

**Frontend again**:
13. React receives the response
14. Stores the token in localStorage
15. Redirects user to dashboard

💡 This full cycle is the backbone of EVERY modern web application.`,
      },
    ],
  },
  {
    id: 9,
    icon: "🌿",
    title: "Git & GitHub",
    tag: "Essential Tool",
    content: [
      {
        heading: "What is Git?",
        body: `Git is a **Version Control System (VCS)** — software that tracks changes to your code over time.

Without Git:
• You'd have folders like "project_v1", "project_v2_final", "project_final_REAL_final" 😅
• If you break something, you can't go back
• Multiple developers can't work on the same code simultaneously

With Git:
• Every change is saved with a message explaining WHAT changed and WHY
• You can go back to ANY previous version instantly
• Multiple developers work on separate "branches" and merge changes safely
• You have a complete history of who changed what and when

Git runs LOCALLY on your computer. It's not dependent on the internet.`,
      },
      {
        heading: "What is GitHub?",
        body: `GitHub is a cloud-based platform for hosting Git repositories. While Git is the tool, GitHub is where you store your code ONLINE.

GitHub provides:
• **Remote backup** — Your code is safe even if your laptop dies
• **Collaboration** — Multiple developers can contribute to the same project
• **Pull Requests (PRs)** — A formal way to review code before merging
• **Issues** — Bug tracking and feature requests
• **Actions** — Automated workflows (CI/CD)
• **Portfolio** — Recruiters look at your GitHub to see your work

Alternatives: GitLab, Bitbucket — but GitHub is the industry standard.`,
      },
      {
        heading: "All Important Git Commands",
        body: `**SETUP & INITIALIZATION**

\`git init\`
Initializes a new Git repository in your current folder. Run this once when starting a new project.

\`git clone <url>\`
Downloads a copy of an existing repository from GitHub to your local machine.
Example: git clone https://github.com/username/project.git

---

**STAGING & COMMITTING**

\`git status\`
Shows which files have been modified, which are staged, and which are untracked.

\`git add <filename>\`
Stages a specific file for the next commit.
Example: git add index.js

\`git add .\`
Stages ALL changed files. The dot (.) means "everything in current directory."

\`git commit -m "message"\`
Creates a snapshot (commit) of all staged changes with a descriptive message.
Example: git commit -m "Add user authentication feature"

💡 Write MEANINGFUL commit messages! "Fixed bug" is bad. "Fix login crash when email has spaces" is good.

---

**PUSHING & PULLING**

\`git push origin main\`
Uploads your local commits to GitHub (or remote). "origin" is the default name for the remote, "main" is the branch name.

\`git pull origin main\`
Downloads and merges the latest changes from GitHub into your local branch. Always run this before starting work!

---

**BRANCHING**

\`git branch\`
Lists all local branches. The current branch has a * next to it.

\`git branch feature/login\`
Creates a new branch called "feature/login". Use descriptive names!

\`git checkout feature/login\`
Switches to the "feature/login" branch.

\`git checkout -b feature/signup\`
Creates AND switches to a new branch in one command.

\`git merge feature/login\`
Merges the "feature/login" branch into your CURRENT branch.

---

**OTHER IMPORTANT COMMANDS**

\`git stash\`
Temporarily saves your uncommitted changes so you can switch branches cleanly. Great when you're in the middle of work and need to switch context.

\`git stash pop\`
Restores your stashed changes.

\`git log\`
Shows the commit history — who committed, when, and the commit message.

\`git log --oneline\`
Shows a compact version of the commit history — one line per commit.

\`git diff\`
Shows exactly what changed (line by line) in modified files.

\`git reset HEAD~1\`
Undoes the last commit but keeps your changes staged.`,
      },
      {
        heading: "Real Team Workflow (Feature Branch Workflow)",
        body: `In real companies, here's how a typical Git workflow looks:

1. **Pull latest main**: git pull origin main
2. **Create a feature branch**: git checkout -b feature/user-profile
3. **Work on your feature**: Write code, test locally
4. **Stage changes**: git add .
5. **Commit**: git commit -m "Add user profile page with avatar upload"
6. **Push branch to GitHub**: git push origin feature/user-profile
7. **Open a Pull Request (PR)**: On GitHub, request to merge your branch into main
8. **Code Review**: A senior dev or teammate reviews your code, leaves comments
9. **Address feedback**: Make changes, commit again to the same branch
10. **Merge**: After approval, the PR is merged into main
11. **Delete feature branch**: Cleanup after merging

⚠️ **Rule**: NEVER push directly to main in a team project. Always use branches + PRs.

💡 **Tip**: Commit frequently with small, logical chunks — not one massive commit at the end.`,
      },
    ],
  },
  {
    id: 10,
    icon: "🖥️",
    title: "VS Code",
    tag: "Productivity",
    content: [
      {
        heading: "What is VS Code & Why Developers Use It",
        body: `Visual Studio Code (VS Code) is a free, open-source code editor made by Microsoft. It's the most popular code editor in the world — used by over 70% of developers.

Why VS Code?
• **Fast and lightweight** — Opens instantly, handles huge codebases
• **IntelliSense** — Smart autocomplete that suggests code as you type
• **Integrated Terminal** — Run Git commands, npm scripts without leaving the editor
• **Extensions marketplace** — Thousands of plugins to add any feature you need
• **Multi-language support** — Works with JS, Python, Java, C++, and hundreds more
• **Git integration built-in** — See changes, stage, commit right from the editor
• **Debugging** — Set breakpoints and step through code visually`,
      },
      {
        heading: "Must-Have Extensions",
        body: `**For JavaScript / React Development**:
• **ES7+ React/Redux/React-Native snippets** — Type "rafce" and get a full React component template instantly
• **Prettier** — Formats your code automatically on save (consistent style)
• **ESLint** — Highlights code quality issues and potential bugs as you type

**For General Productivity**:
• **GitLens** — Supercharges Git integration — see who wrote each line, when, and why
• **Auto Rename Tag** — When you rename an HTML opening tag, it auto-renames the closing tag
• **Path Intellisense** — Autocompletes file paths when you import modules
• **Thunder Client** — Test APIs directly inside VS Code (like Postman but lighter)
• **Better Comments** — Colorizes different types of comments (TODO, WARNING, NOTE)

**For Appearance**:
• **One Dark Pro** or **Dracula Official** — Popular dark themes that are easy on the eyes
• **Material Icon Theme** — Beautiful file icons that make your project structure clearer`,
      },
      {
        heading: "Essential Keyboard Shortcuts",
        body: `Master these shortcuts to code 3x faster:

**Navigation**:
• Ctrl+P — Quick file search and open
• Ctrl+Shift+P — Command palette (access any VS Code action)
• Ctrl+ — Toggle integrated terminal
• Ctrl+B — Toggle sidebar
• Alt+Click — Multi-cursor editing (edit multiple places at once!)

**Editing**:
• Ctrl+D — Select the next occurrence of the selected word
• Alt+↑/↓ — Move a line up or down
• Ctrl+/ — Toggle line comment
• Shift+Alt+↓ — Duplicate the current line below
• Ctrl+Shift+K — Delete the current line
• Ctrl+Z — Undo | Ctrl+Shift+Z — Redo

**Code Intelligence**:
• F12 — Go to definition (jump to where a function/variable is defined)
• Alt+F12 — Peek definition (see definition in a popup without leaving current file)
• Shift+F12 — Find all references
• F2 — Rename symbol everywhere

💡 **Pro Tip**: Configure "Format On Save" in settings so Prettier runs every time you save a file.`,
      },
    ],
  },
  {
    id: 11,
    icon: "🚀",
    title: "Deployment & Hosting",
    tag: "DevOps",
    content: [
      {
        heading: "What is Deployment & Why It's Needed",
        body: `Deployment is the process of making your application available for REAL USERS to access on the internet. While you build on your local machine (localhost:3000), deployment puts it on a server that's accessible 24/7 from anywhere in the world.

Without deployment, only YOU can see your app. With deployment, your users, clients, and team can access it at a real URL like https://myapp.com.

**Hosting vs Server**:
• **Server** — A physical or virtual computer that runs your application
• **Hosting** — A service that provides and manages servers for you

You don't buy physical servers anymore (for most cases). Companies like AWS, Vercel, and Netlify manage the hardware — you just upload your code and they handle the rest.`,
      },
      {
        heading: "Popular Deployment Platforms",
        body: `**For Frontend Apps (React, HTML/CSS)**:
• **Vercel** — Best for React/Next.js apps. Connect your GitHub repo and it auto-deploys on every push. Free tier is generous.
• **Netlify** — Similar to Vercel, great for static sites and SPAs
• **GitHub Pages** — Free hosting for simple static sites directly from your GitHub repo

**For Backend / Full-Stack Apps**:
• **Railway** — Deploy Node.js, Python backends with databases. Very developer-friendly.
• **Render** — Free tier available for backend services, very easy to use
• **Heroku** — One of the original PaaS platforms (now paid)

**For Enterprise / Production**:
• **AWS (Amazon Web Services)** — EC2 for servers, S3 for file storage, RDS for databases
• **Google Cloud Platform** — Similar to AWS, great for apps that use Firebase
• **Microsoft Azure** — Preferred by enterprise companies

💡 **Start Here**: Use Vercel for frontend and Railway or Render for backend. Once you understand the basics, move to AWS.`,
      },
    ],
  },
  {
    id: 12,
    icon: "🔧",
    title: "DevOps Basics",
    tag: "Advanced",
    content: [
      {
        heading: "What is DevOps?",
        body: `DevOps is a combination of "Development" (Dev) and "Operations" (Ops). It's a culture and set of practices that brings development teams and IT operations teams together to deliver software FASTER and MORE RELIABLY.

Traditionally:
• Dev team writes code → throws it "over the wall" to Ops team
• Ops team deploys it → "It worked on dev! Why is it broken in prod?"
• Blame, delays, frustration

With DevOps:
• Developers and operations work TOGETHER from day one
• Automation handles repetitive tasks (building, testing, deploying)
• Monitoring and feedback loops improve the product continuously

A DevOps engineer's job is to build the PIPELINES and INFRASTRUCTURE that let developers deploy code confidently and frequently.`,
      },
      {
        heading: "CI/CD — Continuous Integration & Continuous Delivery",
        body: `CI/CD is the heart of modern DevOps.

**Continuous Integration (CI)**:
Every time a developer pushes code to GitHub, an automated process:
1. Downloads the latest code
2. Installs dependencies (npm install)
3. Runs all tests (npm test)
4. If any test fails, the developer is notified immediately
5. No broken code can be merged into main

**Continuous Delivery/Deployment (CD)**:
After CI passes:
1. The app is automatically BUILT (npm run build)
2. It's deployed to staging environment for final checks
3. If everything passes, it's deployed to production automatically

**Why CI/CD matters**:
• Catches bugs EARLY (before they reach users)
• Developers can deploy multiple times per day confidently
• No more "deployment day" anxiety — it's all automated
• Every deployment is identical and documented`,
      },
      {
        heading: "Jenkins Basics",
        body: `Jenkins is an open-source automation server used to build CI/CD pipelines. It's one of the oldest and most widely used tools in DevOps.

**Key Concepts**:
• **Pipeline** — A series of steps (build → test → deploy) defined as code
• **Job** — A single task in Jenkins (e.g., "run tests")
• **Node/Agent** — The machine that actually runs the jobs
• **Jenkinsfile** — A text file that defines your pipeline in code (lives in your repo)

Simple Jenkinsfile example:
\`\`\`
pipeline {
  agent any
  stages {
    stage('Install') {
      steps { sh 'npm install' }
    }
    stage('Test') {
      steps { sh 'npm test' }
    }
    stage('Build') {
      steps { sh 'npm run build' }
    }
  }
}
\`\`\`

💡 **Modern Alternative**: GitHub Actions — CI/CD built directly into GitHub. Much easier to set up for most projects, especially open-source ones.`,
      },
    ],
  },
  {
    id: 13,
    icon: "☁️",
    title: "Cloud Platforms",
    tag: "Advanced",
    content: [
      {
        heading: "Why Cloud?",
        body: `Before cloud computing, companies had to:
• Buy physical servers
• Set up data centers with cooling, power, security
• Pay for maximum capacity even when not using it
• Take weeks to provision new servers

With cloud:
• **Rent** computing resources by the hour (pay for what you use)
• **Scale** up or down instantly based on demand
• **No hardware management** — the cloud provider handles it
• **Global reach** — deploy in data centers across the world
• **Reliability** — built-in redundancy, backups, disaster recovery`,
      },
      {
        heading: "AWS — Amazon Web Services",
        body: `AWS is the world's largest cloud platform with over 200 services. Market leader with 32% market share.

**Core services every developer should know**:

• **EC2 (Elastic Compute Cloud)** — Virtual servers you can configure and run any application on. You choose CPU, RAM, storage, and operating system.

• **S3 (Simple Storage Service)** — Object storage for any type of file: images, videos, backups, code. Scales to petabytes. Very cheap.

• **RDS (Relational Database Service)** — Managed SQL databases (PostgreSQL, MySQL). AWS handles backups, updates, and failover.

• **Lambda** — Serverless functions. Run code WITHOUT managing servers. You're charged only when the code runs. Great for event-driven tasks.

• **CloudFront** — CDN (Content Delivery Network) that serves your static files (images, CSS, JS) from servers closest to the user worldwide.

• **IAM (Identity and Access Management)** — Controls WHO has access to WHAT in your AWS account. Critical for security.

• **Route 53** — Domain name management and DNS service.

💡 **Start with**: EC2, S3, and IAM. These are the foundation for everything else.`,
      },
      {
        heading: "Azure — Microsoft Cloud",
        body: `Microsoft Azure is the second-largest cloud provider (22% market share). It's especially popular in enterprise environments.

**Why companies choose Azure**:
• Deep integration with Microsoft products (Office 365, Active Directory, Windows Server)
• Strong in enterprise and government sectors
• Excellent hybrid cloud (mixing on-premise servers with cloud)

**Key Azure Services**:
• **Azure Virtual Machines** — Equivalent to AWS EC2
• **Azure Blob Storage** — Equivalent to AWS S3
• **Azure SQL Database** — Managed SQL databases
• **Azure DevOps** — Complete CI/CD platform integrated with Azure
• **Azure Active Directory (AAD)** — Identity management used by thousands of enterprises
• **Azure Functions** — Serverless computing (like AWS Lambda)

💡 **Which to learn?**: AWS has the most jobs and is most versatile. Azure is important for enterprise/corporate roles. Google Cloud is dominant in ML/AI work.`,
      },
    ],
  },
  {
    id: 14,
    icon: "⚡",
    title: "Scaling & Performance",
    tag: "Architecture",
    content: [
      {
        heading: "What is Scaling?",
        body: `Scaling means handling MORE users, MORE data, and MORE traffic without the application becoming slow or crashing.

A simple app serving 100 users daily is very different from an app serving 10 million users. As traffic grows, your servers can get overwhelmed.

Imagine a restaurant: when it's full, do you make the kitchen bigger (vertical scaling) or open another branch (horizontal scaling)?`,
      },
      {
        heading: "Vertical vs Horizontal Scaling",
        body: `**Vertical Scaling (Scale Up)**:
• Add MORE resources to the SAME server (more CPU, more RAM, faster disk)
• Example: Upgrade from 4 GB RAM to 64 GB RAM
• Pros: Simple, no code changes needed
• Cons: Has limits (you can't add infinite RAM), single point of failure, expensive beyond a point

**Horizontal Scaling (Scale Out)**:
• Add MORE servers and distribute the load across them
• Example: Run 10 identical server instances instead of 1 powerful one
• Pros: Virtually unlimited scaling, better fault tolerance
• Cons: More complex (need load balancer, shared session/state management)

Modern cloud applications are built for horizontal scaling. This is why microservices, containers (Docker), and Kubernetes exist.`,
      },
      {
        heading: "Load Balancing",
        body: `A Load Balancer sits in front of your servers and distributes incoming requests evenly across them so no single server gets overwhelmed.

User → Load Balancer → Server 1
                    → Server 2  
                    → Server 3

**Common Algorithms**:
• **Round Robin** — Each server gets a request in turn (1→2→3→1→2→3...)
• **Least Connections** — Sends to the server with the fewest active connections
• **IP Hash** — Same user always goes to the same server (useful for session-based apps)

**Other performance techniques**:
• **Caching** — Store frequently accessed data in memory (Redis) instead of querying the database every time. Can reduce database load by 90%.
• **CDN** — Serve static assets (images, CSS, JS) from servers closest to the user
• **Database Indexing** — Add indexes to frequently queried fields to speed up lookups
• **Pagination** — Don't return all 1 million records at once; return 20 per page`,
      },
    ],
  },
  {
    id: 15,
    icon: "🔒",
    title: "Security Basics",
    tag: "Critical",
    content: [
      {
        heading: "Authentication vs Authorization",
        body: `These two concepts are often confused but they're very different:

**Authentication** — Verifying WHO you are.
"Are you really Raj? Prove it with your email and password."
Examples: Login form, Google OAuth, fingerprint login

**Authorization** — Verifying WHAT you're allowed to do.
"Okay Raj, you're authenticated. But can you access the admin panel? No — you don't have admin role."
Examples: Role-based access (user vs admin), resource ownership checks

Think of it this way:
• Authentication = Security badge at the door ("You are who you say you are")
• Authorization = Access levels inside the building ("You can enter floors 1-3 but not floor 4")

Both are REQUIRED for secure applications. Never confuse them.`,
      },
      {
        heading: "JWT — JSON Web Tokens",
        body: `JWT is the most common way to handle authentication in modern web apps.

**How it works**:
1. User logs in with email + password
2. Server verifies credentials
3. Server creates a JWT token signed with a SECRET KEY
4. Token is sent to the client
5. Client stores it (localStorage or cookie)
6. On every subsequent request, client sends the token in the Authorization header
7. Server verifies the token signature — if valid, processes the request

**JWT Structure** — Three parts separated by dots:
Header.Payload.Signature
eyJhbGciOiJIUzI1NiJ9.eyJ1c2VySWQiOiIxMjMifQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c

• **Header** — Algorithm used (e.g., HS256)
• **Payload** — The data (userId, role, expiry) — NOT secret!
• **Signature** — Cryptographic proof the token hasn't been tampered with

⚠️ **Security Note**: Never store sensitive data in JWT payload — it's base64 encoded, not encrypted. Anyone can decode it. The signature only proves it wasn't MODIFIED, not that it's secret.`,
      },
      {
        heading: "HTTPS & Other Security Essentials",
        body: `**HTTPS (HTTP Secure)**:
Regular HTTP sends data as plain text — anyone intercepting the network traffic can read it. HTTPS encrypts all communication using TLS/SSL.

Always use HTTPS for anything involving user data, passwords, or payments. Browsers warn users about non-HTTPS sites. Free certificates available via Let's Encrypt.

**Other Must-Know Security Practices**:

• **Never store plain text passwords** — Always hash them using bcrypt (a one-way hashing algorithm)
• **Input validation** — Validate and sanitize ALL user input to prevent SQL injection and XSS attacks
• **CORS (Cross-Origin Resource Sharing)** — Configure which domains are allowed to access your API
• **Rate limiting** — Limit how many requests an IP can make per minute to prevent brute-force attacks
• **Environment variables** — NEVER hardcode API keys, database passwords, or secrets in your code. Use .env files.
• **Dependency updates** — Keep libraries updated; old versions have known vulnerabilities

💡 **OWASP Top 10** — The most critical web security risks. Google it and understand each one. It's what security interviews are based on.`,
      },
    ],
  },
  {
    id: 16,
    icon: "🖱️",
    title: "Computer Basics",
    tag: "Fundamentals",
    content: [
      {
        heading: "CPU, RAM, Storage — Understanding Your Machine",
        body: `**CPU (Central Processing Unit)** — The brain of the computer. Executes instructions from programs. Speed measured in GHz. More cores = better multitasking. Modern CPUs have 8-16 cores.

**RAM (Random Access Memory)** — Temporary, fast memory used while programs are RUNNING. When you open Chrome with 20 tabs, all that data lives in RAM. More RAM = more programs can run simultaneously without slowdown. RAM is CLEARED when you restart.

**Storage (HDD/SSD)** — Permanent memory where files, programs, and the OS are saved. Survives restarts.
• HDD (Hard Disk Drive) — Cheaper, larger capacity, slower (mechanical)
• SSD (Solid State Drive) — Faster, more expensive, no moving parts

**How they work together**:
CPU is the chef. RAM is the countertop (working space). Storage is the refrigerator (where ingredients are stored). The CPU grabs data from storage → loads it into RAM → works with it quickly.`,
      },
      {
        heading: "Operating System Basics",
        body: `The OS (Operating System) is the fundamental software that manages hardware and provides services for application software.

**Key OS Functions**:
• Process management — Runs multiple programs simultaneously (multitasking)
• Memory management — Allocates RAM to programs
• File system — Organizes files in directories (folders)
• Device drivers — Communicates with hardware (keyboard, mouse, monitor)
• Security — User accounts, permissions, firewalls

**Developer-relevant OS Concepts**:
• **File System** — Understanding paths (/home/user/projects vs C:\\Users\\user\\projects)
• **Processes & Threads** — Your Node.js server is a process; it can spawn multiple threads
• **Environment Variables** — Key-value pairs the OS provides to running programs (PATH, PORT, DATABASE_URL)
• **Permissions** — Read/write/execute permissions on files and directories (critical in Linux servers)

💡 **Important**: Most servers run Linux (usually Ubuntu or CentOS). Learn basic Linux commands — ls, cd, mkdir, mv, cp, rm, cat, grep, chmod. They're essential for working with servers.`,
      },
    ],
  },
  {
    id: 17,
    icon: "✨",
    title: "Development Best Practices",
    tag: "Professional",
    content: [
      {
        heading: "Clean Code Principles",
        body: `Clean code is code that any developer (including future you) can read, understand, and modify easily.

**Key Principles**:

**1. Meaningful Names**
Bad: const x = 24; const fn = (a, b) => a + b;
Good: const hoursInDay = 24; const addNumbers = (num1, num2) => num1 + num2;

**2. Single Responsibility**
Each function should do ONE thing. If you're naming a function "fetchDataAndSaveAndSendEmail", it's doing too much. Split it.

**3. DRY — Don't Repeat Yourself**
If you write the same code more than twice, it should be a function. Repetition creates bugs — when you fix one copy, you forget to fix the others.

**4. Small Functions**
Functions should be short (ideally under 20 lines). If a function is 100 lines, it's doing too much.

**5. Comments** — Explain WHY, not WHAT
Bad comment: // Add 1 to count  (the code itself says that)
Good comment: // Adding 1 because the API uses 1-based indexing  

**6. Error Handling**
Always handle errors. Wrap async calls in try/catch. Never swallow errors silently.`,
      },
      {
        heading: "Folder Structure & Naming Conventions",
        body: `**Common React Project Structure**:
\`\`\`
src/
├── components/       # Reusable UI components
│   ├── Button/
│   │   ├── Button.jsx
│   │   └── Button.css
│   └── Navbar/
│       └── Navbar.jsx
├── pages/            # Full page components
│   ├── Home.jsx
│   └── Dashboard.jsx
├── hooks/            # Custom React hooks
│   └── useAuth.js
├── services/         # API call functions
│   └── api.js
├── utils/            # Helper/utility functions
│   └── formatDate.js
├── context/          # React context providers
│   └── AuthContext.js
└── App.jsx
\`\`\`

**Naming Conventions**:
• React Components: PascalCase (UserProfile, NavBar, ProductCard)
• Functions & Variables: camelCase (getUserData, isLoggedIn, productList)
• Constants: UPPER_SNAKE_CASE (MAX_RETRIES, API_BASE_URL)
• CSS Classes: kebab-case (user-profile, nav-bar)
• Files: Match the component name (UserProfile.jsx for UserProfile component)`,
      },
    ],
  },
  {
    id: 18,
    icon: "⚡",
    title: "Developer Productivity Tips",
    tag: "Skills",
    content: [
      {
        heading: "Debugging Like a Pro",
        body: `Debugging is the process of finding and fixing errors in your code. It's a skill that improves massively with practice.

**Browser DevTools (F12)**:
• **Console** — See console.log output, errors, and warnings
• **Network tab** — See all HTTP requests your app makes, response data, and timing
• **Elements tab** — Inspect and edit HTML/CSS in real time
• **Sources tab** — Set breakpoints and step through JavaScript code line by line

**Debugging Strategy**:
1. READ the error message carefully — it usually tells you the file, line number, and what went wrong
2. console.log() the data at each step to see where it goes wrong
3. Use the debugger keyword or set breakpoints in DevTools
4. Check the Network tab if an API request is failing
5. Rubber duck debugging — explain your code out loud; you'll often find the bug yourself

**Common Mistakes**:
• Forgetting to return a value from a function
• Async/await without try/catch
• Comparing with == instead of === in JavaScript
• Typos in variable names (JavaScript is case-sensitive!)`,
      },
      {
        heading: "Code Optimization & Smart Shortcuts",
        body: `**General Optimization Tips**:

• **Profile before optimizing** — Use browser DevTools Performance tab or Node.js profiler to find ACTUAL bottlenecks, not guessed ones
• **Memoization** — Cache expensive function results. React's useMemo() and useCallback() hooks help with this
• **Lazy loading** — Don't load components/images until they're needed
• **Pagination** — Never fetch thousands of records at once
• **Debouncing** — For search inputs, don't fire an API call on every keystroke — wait 300ms after the user stops typing

**Developer Workflow Tips**:
• Use snippets — Create custom code snippets in VS Code for boilerplate you write often
• Learn regular expressions (regex) — Incredibly powerful for finding and transforming text
• Master your terminal — Being fast in the terminal saves hours every week
• Use package.json scripts — Define shortcuts for common tasks: "dev", "test", "build", "deploy"
• Automate repetitive tasks — If you do something more than 3 times, write a script

**The 10x Developer Secret**: It's not about typing faster. It's about spending less time on repetitive tasks, finding bugs faster, and knowing WHEN to use which tool.`,
      },
    ],
  },
  {
    id: 19,
    icon: "🏃",
    title: "Real Industry Workflow",
    tag: "Professional",
    content: [
      {
        heading: "Agile Development Methodology",
        body: `Agile is a project management approach where work is broken into SHORT cycles called SPRINTS (usually 2 weeks) instead of one long project timeline.

**Why Agile?**
Traditional "Waterfall" development planned EVERYTHING upfront, then built for months. By the time the product launched, requirements had changed. Agile embraces CHANGE and delivers working software continuously.

**Agile Principles**:
• Deliver working software frequently (every 2 weeks)
• Welcome changing requirements, even late in development
• Business and developers work TOGETHER daily
• Simple solutions over complex ones
• Regular reflection on how to improve (retrospectives)`,
      },
      {
        heading: "Sprint, Standup & Jira Workflow",
        body: `**Sprint**:
A Sprint is a 2-week work cycle. At the start, the team selects tasks from the backlog and commits to completing them by the end of the sprint.

Sprint Flow:
Sprint Planning → Daily Standups → Sprint Review → Retrospective → Next Sprint

**Daily Standup (15 min meeting)**:
Every morning, each team member answers:
1. What did I do yesterday?
2. What will I do today?
3. Do I have any blockers?

This keeps everyone aligned and surfaces problems early.

**Jira Workflow**:
Jira is the most popular project management tool in the industry. Every task is a "ticket" (also called a story or issue).

Ticket Status Flow:
To Do → In Progress → In Review → Testing → Done

**As a developer**:
1. Pick a ticket from "To Do" and move it to "In Progress"
2. Create a Git branch for it (feature/PROJECT-123-add-login)
3. Build the feature, commit regularly
4. Open a Pull Request, link it to the Jira ticket
5. After code review approval, merge and move ticket to "Done"

💡 **Tip**: Always write the ticket ID in your git commit messages and branch names. It creates traceability between code and requirements.`,
      },
    ],
  },
  {
    id: 20,
    icon: "🔗",
    title: "Extra Important Knowledge",
    tag: "Essential",
    content: [
      {
        heading: "REST APIs Deep Dive",
        body: `REST (Representational State Transfer) is an architectural style for building APIs that is simple, scalable, and universally understood.

**6 REST Principles**:
1. **Client-Server** — Clear separation between UI (client) and data/logic (server)
2. **Stateless** — Each request contains ALL the information needed. Server doesn't remember previous requests.
3. **Cacheable** — Responses can be cached to improve performance
4. **Uniform Interface** — Consistent URL structure and HTTP methods
5. **Layered System** — Client doesn't know if it's talking to the server directly or through a load balancer
6. **Code on Demand** (optional) — Server can send executable code to client

**RESTful URL Design**:
• GET /products → Get all products
• GET /products/123 → Get product with ID 123
• POST /products → Create a new product
• PUT /products/123 → Update product 123 completely
• PATCH /products/123 → Update specific fields of product 123
• DELETE /products/123 → Delete product 123

**HTTP Status Codes**:
• 200 OK — Request succeeded
• 201 Created — Resource created successfully
• 400 Bad Request — Invalid input from client
• 401 Unauthorized — Not authenticated
• 403 Forbidden — Authenticated but not authorized
• 404 Not Found — Resource doesn't exist
• 500 Internal Server Error — Something broke on the server`,
      },
      {
        heading: "JSON — JavaScript Object Notation",
        body: `JSON is the standard data format for APIs. It's how frontend and backend exchange information.

JSON looks like a JavaScript object but follows stricter rules:
• All keys must be in double quotes
• No trailing commas
• No functions, only data types: string, number, boolean, null, array, object

**Example JSON**:
\`\`\`json
{
  "user": {
    "id": 42,
    "name": "Priya Sharma",
    "email": "priya@example.com",
    "isActive": true,
    "roles": ["editor", "viewer"],
    "address": {
      "city": "Mumbai",
      "state": "Maharashtra"
    }
  }
}
\`\`\`

**Working with JSON in JavaScript**:
• JSON.parse("stringData") → Converts JSON string to JavaScript object
• JSON.stringify(object) → Converts JavaScript object to JSON string

When you fetch data from an API, it arrives as a string. You parse it to use it. When you send data to an API, you stringify it.`,
      },
      {
        heading: "Environment Variables",
        body: `Environment variables are key-value pairs that store CONFIGURATION and SECRETS outside of your code.

**Why they're critical**:
• Never hardcode API keys, database passwords, or secret keys in code
• Different values for different environments (development, staging, production)
• Prevents exposing secrets if code is open-source or accidentally shared

**In Node.js — using .env file**:
\`\`\`
DATABASE_URL=mongodb://localhost:27017/myapp
JWT_SECRET=mySuperSecretKey123
PORT=3000
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
\`\`\`

**Accessing in code** (using dotenv package):
\`\`\`javascript
require('dotenv').config();
const dbUrl = process.env.DATABASE_URL;
const port = process.env.PORT || 3000;
\`\`\`

**Rules**:
• Add .env to your .gitignore — NEVER commit it to GitHub
• Create a .env.example file (with fake values) to show teammates what variables are needed
• On production servers, set environment variables through the hosting platform's dashboard
• Never log environment variables — they might appear in server logs

⚠️ **Warning**: Leaking API keys or database passwords in public GitHub repos is one of the most common security mistakes developers make. Always double-check your .gitignore.`,
      },
    ],
  },
];

const CodeBlock = ({ children }) => (
  <pre className="bg-gray-950 border border-gray-700 rounded-lg p-4 my-3 overflow-x-auto text-sm font-mono text-emerald-300 leading-relaxed whitespace-pre-wrap">
    <code>{children}</code>
  </pre>
);

const Tip = ({ children }) => (
  <div className="flex gap-3 bg-amber-950/40 border border-amber-600/30 rounded-lg p-4 my-3">
    <span className="text-amber-400 text-lg flex-shrink-0">💡</span>
    <p className="text-amber-100 text-sm leading-relaxed">{children}</p>
  </div>
);

const Warning = ({ children }) => (
  <div className="flex gap-3 bg-red-950/40 border border-red-600/30 rounded-lg p-4 my-3">
    <span className="text-red-400 text-lg flex-shrink-0">⚠️</span>
    <p className="text-red-100 text-sm leading-relaxed">{children}</p>
  </div>
);

const renderBody = (text) => {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("```")) return null;
    if (!line.trim()) return <br key={i} />;

    // Detect inline code blocks
    const codeBlockStart = text.indexOf("```");
    if (codeBlockStart !== -1 && lines[i - 1]?.startsWith("```")) return null;

    // Check for code block sections
    if (line.trim().startsWith("---") && line.trim().length < 6) {
      return <hr key={i} className="border-gray-700 my-4" />;
    }

    // Process bold (**text**)
    const processInline = (str) => {
      const parts = str.split(/(\*\*[^*]+\*\*)/g);
      return parts.map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={j} className="text-white font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        // inline code backtick
        const codeParts = part.split(/(`[^`]+`)/g);
        return codeParts.map((cp, k) => {
          if (cp.startsWith("`") && cp.endsWith("`")) {
            return (
              <code
                key={k}
                className="bg-gray-800 text-emerald-300 px-1.5 py-0.5 rounded text-sm font-mono"
              >
                {cp.slice(1, -1)}
              </code>
            );
          }
          return cp;
        });
      });
    };

    if (line.startsWith("• ") || line.startsWith("- ")) {
      return (
        <li
          key={i}
          className="ml-4 text-gray-300 text-sm leading-relaxed list-none flex gap-2"
        >
          <span className="text-sky-400 mt-1">▸</span>
          <span>{processInline(line.slice(2))}</span>
        </li>
      );
    }

    if (/^\d+\. /.test(line)) {
      const match = line.match(/^(\d+)\. (.+)/);
      if (match) {
        return (
          <li
            key={i}
            className="ml-4 text-gray-300 text-sm leading-relaxed list-none flex gap-2 my-0.5"
          >
            <span className="text-sky-400 font-bold min-w-[20px]">
              {match[1]}.
            </span>
            <span>{processInline(match[2])}</span>
          </li>
        );
      }
    }

    if (line.startsWith("|")) {
      return (
        <div
          key={i}
          className="overflow-x-auto text-sm text-gray-300 font-mono border-b border-gray-700"
        >
          <span>{line}</span>
        </div>
      );
    }

    return (
      <p key={i} className="text-gray-300 text-sm leading-relaxed my-1">
        {processInline(line)}
      </p>
    );
  });
};

const renderContent = (text) => {
  const blocks = [];
  const lines = text.split("\n");
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim().startsWith("```")) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push(<CodeBlock key={i}>{codeLines.join("\n")}</CodeBlock>);
      i++;
      continue;
    }

    if (line.includes("💡")) {
      blocks.push(
        <Tip key={i}>
          {line
            .replace("💡 **Advice**:", "")
            .replace("💡 **Key Insight**:", "")
            .replace("💡 **Real World**:", "")
            .replace("💡 **With Node.js**:", "")
            .replace("💡 **Start Here**:", "")
            .replace("💡 **Start with**:", "")
            .replace("💡 **Important**:", "")
            .replace("💡 **Pro Tip**:", "")
            .replace("💡 **Tip**:", "")
            .replace("💡 **Which to learn?**:", "")
            .replace("💡 **The 10x Developer Secret**:", "")
            .replace("💡 **OWASP Top 10**", "OWASP Top 10")
            .replace("💡", "")
            .trim()}
        </Tip>,
      );
      i++;
      continue;
    }

    if (line.includes("⚠️")) {
      blocks.push(
        <Warning key={i}>
          {line
            .replace("⚠️ **Important**:", "")
            .replace("⚠️ **Rule**:", "")
            .replace("⚠️ **Security Note**:", "")
            .replace("⚠️ **Warning**:", "")
            .replace("⚠️", "")
            .trim()}
        </Warning>,
      );
      i++;
      continue;
    }

    blocks.push(<div key={i}>{renderBody(line)}</div>);
    i++;
  }

  return blocks;
};

const tagColors = {
  Fundamentals: "bg-sky-900/60 text-sky-300 border-sky-700",
  Process: "bg-purple-900/60 text-purple-300 border-purple-700",
  "Core Skills": "bg-emerald-900/60 text-emerald-300 border-emerald-700",
  Concepts: "bg-orange-900/60 text-orange-300 border-orange-700",
  "Must Learn": "bg-rose-900/60 text-rose-300 border-rose-700",
  Architecture: "bg-indigo-900/60 text-indigo-300 border-indigo-700",
  "Essential Tool": "bg-yellow-900/60 text-yellow-300 border-yellow-700",
  Productivity: "bg-teal-900/60 text-teal-300 border-teal-700",
  DevOps: "bg-cyan-900/60 text-cyan-300 border-cyan-700",
  Advanced: "bg-violet-900/60 text-violet-300 border-violet-700",
  Critical: "bg-red-900/60 text-red-300 border-red-700",
  Professional: "bg-lime-900/60 text-lime-300 border-lime-700",
  Skills: "bg-fuchsia-900/60 text-fuchsia-300 border-fuchsia-700",
  Essential: "bg-amber-900/60 text-amber-300 border-amber-700",
};

export default function ItGuide() {
  const [openSections, setOpenSections] = useState({ 1: true });
  const [activeSection, setActiveSection] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const sectionRefs = useRef({});

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
    setActiveSection(id);
  };

  const scrollToSection = (id) => {
    sectionRefs.current[id]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setOpenSections((prev) => ({ ...prev, [id]: true }));
    setActiveSection(id);
    setSidebarOpen(false);
  };

  const filtered = sections.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.tag.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = parseInt(entry.target.dataset.sectionId);
            setActiveSection(id);
          }
        });
      },
      { threshold: 0.2 },
    );
    Object.values(sectionRefs.current).forEach(
      (el) => el && observer.observe(el),
    );
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="min-h-screen bg-gray-950 text-gray-100"
      style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
    >
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <div>
              <h1
                className="text-lg font-bold text-white tracking-tight"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                <span className="text-sky-400">IT</span> Industry Master Guide
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                Developer Handbook — 20 Topics
              </p>
            </div>
          </div>
          <div className="relative flex-1 max-w-xs hidden sm:block">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search topics..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-gray-300 placeholder-gray-500 focus:outline-none focus:border-sky-500 transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-300"
              >
                ✕
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded-full">
              {sections.length} topics
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar */}
        <aside
          className={`
          fixed lg:sticky top-[57px] left-0 h-[calc(100vh-57px)] w-72 bg-gray-900/95 border-r border-gray-800 
          overflow-y-auto z-40 transition-transform duration-300 lg:translate-x-0 flex-shrink-0
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        >
          <div className="p-4">
            <div className="mb-4">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search topics..."
                className="w-full sm:hidden bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-300 placeholder-gray-500 focus:outline-none focus:border-sky-500"
              />
            </div>
            <p className="text-xs text-gray-500 uppercase tracking-widest mb-3 px-1">
              Table of Contents
            </p>
            <nav className="space-y-0.5">
              {sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => scrollToSection(s.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center gap-3 transition-all text-sm group
                    ${
                      activeSection === s.id
                        ? "bg-sky-900/40 text-sky-300 border border-sky-700/50"
                        : "text-gray-400 hover:text-gray-200 hover:bg-gray-800"
                    }`}
                >
                  <span className="text-base flex-shrink-0">{s.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="truncate font-medium text-xs">{s.title}</p>
                    <p className="text-xs opacity-60">{s.tag}</p>
                  </div>
                  {activeSection === s.id && (
                    <span className="w-1.5 h-1.5 bg-sky-400 rounded-full flex-shrink-0" />
                  )}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 min-w-0 p-4 lg:p-8 space-y-4">
          {/* Hero Banner */}
          <div className="rounded-2xl bg-gradient-to-br from-sky-900/40 via-gray-900 to-indigo-900/40 border border-sky-800/30 p-6 lg:p-10 mb-8">
            <div className="flex items-start gap-4">
              <div className="text-5xl">📘</div>
              <div>
                <h2
                  className="text-2xl lg:text-4xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  The Complete IT Industry
                  <br />
                  <span className="text-sky-400">Developer Handbook</span>
                </h2>
                <p className="text-gray-400 text-sm lg:text-base max-w-2xl leading-relaxed">
                  Everything you need to know to enter, understand, and thrive
                  in the IT industry. From programming basics to cloud
                  infrastructure — explained simply, deeply, and practically.
                </p>
                <div className="flex flex-wrap gap-3 mt-4">
                  {[
                    "20 Core Topics",
                    "Beginner to Pro",
                    "Industry-Level",
                    "Practical Examples",
                  ].map((badge) => (
                    <span
                      key={badge}
                      className="text-xs bg-sky-900/50 text-sky-300 border border-sky-700/50 px-3 py-1 rounded-full"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sections */}
          {(search ? filtered : sections).map((section) => (
            <div
              key={section.id}
              ref={(el) => (sectionRefs.current[section.id] = el)}
              data-section-id={section.id}
              className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden transition-all"
            >
              {/* Section Header */}
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full px-5 py-4 flex items-center gap-4 hover:bg-gray-800/50 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center text-xl flex-shrink-0">
                  {section.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-white font-semibold text-sm lg:text-base">
                      <span className="text-gray-500 text-xs mr-2">
                        #{section.id.toString().padStart(2, "0")}
                      </span>
                      {section.title}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border ${tagColors[section.tag] || "bg-gray-800 text-gray-400 border-gray-700"}`}
                    >
                      {section.tag}
                    </span>
                  </div>
                </div>
                <div
                  className={`flex-shrink-0 w-6 h-6 rounded-full bg-gray-700 flex items-center justify-center transition-transform duration-300 ${openSections[section.id] ? "rotate-180" : ""}`}
                >
                  <svg
                    className="w-3 h-3 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              {/* Section Content */}
              {openSections[section.id] && (
                <div className="px-5 pb-6 border-t border-gray-800">
                  {section.content.map((block, bi) => (
                    <div key={bi} className="mt-6">
                      <h3 className="text-white font-bold text-base mb-3 flex items-center gap-2">
                        <span className="w-1 h-5 bg-sky-500 rounded-full inline-block flex-shrink-0" />
                        {block.heading}
                      </h3>
                      <div className="pl-3 space-y-1">
                        {renderContent(block.body)}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {search && filtered.length === 0 && (
            <div className="text-center py-20 text-gray-500">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-lg">No topics found for "{search}"</p>
              <button
                onClick={() => setSearch("")}
                className="mt-3 text-sky-400 hover:text-sky-300 text-sm underline"
              >
                Clear search
              </button>
            </div>
          )}

          {/* Footer */}
          <div className="mt-12 rounded-xl bg-gradient-to-r from-emerald-900/30 to-sky-900/30 border border-emerald-800/30 p-6 text-center">
            <div className="text-3xl mb-3">🎓</div>
            <h3 className="text-white font-bold text-lg mb-2">
              You've Got the Complete Roadmap
            </h3>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              This guide covers everything from IT fundamentals to cloud and
              DevOps. Now the key is PRACTICE — build projects, contribute to
              GitHub, and keep shipping code.
            </p>
            <div className="mt-4 flex justify-center gap-3 flex-wrap">
              {[
                "Build Projects",
                "Learn by Doing",
                "Read Documentation",
                "Join Communities",
              ].map((tip) => (
                <span
                  key={tip}
                  className="text-xs bg-emerald-900/50 text-emerald-300 border border-emerald-700/50 px-3 py-1 rounded-full"
                >
                  {tip}
                </span>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
