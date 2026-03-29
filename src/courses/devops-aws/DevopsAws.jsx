import { useState, useEffect, useRef } from "react";

const sections = [
  {
    id: 1,
    icon: "🔄",
    title: "Introduction to DevOps",
    tag: "Beginner",
    level: 1,
    content: [
      {
        heading: "What is DevOps?",
        body: `DevOps is a combination of "Development" (Dev) and "Operations" (Ops). It's a culture, mindset, and set of practices that bridges the gap between software development teams and IT operations teams so they can deliver software FASTER, MORE RELIABLY, and with HIGHER QUALITY.

Before DevOps, there were two completely separate worlds:
• **Dev Team** — Wrote code and threw it "over the wall" to operations
• **Ops Team** — Deployed and managed that code on servers
• **Result** — Blame, delays, "it works on my machine" syndrome, slow releases

With DevOps:
• Teams collaborate from day one
• Automation handles repetitive tasks (build, test, deploy)
• Code goes from developer laptop to production in minutes, not months
• Failures are caught early via monitoring and automated testing`,
      },
      {
        heading: "Why DevOps Matters",
        body: `Real companies using DevOps ship code hundreds of times per day. Amazon deploys to production every 11 seconds. Netflix deploys thousands of times a day. This is only possible because of DevOps.

**Key Benefits**:
• **Speed** — Automated pipelines deliver software faster
• **Reliability** — Automated testing catches bugs before users do
• **Scalability** — Infrastructure as Code lets you create 100 servers as easily as 1
• **Collaboration** — Dev and Ops share responsibility, reducing finger-pointing
• **Security** — "Shift left" means security is built in from the start (DevSecOps)

**The Three Ways of DevOps**:
1. **Flow** — Fast left-to-right flow from Dev to Ops to Customer
2. **Feedback** — Fast right-to-left feedback loops (monitoring, alerts, user data)
3. **Continual Learning** — A culture of experimentation and learning from failure`,
      },
      {
        heading: "Core DevOps Practices",
        body: `**1. Continuous Integration (CI)** — Developers merge code to a shared repo multiple times daily. Automated builds and tests run on every merge.

**2. Continuous Delivery (CD)** — Code that passes CI is automatically prepared for release to production.

**3. Infrastructure as Code (IaC)** — Servers and infrastructure are defined in code files (Terraform, CloudFormation), not clicked through UIs.

**4. Monitoring & Logging** — Production systems are constantly monitored. Alerts fire when things go wrong before users notice.

**5. Microservices** — Applications are broken into small, independently deployable services instead of one massive monolith.

**6. Containerization** — Docker packages code with ALL its dependencies so it runs identically everywhere.

**7. Configuration Management** — Tools like Ansible automate server setup and configuration.`,
      },
    ],
  },
  {
    id: 2,
    icon: "♻️",
    title: "SDLC — Software Development Lifecycle",
    tag: "Beginner",
    level: 1,
    content: [
      {
        heading: "What is SDLC?",
        body: `SDLC (Software Development Life Cycle) is the structured process followed to design, develop, test, deploy, and maintain software. It defines WHAT happens at each stage, WHO is responsible, and HOW it's done.

Understanding SDLC is critical for DevOps engineers because DevOps practices apply AT EVERY STAGE of the SDLC.

**The 7 SDLC Stages**:

**1. Planning** — Define scope, timeline, budget, resources. What are we building? Why? For whom?

**2. Requirements Analysis** — Gather detailed functional and non-functional requirements from stakeholders.

**3. System Design** — Architects design the system: database schema, APIs, infrastructure, tech stack choices.

**4. Implementation (Coding)** — Developers write the actual code following design specifications.

**5. Testing** — QA engineers test for bugs, performance, security, and usability.

**6. Deployment** — Tested code is released to production environments.

**7. Maintenance** — Ongoing bug fixes, performance improvements, and feature additions.`,
      },
      {
        heading: "SDLC Models: Waterfall vs Agile vs DevOps",
        body: `**Waterfall Model** (Traditional):
• Linear — each phase must complete before the next starts
• Requirements locked at the start — no changes allowed
• Testing happens AFTER all development is done
• Result: Long delivery cycles (6-18 months), expensive to fix late bugs

**Agile Model**:
• Iterative — work in 2-week sprints
• Requirements can change sprint to sprint
• Testing is continuous throughout
• Result: Faster delivery (every 2 weeks), better adaptability

**DevOps Model** (Modern):
• Extends Agile with automation for deployment and operations
• Every code commit can trigger an automated deploy to production
• Monitoring feeds real usage data back to planning
• Result: Multiple deploys per day, rapid feedback, high reliability

**How DevOps fits into Agile**:
DevOps doesn't replace Agile — it EXTENDS it. Where Agile ends (code review), DevOps begins (automated build, test, deploy, monitor).`,
      },
    ],
  },
  {
    id: 3,
    icon: "🐧",
    title: "Linux Basics",
    tag: "Essential",
    level: 1,
    content: [
      {
        heading: "Why Linux for DevOps?",
        body: `Over 90% of cloud servers run Linux. AWS EC2, Docker containers, Kubernetes pods — they all run Linux underneath. As a DevOps engineer, you MUST be comfortable with Linux.

Linux is preferred because:
• Free and open-source
• Extremely stable and secure
• Lightweight (no GUI needed on servers)
• Powerful command-line tools
• Scriptable (automate everything with bash)`,
      },
      {
        heading: "Essential File System & Navigation Commands",
        body: `\`\`\`bash
# Navigation
pwd                     # Print Working Directory (where am I?)
ls                      # List files in current directory
ls -la                  # List ALL files including hidden, with details
cd /var/log             # Change to absolute path
cd ..                   # Go up one directory
cd ~                    # Go to home directory
cd -                    # Go to previous directory

# File & Directory Operations
mkdir projects          # Create a directory
mkdir -p a/b/c          # Create nested directories at once
touch app.js            # Create an empty file
cp file.txt backup.txt  # Copy file
cp -r src/ dest/        # Copy directory recursively
mv old.txt new.txt      # Move/rename file
rm file.txt             # Delete file
rm -rf folder/          # Delete folder and all contents (CAREFUL!)
\`\`\``,
      },
      {
        heading: "Viewing & Editing Files",
        body: `\`\`\`bash
cat file.txt            # Print entire file contents
less file.txt           # View file with pagination (q to quit)
head -n 20 file.txt     # Show first 20 lines
tail -n 50 app.log      # Show last 50 lines
tail -f app.log         # Follow log file in real-time (VERY useful!)
grep "ERROR" app.log    # Search for "ERROR" in file
grep -r "TODO" ./src    # Search recursively in directory
grep -n "pattern" file  # Show line numbers in results

# Editing with nano (beginner-friendly)
nano config.txt         # Open file in nano editor
# Ctrl+O to save, Ctrl+X to exit

# Editing with vim (industry standard)
vim config.txt
# Press 'i' to enter insert mode
# Press 'Esc' then ':wq' to save and quit
# Press 'Esc' then ':q!' to quit without saving
\`\`\``,
      },
      {
        heading: "Permissions & Ownership",
        body: `Linux file permissions are critical for server security. Every file has permissions for three groups: Owner, Group, Others.

\`\`\`bash
ls -la
# Output: -rwxr-xr-- 1 ubuntu ubuntu 1024 Jan 1 app.sh
# Breakdown: [type][owner][group][others]
# r=read(4), w=write(2), x=execute(1)

chmod 755 script.sh     # rwxr-xr-x — owner can do all, others can read+execute
chmod 644 config.txt    # rw-r--r-- — owner can read+write, others read-only
chmod +x deploy.sh      # Add execute permission to everyone
chmod -x script.sh      # Remove execute permission

chown ubuntu file.txt            # Change owner to 'ubuntu'
chown ubuntu:www-data file.txt   # Change owner and group
sudo chown -R ubuntu:ubuntu /app # Recursively change ownership
\`\`\`

💡 Common permission patterns:
• 755 — Scripts and executables
• 644 — Config files and web content
• 600 — Private keys and secrets (SSH keys MUST be 600)`,
      },
      {
        heading: "Process Management",
        body: `\`\`\`bash
ps aux                  # List all running processes
ps aux | grep nginx     # Find nginx processes
top                     # Real-time process monitor (q to quit)
htop                    # Better version of top (install separately)

kill 1234               # Send SIGTERM to process ID 1234 (graceful stop)
kill -9 1234            # Send SIGKILL — force kill (last resort)
killall nginx           # Kill all processes named 'nginx'

# Background processes
./script.sh &           # Run script in background
jobs                    # List background jobs
fg %1                   # Bring job 1 to foreground
nohup ./app.sh &        # Run app that survives terminal close

# Systemd (service manager on modern Linux)
systemctl start nginx   # Start nginx service
systemctl stop nginx    # Stop nginx service
systemctl restart nginx # Restart nginx service
systemctl status nginx  # Check service status
systemctl enable nginx  # Auto-start on boot
systemctl disable nginx # Don't auto-start on boot
\`\`\``,
      },
      {
        heading: "Networking Commands",
        body: `\`\`\`bash
# Network info
ip addr show            # Show IP addresses (modern replacement for ifconfig)
ifconfig                # Show network interfaces (older systems)
hostname -I             # Quick print of server's IP address

# Connectivity testing
ping google.com         # Test if host is reachable
ping -c 4 google.com    # Send only 4 pings
curl https://api.example.com/health  # Make HTTP request
wget https://example.com/file.zip    # Download file

# Port and socket info
netstat -tulpn          # Show all listening ports with process names
ss -tulpn               # Faster modern replacement for netstat
lsof -i :3000           # What process is using port 3000?

# DNS lookup
nslookup example.com    # DNS lookup
dig example.com         # Detailed DNS information

# SSH
ssh ubuntu@192.168.1.10            # Connect to server
ssh -i ~/.ssh/key.pem ubuntu@host  # Connect with private key
ssh-keygen -t rsa -b 4096          # Generate SSH key pair
ssh-copy-id ubuntu@192.168.1.10    # Copy public key to server
\`\`\``,
      },
      {
        heading: "Package Management & Shell Scripting",
        body: `\`\`\`bash
# APT (Ubuntu/Debian)
sudo apt update                    # Refresh package list
sudo apt upgrade                   # Upgrade all packages
sudo apt install nginx             # Install nginx
sudo apt remove nginx              # Remove nginx
sudo apt search python3            # Search for packages

# YUM/DNF (RHEL/CentOS/Amazon Linux)
sudo yum update
sudo yum install httpd
sudo dnf install docker            # Amazon Linux 2023 uses dnf
\`\`\`

**Bash Scripting Basics**:
\`\`\`bash
#!/bin/bash
# This is a comment. First line (shebang) tells OS to use bash.

# Variables
APP_NAME="myapp"
PORT=3000

# Conditionals
if [ -f "/etc/nginx/nginx.conf" ]; then
  echo "Nginx config exists"
else
  echo "Config not found"
fi

# Loops
for i in 1 2 3 4 5; do
  echo "Iteration: $i"
done

# Functions
deploy_app() {
  echo "Deploying $APP_NAME on port $PORT"
  cd /app && git pull && npm install && pm2 restart all
}

deploy_app  # Call the function
\`\`\``,
      },
    ],
  },
  {
    id: 4,
    icon: "🌐",
    title: "Networking Basics",
    tag: "Essential",
    level: 1,
    content: [
      {
        heading: "IP Addresses, Subnets & CIDR",
        body: `Every device on a network has an IP address — a unique identifier that allows communication.

**IPv4**: 4 groups of numbers (0-255), e.g., 192.168.1.10
**IPv6**: Newer, 128-bit address space, e.g., 2001:db8::1

**Public vs Private IPs**:
• **Public IP** — Accessible from the internet (your EC2 instance's public IP)
• **Private IP** — Only accessible within a local/private network

**Private IP Ranges** (not routable on internet):
• 10.0.0.0/8 — Used in AWS VPCs
• 172.16.0.0/12
• 192.168.0.0/16 — Used in home networks

**CIDR Notation** (Classless Inter-Domain Routing):
CIDR describes a range of IP addresses. Example: 10.0.0.0/24
• The /24 means 24 bits are the "network part" — 8 bits are "host part"
• /24 gives you 254 usable host addresses (10.0.0.1 to 10.0.0.254)
• /16 gives you 65,534 addresses
• /32 means a single specific IP address

This is critically important for AWS VPC subnets!`,
      },
      {
        heading: "TCP/IP, DNS, HTTP & Ports",
        body: `**TCP vs UDP**:
• **TCP** (Transmission Control Protocol) — Reliable, ordered delivery. Used for HTTP, SSH, databases. Has handshake — confirms data arrived.
• **UDP** (User Datagram Protocol) — Fast, no delivery guarantee. Used for video streaming, DNS, gaming.

**DNS (Domain Name System)** — The internet's phone book:
• You type google.com — DNS resolves it to 142.250.190.78
• Your request goes to that IP address
• DNS servers are hierarchical: Root to TLD (.com) to Authoritative (Google's DNS)

**HTTP Status Codes** (Critical to know):
• 2xx = Success (200 OK, 201 Created)
• 3xx = Redirect (301 Moved Permanently, 302 Found)
• 4xx = Client Error (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found)
• 5xx = Server Error (500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable)

**Common Ports** (memorize these):
• 22 — SSH
• 80 — HTTP
• 443 — HTTPS
• 3306 — MySQL
• 5432 — PostgreSQL
• 27017 — MongoDB
• 6379 — Redis
• 8080 — Common alternative HTTP port
• 3000 — Node.js dev server`,
      },
      {
        heading: "Load Balancers, Firewalls & NAT",
        body: `**Load Balancer** — Distributes incoming traffic across multiple servers:
• Prevents any single server from being overwhelmed
• If one server fails, traffic is automatically routed to healthy servers
• Types: Layer 4 (TCP level) and Layer 7 (HTTP level — can route by URL path)

**Firewall** — Controls what network traffic is allowed:
• **Inbound rules** — What traffic can ENTER your server
• **Outbound rules** — What traffic can LEAVE your server
• In AWS, Security Groups act as virtual firewalls for EC2 instances

**NAT (Network Address Translation)**:
• Allows devices with private IPs to access the internet via a shared public IP
• In AWS, a **NAT Gateway** allows private subnet instances to access the internet without being publicly accessible themselves
• Your home router uses NAT — many devices share one public IP

**VPN (Virtual Private Network)**:
• Creates an encrypted tunnel between two networks
• Allows remote workers to access private company resources securely
• In AWS, you can set up a VPN to connect your on-premise data center to your VPC`,
      },
    ],
  },
  {
    id: 5,
    icon: "🌿",
    title: "Git — Deep Dive",
    tag: "Essential",
    level: 1,
    content: [
      {
        heading: "Git Architecture & Core Concepts",
        body: `Git is a distributed version control system. Unlike centralized systems (SVN), every developer has a COMPLETE COPY of the repository including full history.

**Three Trees of Git**:
1. **Working Directory** — The actual files you edit on disk
2. **Staging Area (Index)** — A snapshot of changes you've prepared for the next commit
3. **Repository (.git folder)** — All commits and history, stored locally

**Git Object Types**:
• **Blob** — Stores file content
• **Tree** — Stores directory structure (which blobs are in which directory)
• **Commit** — Points to a tree + metadata (author, message, parent commit)
• **Tag** — Named pointer to a specific commit (used for releases)

Every object is identified by its SHA-1 hash — a 40-character hex string. This is how Git ensures data integrity.`,
      },
      {
        heading: "Essential Git Commands",
        body: `\`\`\`bash
# Setup
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global core.editor "vim"

# Starting a repo
git init                        # New local repo
git clone https://github.com/org/repo.git  # Clone remote repo

# Daily workflow
git status                      # What's changed?
git diff                        # Show line-by-line changes
git add file.js                 # Stage specific file
git add .                       # Stage all changes
git commit -m "feat: add login" # Commit with message
git log --oneline --graph       # Visual commit history

# Branching
git branch                      # List local branches
git branch feature/auth         # Create branch
git checkout feature/auth       # Switch to branch
git checkout -b feature/auth    # Create AND switch (shortcut)
git switch feature/auth         # Modern way to switch branches

# Merging
git merge feature/auth          # Merge into current branch
git merge --no-ff feature/auth  # Always create a merge commit

# Remote
git remote -v                   # Show remote URLs
git remote add origin <url>     # Add remote
git push origin feature/auth    # Push branch to remote
git pull origin main            # Fetch + merge remote changes
git fetch origin                # Fetch without merging

# Undoing changes
git restore file.js             # Discard working directory changes
git restore --staged file.js    # Unstage a file
git commit --amend              # Edit the last commit message
git reset --soft HEAD~1         # Undo last commit, keep changes staged
git reset --hard HEAD~1         # Undo last commit, DELETE changes
git revert abc123               # Create a new commit that undoes abc123

# Stashing
git stash                       # Save dirty working directory
git stash pop                   # Restore stashed changes
git stash list                  # List all stashes
git stash apply stash@{2}       # Apply specific stash
\`\`\``,
      },
      {
        heading: "Git Branching Strategies",
        body: `**Git Flow** (Classic, feature-heavy projects):
• main — Production-ready code always
• develop — Integration branch for features
• feature/* — Individual features (branch from develop)
• release/* — Release preparation (branch from develop)
• hotfix/* — Emergency production fixes (branch from main)

**GitHub Flow** (Simple, continuous deployment):
• main — Always deployable
• feature/* — Branch from main, PR back to main
• Deploy immediately after merge
• Best for startups and teams deploying frequently

**Trunk-Based Development** (Elite DevOps teams):
• All developers commit to main (trunk) daily
• Use feature flags to hide incomplete features
• Very short-lived branches (hours, not days)
• Requires excellent automated testing`,
      },
      {
        heading: "Advanced Git: Rebase, Cherry-Pick & Hooks",
        body: `**Git Rebase** — Replays your commits on top of another branch:
\`\`\`bash
# Instead of: main <- merge commit <- feature
# Rebase gives: main <- f1 <- f2 <- f3 (linear history)

git checkout feature/auth
git rebase main              # Rebase feature onto latest main

git rebase -i HEAD~3         # Interactive rebase — edit last 3 commits
# Options: pick, reword, squash, drop
# 'squash' combines multiple commits into one (cleaner history)
\`\`\`

**Cherry-Pick** — Apply a specific commit from another branch:
\`\`\`bash
git cherry-pick abc1234      # Apply commit abc1234 to current branch
git cherry-pick a1b2c..e5f6g # Apply a range of commits
\`\`\`

**Git Hooks** — Scripts that run automatically at Git events:
\`\`\`bash
# Location: .git/hooks/
# pre-commit — Runs before each commit (linting, tests)
# pre-push — Runs before push to remote
# commit-msg — Validates commit message format

# Example pre-commit hook (.git/hooks/pre-commit)
#!/bin/bash
npm run lint
if [ $? -ne 0 ]; then
  echo "Linting failed! Fix errors before committing."
  exit 1
fi
\`\`\`

**Conventional Commits** — Industry standard commit format:
• feat: add user authentication
• fix: resolve login page crash
• docs: update README
• chore: update dependencies
• refactor: extract auth service
• ci: add GitHub Actions workflow`,
      },
    ],
  },

  {
    id: 6,
    icon: "🔁",
    title: "CI/CD — Continuous Integration & Delivery",
    tag: "Core DevOps",
    level: 2,
    content: [
      {
        heading: "What is CI/CD and Why It's Critical",
        body: `CI/CD is the backbone of modern DevOps. It's the practice of automating the entire journey from code commit to production deployment.

**Without CI/CD**:
• Developer writes code for 2 weeks
• Manually runs some tests locally
• Zips up the code, emails it to ops
• Ops manually deploys (often breaks)
• Debugging takes days
• Deploy day is feared by everyone

**With CI/CD**:
• Developer pushes code to GitHub
• In 5 minutes: code is built, tested, scanned for security issues
• If all checks pass: automatically deployed to staging
• With one click (or automatically): deployed to production
• Everyone deploys daily with confidence`,
      },

      {
        heading: "CI — Continuous Integration in Detail",
        body: `CI is the practice of merging all developer code into a shared repository FREQUENTLY (at least daily), with automated builds and tests running on every merge.

**The CI Pipeline Steps**:
1. **Source** — Developer pushes code to GitHub/GitLab
2. **Trigger** — CI server detects the push via webhook
3. **Checkout** — CI server downloads the latest code
4. **Install** — Install dependencies (npm install, pip install)
5. **Lint** — Check code style and quality (ESLint, Pylint)
6. **Unit Tests** — Run fast, isolated tests (Jest, pytest)
7. **Integration Tests** — Test how components work together
8. **Build** — Compile/bundle the application (npm run build)
9. **Security Scan** — Scan for vulnerabilities in dependencies
10. **Docker Build** — Build Docker image
11. **Push to Registry** — Push image to Docker Hub or ECR

If ANY step fails, the pipeline stops and the developer gets immediate notification. No broken code can ever reach production.`,
      },

      {
        heading: "CD — Continuous Delivery vs Continuous Deployment",
        body: `**Continuous Delivery**: Code that passes CI is AUTOMATICALLY deployed to staging/pre-prod. A HUMAN approves the final push to production.

**Continuous Deployment**: Code that passes ALL automated checks is AUTOMATICALLY deployed to production. No human approval needed. (Used by Netflix, Amazon, etc.)

**The CD Pipeline Steps**:
1. **Deploy to Dev** — Automatic on every passing CI build
2. **Integration Tests** — Full end-to-end tests on dev environment
3. **Deploy to Staging** — Mirrors production exactly
4. **Smoke Tests** — Quick sanity checks in staging
5. **Performance Tests** — Load testing against staging
6. **Manual Approval Gate** (Continuous Delivery) — Human reviews and approves
7. **Deploy to Production** — Rolling deploy, blue-green, or canary
8. **Post-Deploy Tests** — Verify production is healthy
9. **Monitor** — Watch dashboards for anomalies`,
      },

      {
        heading: "GitHub Actions — Modern CI/CD",
        body: `GitHub Actions is GitHub's built-in CI/CD platform. Pipelines are defined in YAML files inside your repo at .github/workflows/.

\`\`\`yaml
# .github/workflows/ci-cd.yml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout code
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

      - name: Run tests
        run: npm test -- --coverage

      - name: Build application
        run: npm run build

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    steps:
      - uses: actions/checkout@v4

      - name: Build Docker image
        run: docker build -t myapp:\${{ github.sha }} .

      - name: Login to AWS ECR
        uses: aws-actions/amazon-ecr-login@v2

      - name: Push to ECR
        run: |
          docker tag myapp:\${{ github.sha }} $ECR_REGISTRY/myapp:latest
          docker push $ECR_REGISTRY/myapp:latest

      - name: Deploy to ECS
        run: aws ecs update-service --cluster prod --service myapp --force-new-deployment
\`\`\``,
      },
    ],
  },
  {
    id: 7,
    icon: "⚙️",
    title: "Jenkins — Deep Dive",
    tag: "Core DevOps",
    level: 2,
    content: [
      {
        heading: "What is Jenkins?",
        body: `Jenkins is an open-source automation server written in Java. It's the most widely used CI/CD tool in enterprise environments, with over 1,800+ plugins.

**Jenkins Architecture**:
• Controller (Master) — manages jobs
• Agent (Worker) — runs jobs
• Executor — runs tasks
• Plugin — adds integrations (Docker, AWS, etc.)

**When to choose Jenkins**:
• Enterprise use cases
• Self-hosted infra
• Custom pipelines
• Existing Jenkins ecosystem`,
      },

      {
        heading: "Installing Jenkins",
        body: `\\\`\\\`\\\`bash
# Ubuntu/Debian
sudo apt update
sudo apt install openjdk-17-jdk -y

curl -fsSL https://pkg.jenkins.io/debian/jenkins.io-2023.key | sudo tee \
/usr/share/keyrings/jenkins-keyring.asc > /dev/null

echo deb [signed-by=/usr/share/keyrings/jenkins-keyring.asc] \
https://pkg.jenkins.io/debian binary/ | sudo tee \
/etc/apt/sources.list.d/jenkins.list > /dev/null

sudo apt update
sudo apt install jenkins -y

sudo systemctl enable jenkins
sudo systemctl start jenkins

sudo cat /var/lib/jenkins/secrets/initialAdminPassword
\\\`\\\`\\\`

Access Jenkins at http://YOUR_SERVER_IP:8080`,
      },

      {
        heading: "Declarative Jenkinsfile — Complete Example",
        body: `\\\`\\\`\\\`groovy
pipeline {
    agent any
    
    environment {
        DOCKER_IMAGE = "myapp"
        ECR_REGISTRY = "123456789.dkr.ecr.us-east-1.amazonaws.com"
        AWS_REGION = "us-east-1"
    }
    
    stages {
        stage('Checkout') {
            steps {
                checkout scm
                echo "Building branch: \\\${env.BRANCH_NAME}"
            }
        }
        
        stage('Install & Test') {
            steps {
                sh 'npm ci'
                sh 'npm run lint'
                sh 'npm test -- --coverage'
            }
        }
        
        stage('Build Docker Image') {
            steps {
                script {
                    dockerImage = docker.build("\\\${DOCKER_IMAGE}:\\\${env.BUILD_ID}")
                }
            }
        }
        
        stage('Security Scan') {
            steps {
                sh 'docker run --rm -v /var/run/docker.sock:/var/run/docker.sock aquasec/trivy image \\\${DOCKER_IMAGE}:\\\${env.BUILD_ID}'
            }
        }
        
        stage('Push to ECR') {
            when { branch 'main' }
            steps {
                withAWS(region: "\\\${AWS_REGION}", credentials: 'aws-credentials') {
                    sh 'aws ecr get-login-password | docker login --username AWS --password-stdin \\\${ECR_REGISTRY}'
                    sh 'docker tag \\\${DOCKER_IMAGE}:\\\${env.BUILD_ID} \\\${ECR_REGISTRY}/\\\${DOCKER_IMAGE}:\\\${env.BUILD_ID}'
                    sh 'docker push \\\${ECR_REGISTRY}/\\\${DOCKER_IMAGE}:\\\${env.BUILD_ID}'
                    sh 'docker tag \\\${DOCKER_IMAGE}:\\\${env.BUILD_ID} \\\${ECR_REGISTRY}/\\\${DOCKER_IMAGE}:latest'
                    sh 'docker push \\\${ECR_REGISTRY}/\\\${DOCKER_IMAGE}:latest'
                }
            }
        }
        
        stage('Deploy to Staging') {
            when { branch 'main' }
            steps {
                withAWS(region: "\\\${AWS_REGION}", credentials: 'aws-credentials') {
                    sh 'aws ecs update-service --cluster staging --service myapp --force-new-deployment'
                }
            }
        }
        
        stage('Approve Production Deploy') {
            when { branch 'main' }
            steps {
                timeout(time: 30, unit: 'MINUTES') {
                    input message: 'Deploy to production?', ok: 'Yes, Deploy!'
                }
            }
        }
        
        stage('Deploy to Production') {
            when { branch 'main' }
            steps {
                withAWS(region: "\\\${AWS_REGION}", credentials: 'aws-credentials') {
                    sh 'aws ecs update-service --cluster prod --service myapp --force-new-deployment'
                }
            }
        }
    }
    
    post {
        success {
            slackSend channel: '#deployments',
                      message: "SUCCESS: \\\${env.JOB_NAME} #\\\${env.BUILD_NUMBER}"
        }
        failure {
            slackSend channel: '#deployments',
                      message: "FAILED: \\\${env.JOB_NAME} #\\\${env.BUILD_NUMBER}"
        }
    }
}
\\\`\\\`\\\``,
      },
    ],
  },

  {
    id: 8,
    icon: "🐳",
    title: "Docker — Deep Dive",
    tag: "Core DevOps",
    level: 2,
    content: [
      {
        heading: "What is Docker and Why It's Revolutionary",
        body: `Docker is a platform for building, shipping, and running applications in CONTAINERS. Containers package your code WITH all its dependencies (libraries, runtime, config) into a single, portable unit.

**The Problem Docker Solves**:
"Works on my machine" — The most dreaded phrase in development. Dev has Python 3.11, Prod has Python 3.8. Dev has Node 20, Prod has Node 16. Result: production crashes.

**How Docker fixes this**:
Your app + its exact Python version + its exact libraries + its exact config = ONE Docker image. Run this image on ANY machine (dev laptop, staging server, prod cloud) and it behaves IDENTICALLY.

**Container vs Virtual Machine**:
• **VM** — Runs a full OS kernel. Heavy (GBs). Boots in minutes. Complete isolation.
• **Container** — Shares host OS kernel. Lightweight (MBs). Starts in seconds. Process-level isolation.

Docker containers are like shipping containers: the content is sealed and standardized. The ship (host) doesn't care what's inside — it can carry any container.`,
      },
      {
        heading: "Essential Docker Commands",
        body: `\`\`\`bash
# Images
docker pull nginx:alpine          # Download image from Docker Hub
docker images                     # List local images
docker rmi nginx:alpine           # Remove image
docker build -t myapp:1.0 .       # Build image from Dockerfile in current dir
docker tag myapp:1.0 user/myapp   # Tag image for pushing

# Containers
docker run nginx                  # Run container (foreground)
docker run -d nginx               # Run container in background (detached)
docker run -d -p 8080:80 nginx    # Map host port 8080 to container port 80
docker run -d --name webserver nginx  # Give container a name
docker run -d -e NODE_ENV=prod myapp  # Set environment variable
docker run -d -v /host/path:/container/path myapp  # Mount volume

docker ps                         # List running containers
docker ps -a                      # List ALL containers (including stopped)
docker stop webserver             # Gracefully stop container
docker kill webserver             # Force stop container
docker rm webserver               # Remove stopped container
docker rm -f webserver            # Force remove running container

# Interacting with containers
docker exec -it webserver bash    # Get interactive shell inside container
docker logs webserver             # View container logs
docker logs -f webserver          # Follow (stream) logs
docker inspect webserver          # Full container details as JSON
docker stats                      # Real-time resource usage

# Cleanup
docker system prune               # Remove all stopped containers, unused images
docker volume prune               # Remove all unused volumes
\`\`\``,
      },
      {
        heading: "Writing a Production Dockerfile",
        body: `\`\`\`dockerfile
# Stage 1: Build stage (multi-stage build)
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

# Stage 2: Production stage (smaller final image)
FROM node:20-alpine AS production

RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

WORKDIR /app

COPY --from=builder --chown=nextjs:nodejs /app/dist ./dist
COPY --from=builder --chown=nextjs:nodejs /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

CMD ["node", "dist/server.js"]
\`\`\`

**Key Dockerfile Best Practices**:
• Use multi-stage builds — Final image only contains runtime code, not build tools
• Copy package.json before source code — Leverage layer caching
• Use specific image tags (node:20-alpine not just node:latest)
• Run as non-root user for security
• Add HEALTHCHECK so orchestrators know if container is healthy
• Use .dockerignore to exclude node_modules, .git, .env files`,
      },
      {
        heading: "Docker Compose — Multi-Container Apps",
        body: `Docker Compose lets you define and run multi-container applications with a single YAML file.

\`\`\`yaml
version: '3.8'

services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: myapp-api
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=mongodb://mongo:27017/myapp
      - REDIS_URL=redis://redis:6379
    depends_on:
      - mongo
      - redis
    networks:
      - app-network
    restart: unless-stopped

  mongo:
    image: mongo:7.0
    container_name: myapp-mongo
    volumes:
      - mongo_data:/data/db
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: secretpassword
    networks:
      - app-network
    restart: unless-stopped

  redis:
    image: redis:7-alpine
    container_name: myapp-redis
    volumes:
      - redis_data:/data
    networks:
      - app-network
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    container_name: myapp-nginx
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
      - ./ssl:/etc/nginx/ssl:ro
    depends_on:
      - api
    networks:
      - app-network
    restart: unless-stopped

volumes:
  mongo_data:
  redis_data:

networks:
  app-network:
    driver: bridge
\`\`\`

\`\`\`bash
docker-compose up -d              # Start all services in background
docker-compose up -d --build      # Rebuild and start
docker-compose down               # Stop and remove containers
docker-compose logs -f api        # Follow API logs
docker-compose exec api bash      # Shell into api container
docker-compose ps                 # Status of all services
docker-compose scale api=3        # Run 3 instances of api service
\`\`\``,
      },
    ],
  },
  {
    id: 9,
    icon: "⎈",
    title: "Kubernetes — Advanced",
    tag: "Advanced",
    level: 3,
    content: [
      {
        heading: "What is Kubernetes and When to Use It",
        body: `Kubernetes (K8s) is an open-source container orchestration platform. It automates deployment, scaling, and management of containerized applications across a CLUSTER of machines.

Docker runs containers on ONE machine. Kubernetes runs containers across MANY machines and manages everything automatically.

**Problems Kubernetes Solves**:
• **Auto-healing** — Container crashes? K8s automatically restarts it
• **Auto-scaling** — Traffic spike? K8s spins up more containers automatically
• **Load balancing** — Automatically distributes traffic across container replicas
• **Rolling updates** — Deploy new version with zero downtime
• **Self-healing** — Unhealthy nodes are replaced automatically
• **Secret management** — Secure storage for passwords and API keys

**Kubernetes is overkill if**: You have a small app on 1-2 servers. Use Docker Compose instead.

**Use Kubernetes if**: You have multiple microservices, need high availability, require auto-scaling, or deploy to large-scale production.`,
      },
      {
        heading: "Kubernetes Architecture",
        body: `**Control Plane (Master Node)**:
• **kube-apiserver** — The brain. All communication goes through the API server.
• **etcd** — Distributed key-value store. Stores ALL cluster state.
• **kube-scheduler** — Decides which node to run each Pod on.
• **kube-controller-manager** — Runs controllers that monitor and reconcile cluster state.

**Worker Nodes**:
• **kubelet** — Agent on each node. Ensures containers are running as defined.
• **kube-proxy** — Handles networking rules on each node.
• **Container Runtime** — Docker, containerd, or CRI-O — actually runs containers.

**Key Kubernetes Objects**:
• **Pod** — Smallest deployable unit. Contains 1+ containers. Has one IP address.
• **ReplicaSet** — Ensures N replicas of a Pod are always running.
• **Deployment** — Manages ReplicaSets. Handles rolling updates and rollbacks.
• **Service** — Stable network endpoint for a set of Pods.
• **ConfigMap** — Non-sensitive configuration data.
• **Secret** — Sensitive data (passwords, tokens) stored encrypted.
• **Namespace** — Virtual cluster within a cluster (for team/env separation).
• **Ingress** — HTTP routing rules — maps external URLs to Services.`,
      },
      {
        heading: "Core Kubernetes YAML Manifests",
        body: `\`\`\`yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
  namespace: production
  labels:
    app: myapp
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
      - name: myapp
        image: 123456.dkr.ecr.us-east-1.amazonaws.com/myapp:1.2.3
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        - name: DB_PASSWORD
          valueFrom:
            secretKeyRef:
              name: myapp-secrets
              key: db-password
        resources:
          requests:
            memory: "128Mi"
            cpu: "100m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 10
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: myapp-service
  namespace: production
spec:
  selector:
    app: myapp
  ports:
  - protocol: TCP
    port: 80
    targetPort: 3000
  type: ClusterIP
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: myapp-hpa
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: myapp
  minReplicas: 2
  maxReplicas: 20
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
\`\`\``,
      },
      {
        heading: "Essential kubectl Commands",
        body: `\`\`\`bash
# Cluster info
kubectl cluster-info
kubectl get nodes
kubectl get namespaces

# Working with resources
kubectl apply -f deployment.yaml      # Create/update resources from file
kubectl apply -f ./k8s/               # Apply all YAMLs in a directory
kubectl delete -f deployment.yaml     # Delete resources from file

# Inspecting resources
kubectl get pods -n production        # List pods in 'production' namespace
kubectl get pods -A                   # List pods in ALL namespaces
kubectl describe pod myapp-abc123     # Detailed info about a pod
kubectl logs myapp-abc123             # Pod logs
kubectl logs -f myapp-abc123          # Follow pod logs
kubectl logs myapp-abc123 -c sidecar  # Logs from specific container

# Debugging
kubectl exec -it myapp-abc123 -- bash          # Shell into pod
kubectl port-forward pod/myapp-abc123 3000:3000 # Forward pod port to laptop

# Deployments
kubectl rollout status deployment/myapp
kubectl rollout history deployment/myapp
kubectl rollout undo deployment/myapp          # Rollback to previous version
kubectl set image deployment/myapp myapp=myapp:2.0  # Update image

# Scaling
kubectl scale deployment/myapp --replicas=5
kubectl autoscale deployment myapp --min=2 --max=10 --cpu-percent=80

# Config & Secrets
kubectl create secret generic myapp-secrets \
  --from-literal=db-password=secret123
kubectl get secrets
kubectl get configmaps
\`\`\``,
      },
    ],
  },
  {
    id: 10,
    icon: "☁️",
    title: "AWS — Deep Dive",
    tag: "Cloud",
    level: 2,
    content: [
      {
        heading: "AWS Global Infrastructure",
        body: `Amazon Web Services (AWS) is the world's largest cloud platform with 32% market share. It has physical infrastructure distributed globally:

**Regions** — Geographic areas with multiple data centers (e.g., us-east-1 = N. Virginia, ap-south-1 = Mumbai). Choose a region close to your users for low latency.

**Availability Zones (AZs)** — Isolated data centers within a region. Each region has 3-6 AZs. Deploy across multiple AZs for high availability.

**Edge Locations** — Worldwide CDN endpoints for CloudFront. 400+ locations to serve content fast.

**Well-Architected Framework Pillars**:
1. Operational Excellence
2. Security
3. Reliability
4. Performance Efficiency
5. Cost Optimization
6. Sustainability`,
      },
      {
        heading: "EC2 — Elastic Compute Cloud",
        body: `EC2 provides resizable virtual servers (instances) in the cloud. It's the foundation of AWS.

**Instance Types** (choose based on workload):
• **t3/t4g** — General purpose, burstable. Good for web servers, dev environments. Cheap.
• **m5/m6i** — Balanced compute/memory. Good for most production workloads.
• **c5/c6i** — Compute-optimized. Good for CPU-heavy tasks (video processing, ML training).
• **r5/r6i** — Memory-optimized. Good for databases, in-memory caches.
• **p3/p4** — GPU instances. Good for machine learning, graphics rendering.

\`\`\`bash
# Launch EC2 via AWS CLI
aws ec2 run-instances \
  --image-id ami-0c02fb55956c7d316 \
  --instance-type t3.micro \
  --key-name my-keypair \
  --security-group-ids sg-0123456789 \
  --subnet-id subnet-0123456789 \
  --count 1 \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=WebServer}]'

# Connect to instance
ssh -i ~/.ssh/my-keypair.pem ec2-user@PUBLIC_IP

# Stop instance
aws ec2 stop-instances --instance-ids i-1234567890abcdef0

# Terminate instance
aws ec2 terminate-instances --instance-ids i-1234567890abcdef0
\`\`\`

**EC2 Purchasing Options**:
• **On-Demand** — Pay by the hour/second. Most flexible. Most expensive.
• **Reserved Instances** — 1-3 year commitment. Up to 75% discount. Good for steady workloads.
• **Spot Instances** — Bid for unused capacity. Up to 90% discount. Can be interrupted. Good for batch jobs.
• **Savings Plans** — Flexible commitment to a dollar amount per hour. Up to 66% discount.`,
      },
      {
        heading: "S3 — Simple Storage Service",
        body: `S3 is object storage — store ANY file at ANY scale. It's infinitely scalable, 99.999999999% (11 nines) durable, and stores objects up to 5TB each.

**S3 Key Concepts**:
• **Bucket** — Container for objects. Name must be globally unique.
• **Object** — A file and its metadata stored in a bucket.
• **Key** — The unique name/path of an object within a bucket.
• **Prefix** — A string at the start of the key that acts like a folder structure.

\`\`\`bash
# Create bucket
aws s3 mb s3://my-unique-bucket-name --region us-east-1

# Upload file
aws s3 cp app.zip s3://my-bucket/uploads/app.zip

# Upload entire folder
aws s3 sync ./dist s3://my-bucket/website --delete

# Download file
aws s3 cp s3://my-bucket/uploads/app.zip ./app.zip

# List objects
aws s3 ls s3://my-bucket/uploads/

# Delete object
aws s3 rm s3://my-bucket/uploads/app.zip

# Enable static website hosting
aws s3 website s3://my-bucket/ --index-document index.html --error-document error.html
\`\`\`

**S3 Storage Classes** (choose based on access frequency to save cost):
• **S3 Standard** — Frequent access. Low latency. Default.
• **S3 Standard-IA** — Infrequent Access. Lower cost, retrieval fee.
• **S3 Glacier** — Archive. Very cheap. Retrieval takes minutes to hours.
• **S3 Intelligent-Tiering** — Automatically moves objects between tiers based on usage.`,
      },
      {
        heading: "IAM — Identity and Access Management",
        body: `IAM controls WHO can do WHAT in your AWS account. It's the foundation of AWS security.

**Core IAM Concepts**:
• **User** — A person or application identity with long-term credentials
• **Group** — A collection of users with the same permissions
• **Role** — An identity that can be ASSUMED by services or users temporarily (no long-term credentials)
• **Policy** — A JSON document that defines permissions (Allow/Deny on specific Actions and Resources)

**IAM Policy Example**:
\`\`\`json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::my-bucket/*"
    },
    {
      "Effect": "Deny",
      "Action": "s3:DeleteObject",
      "Resource": "*"
    }
  ]
}
\`\`\`

**Principle of Least Privilege** — Grant only the MINIMUM permissions needed. Never use AdministratorAccess for application roles.

**IAM Best Practices**:
• Never use root account for daily work. Create admin IAM user instead.
• Enable MFA (Multi-Factor Authentication) on all human accounts
• Use Roles for EC2 instances — never embed access keys in code
• Rotate access keys regularly
• Use IAM Access Analyzer to find over-permissioned resources`,
      },
      {
        heading: "VPC — Virtual Private Cloud",
        body: `VPC is your own private, isolated network within AWS. It's like having your own data center in the cloud but with AWS managing the physical infrastructure.

**Key VPC Components**:
• **Internet Gateway (IGW)** — Allows public subnet resources to access/be accessed from internet
• **Route Table** — Rules that direct traffic. Public subnet routes internet traffic to IGW.
• **NAT Gateway** — In public subnet. Allows private subnet EC2s to INITIATE internet connections without being publicly accessible.
• **Security Group** — Stateful virtual firewall for individual resources. Allow rules only.
• **NACL (Network ACL)** — Stateless firewall for entire subnets. Allow and Deny rules.

\`\`\`bash
# Create VPC
aws ec2 create-vpc --cidr-block 10.0.0.0/16 \
  --tag-specifications 'ResourceType=vpc,Tags=[{Key=Name,Value=MyVPC}]'

# Create public subnet
aws ec2 create-subnet \
  --vpc-id vpc-12345678 \
  --cidr-block 10.0.1.0/24 \
  --availability-zone us-east-1a

# Create Internet Gateway and attach to VPC
aws ec2 create-internet-gateway
aws ec2 attach-internet-gateway \
  --internet-gateway-id igw-12345678 \
  --vpc-id vpc-12345678

# Security Group — allow HTTP/HTTPS
aws ec2 authorize-security-group-ingress \
  --group-id sg-12345678 \
  --protocol tcp --port 80 --cidr 0.0.0.0/0
aws ec2 authorize-security-group-ingress \
  --group-id sg-12345678 \
  --protocol tcp --port 443 --cidr 0.0.0.0/0
\`\`\``,
      },
      {
        heading: "RDS — Relational Database Service",
        body: `RDS is a fully managed relational database service. AWS handles backups, patching, replication, and failover so you can focus on your application.

**Supported Engines**: MySQL, PostgreSQL, MariaDB, Oracle, SQL Server, and Amazon Aurora.

**RDS Key Features**:
• **Multi-AZ Deployment** — Standby replica in another AZ. Automatic failover in 1-2 minutes.
• **Read Replicas** — Up to 15 read-only replicas to scale read-heavy workloads.
• **Automated Backups** — Daily snapshots retained for up to 35 days.
• **Encryption at rest** — All data encrypted using AES-256.

\`\`\`bash
# Create RDS instance
aws rds create-db-instance \
  --db-instance-identifier myapp-prod-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --engine-version 15.4 \
  --master-username admin \
  --master-user-password SecurePassword123! \
  --allocated-storage 20 \
  --vpc-security-group-ids sg-12345678 \
  --db-subnet-group-name myapp-db-subnet \
  --multi-az \
  --storage-encrypted \
  --backup-retention-period 7
\`\`\`

⚠️ Always put RDS in a PRIVATE subnet. It should NEVER be directly accessible from the internet.`,
      },
      {
        heading: "Lambda — Serverless Computing",
        body: `AWS Lambda lets you run code WITHOUT provisioning or managing servers. You upload your function code, define the trigger, and AWS handles everything else.

**Key Lambda Characteristics**:
• **Event-driven** — Functions are triggered by events (API Gateway request, S3 upload, DynamoDB change, scheduled cron)
• **Pay per execution** — Charged for number of invocations and duration. First 1M invocations/month are FREE.
• **Auto-scaling** — Can handle 1 or 1,000,000 requests simultaneously
• **15 min max timeout** — Not for long-running processes
• **Stateless** — No persistent local storage between invocations

\`\`\`python
import json
import boto3

s3 = boto3.client('s3')

def lambda_handler(event, context):
    if 'Records' in event:
        for record in event['Records']:
            bucket = record['s3']['bucket']['name']
            key = record['s3']['object']['key']
            print(f"Processing file: {key} from bucket: {bucket}")
            process_file(bucket, key)
    
    return {
        'statusCode': 200,
        'headers': {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        },
        'body': json.dumps({'message': 'Processed successfully'})
    }

def process_file(bucket, key):
    response = s3.get_object(Bucket=bucket, Key=key)
    content = response['Body'].read()
    # process content here
\`\`\`

\`\`\`bash
# Deploy Lambda function
aws lambda create-function \
  --function-name process-uploads \
  --runtime python3.11 \
  --role arn:aws:iam::123456:role/lambda-execution-role \
  --handler lambda_function.lambda_handler \
  --zip-file fileb://function.zip

# Invoke function manually for testing
aws lambda invoke \
  --function-name process-uploads \
  --payload '{"test": "data"}' \
  response.json
\`\`\``,
      },
    ],
  },

  {
    id: 11,
    icon: "🏔️",
    title: "Terraform — Infrastructure as Code",
    tag: "Advanced",
    level: 3,
    content: [
      {
        heading: "What is Terraform?",
        body: `Terraform is an open-source Infrastructure as Code (IaC) tool by HashiCorp. It lets you define your cloud infrastructure in declarative configuration files and manage it with simple commands.

**Why IaC with Terraform?**
• **Version control** — Your entire infrastructure is in Git. Every change is tracked and auditable.
• **Reproducibility** — Same Terraform code creates IDENTICAL environments in dev, staging, and prod.
• **Automation** — No clicking through AWS console. CI/CD pipeline applies infrastructure changes.
• **Documentation** — The code IS the documentation.
• **Multi-cloud** — Same tool works for AWS, Azure, GCP, and 1000+ providers.

**Terraform Workflow**:
1. Write .tf files describing desired infrastructure
2. terraform init — Download required provider plugins
3. terraform plan — Preview what WILL change (dry run)
4. terraform apply — Apply the changes to real infrastructure
5. terraform destroy — Destroy all managed infrastructure`,
      },

      {
        heading: "Terraform Core Concepts & HCL",
        body: `\`\`\`hcl
terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
  
  backend "s3" {
    bucket         = "my-terraform-state"
    key            = "prod/terraform.tfstate"
    region         = "us-east-1"
    encrypt        = true
    dynamodb_table = "terraform-state-lock"
  }
}

provider "aws" {
  region = var.aws_region
}

variable "aws_region" {
  description = "AWS region to deploy resources"
  type        = string
  default     = "us-east-1"
}

variable "environment" {
  description = "Environment name (dev/staging/prod)"
  type        = string
}

variable "instance_count" {
  description = "Number of EC2 instances"
  type        = number
  default     = 2
}

data "aws_ami" "amazon_linux" {
  most_recent = true
  owners      = ["amazon"]
  filter {
    name   = "name"
    values = ["amzn2-ami-hvm-*-x86_64-gp2"]
  }
}

data "aws_availability_zones" "available" {
  state = "available"
}

resource "aws_vpc" "main" {
  cidr_block           = "10.0.0.0/16"
  enable_dns_hostnames = true
  enable_dns_support   = true
  
  tags = {
    Name        = "\${var.environment}-vpc"
    Environment = var.environment
    ManagedBy   = "terraform"
  }
}

resource "aws_subnet" "public" {
  count                   = 2
  vpc_id                  = aws_vpc.main.id
  cidr_block              = "10.0.\${count.index + 1}.0/24"
  availability_zone       = data.aws_availability_zones.available.names[count.index]
  map_public_ip_on_launch = true
  
  tags = {
    Name = "\${var.environment}-public-subnet-\${count.index + 1}"
  }
}

output "vpc_id" {
  description = "VPC ID"
  value       = aws_vpc.main.id
}

output "public_subnet_ids" {
  description = "Public subnet IDs"
  value       = aws_subnet.public[*].id
}
\`\`\``,
      },

      {
        heading: "Complete AWS Infrastructure with Terraform",
        body: `\`\`\`hcl
resource "aws_security_group" "web" {
  name   = "\${var.environment}-web-sg"
  vpc_id = aws_vpc.main.id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    from_port   = 443
    to_port     = 443
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_launch_template" "web" {
  name_prefix   = "\${var.environment}-web-"
  image_id      = data.aws_ami.amazon_linux.id
  instance_type = "t3.micro"
  key_name      = "my-keypair"

  vpc_security_group_ids = [aws_security_group.web.id]

  user_data = base64encode(<<-EOF
#!/bin/bash
yum update -y
yum install -y docker
systemctl start docker
docker run -d -p 80:3000 myapp:latest
EOF
  )

  tag_specifications {
    resource_type = "instance"
    tags = { Name = "\${var.environment}-web" }
  }
}

resource "aws_autoscaling_group" "web" {
  desired_capacity    = 2
  max_size            = 10
  min_size            = 2
  target_group_arns   = [aws_lb_target_group.web.arn]
  vpc_zone_identifier = aws_subnet.public[*].id

  launch_template {
    id      = aws_launch_template.web.id
    version = "$Latest"
  }
}

resource "aws_db_instance" "main" {
  identifier        = "\${var.environment}-postgres"
  engine            = "postgres"
  engine_version    = "15.4"
  instance_class    = "db.t3.micro"
  allocated_storage = 20
  storage_encrypted = true

  db_name  = "myapp"
  username = "admin"
  password = var.db_password

  vpc_security_group_ids = [aws_security_group.db.id]
  db_subnet_group_name   = aws_db_subnet_group.main.name
  multi_az               = var.environment == "prod" ? true : false
  skip_final_snapshot    = var.environment != "prod"

  tags = { Environment = var.environment }
}
\`\`\`

\`\`\`bash
terraform init
terraform validate
terraform fmt
terraform plan
terraform plan -out=plan.tfplan
terraform apply
terraform apply plan.tfplan
terraform show
terraform state list
terraform output
terraform destroy
\`\`\``,
      },
    ],
  },

  {
    id: 12,
    icon: "🚢",
    title: "Deployment Strategies",
    tag: "Advanced",
    level: 3,
    content: [
      {
        heading: "The 5 Key Deployment Strategies",
        body: `Choosing the right deployment strategy is critical. The wrong choice means downtime, user impact, or rollback nightmares.

**1. Big Bang / Recreate Deployment**:
• Stop old version, Deploy new version, Start new version
• There IS downtime during the switch
• Simplest to implement
• Only acceptable for non-critical systems or scheduled maintenance windows

**2. Rolling Deployment**:
• Replace instances one by one (or in small batches)
• Old and new version run SIMULTANEOUSLY during deployment
• No downtime if done correctly
• If new version has a bug, some users get old version, some get new
• Used by: ECS rolling updates, Kubernetes default rolling update

**3. Blue-Green Deployment**:
• Two identical environments: Blue (current live) and Green (new version)
• Deploy new version to Green, run tests
• Switch router/load balancer from Blue to Green — instant, zero-downtime cutover
• If something goes wrong: switch back to Blue in seconds (instant rollback)
• Requires 2x infrastructure cost while both environments run
• Used by: Netflix, Amazon

**4. Canary Deployment**:
• Send small % of traffic (e.g., 5%) to new version
• Monitor metrics (error rate, latency) on canary
• Gradually increase traffic to new version (5% to 25% to 50% to 100%)
• If problems detected: route 100% back to old version
• Sophisticated — requires traffic splitting capability
• Used by: Google, Facebook, AWS (use Route 53 weighted routing)

**5. A/B Testing Deployment**:
• Like canary but driven by BUSINESS metrics (conversion rate, click-through)
• Route specific user segments (by country, device, user ID) to different versions
• Used by: Every major tech company for feature experiments`,
      },
    ],
  },
  {
    id: 13,
    icon: "📊",
    title: "Monitoring & Logging",
    tag: "Core DevOps",
    level: 2,
    content: [
      {
        heading: "Why Monitoring is Critical",
        body: `"You can't improve what you can't measure." — Peter Drucker

Monitoring is how you know your application is alive and healthy. Without it, users discover your outages before you do.

**The Four Golden Signals** (Google SRE framework):
1. **Latency** — How long requests take. Track both successful and failed request latency separately.
2. **Traffic** — How much demand is on your system (requests/sec, active users).
3. **Errors** — Rate of requests that fail (HTTP 5xx, timeouts, exceptions).
4. **Saturation** — How "full" your service is (CPU %, memory %, queue depth).

**SLI, SLO, SLA**:
• **SLI** (Service Level Indicator) — Metric measuring service quality. Example: "API success rate"
• **SLO** (Service Level Objective) — Target for an SLI. Example: "99.9% of API calls succeed"
• **SLA** (Service Level Agreement) — Business contract with penalty if SLO is missed`,
      },
      {
        heading: "AWS CloudWatch",
        body: `CloudWatch is AWS's native monitoring service. Every AWS service sends metrics to CloudWatch automatically.

\`\`\`bash
# Create a custom metric alarm
aws cloudwatch put-metric-alarm \
  --alarm-name "High-CPU-EC2" \
  --alarm-description "Alert when EC2 CPU > 80%" \
  --metric-name CPUUtilization \
  --namespace AWS/EC2 \
  --dimensions Name=InstanceId,Value=i-1234567890abcdef0 \
  --statistic Average \
  --period 300 \
  --threshold 80 \
  --comparison-operator GreaterThanThreshold \
  --evaluation-periods 2 \
  --alarm-actions arn:aws:sns:us-east-1:123456:my-alerts-topic \
  --treat-missing-data notBreaching
\`\`\`

**CloudWatch Logs**:
\`\`\`bash
# Install CloudWatch agent on EC2
sudo yum install amazon-cloudwatch-agent -y

# Create log groups
aws logs create-log-group --log-group-name /myapp/production/api

# Set retention policy
aws logs put-retention-policy \
  --log-group-name /myapp/production/api \
  --retention-in-days 30
\`\`\``,
      },
      {
        heading: "Prometheus & Grafana Stack",
        body: `Prometheus is an open-source monitoring and alerting system. Grafana is a visualization tool that creates beautiful dashboards from Prometheus data.

\`\`\`yaml
# prometheus.yml
global:
  scrape_interval: 15s
  evaluation_interval: 15s

alerting:
  alertmanagers:
    - static_configs:
        - targets: ['alertmanager:9093']

rule_files:
  - "alert_rules.yml"

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'node-exporter'
    static_configs:
      - targets: ['node-exporter:9100']

  - job_name: 'myapp'
    static_configs:
      - targets: ['myapp:3000']
    metrics_path: '/metrics'
\`\`\`

\`\`\`yaml
# alert_rules.yml
groups:
  - name: myapp
    rules:
      - alert: HighErrorRate
        expr: rate(http_requests_total{status="5xx"}[5m]) > 0.05
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "High error rate detected"
          description: "Error rate is {{ $value }} req/sec"

      - alert: HighMemoryUsage
        expr: node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes < 0.10
        for: 10m
        labels:
          severity: warning
        annotations:
          summary: "Memory usage above 90%"
\`\`\`

\`\`\`bash
docker run -d -p 9090:9090 -v ./prometheus.yml:/etc/prometheus/prometheus.yml prom/prometheus
docker run -d -p 3000:3000 grafana/grafana
docker run -d -p 9100:9100 prom/node-exporter
\`\`\``,
      },
    ],
  },
  {
    id: 14,
    icon: "🔒",
    title: "Security Basics — DevSecOps",
    tag: "Critical",
    level: 2,
    content: [
      {
        heading: "Shift Left Security",
        body: `"Shift Left" means moving security practices EARLIER in the development lifecycle instead of only checking security before deployment.

**Traditional security** (Shift Right):
Code to Build to Test to Deploy to Security Review to Production. Too late! Expensive to fix at this stage.

**DevSecOps** (Shift Left):
Secure code to SAST scan in CI to Container scan to DAST in staging to Runtime monitoring

**Security layers every DevOps engineer must implement**:

1. **Code Security** — SAST (Static Application Security Testing): Scan code for vulnerabilities before it runs.
2. **Dependency Security** — Scan open-source libraries for known CVEs (npm audit, OWASP Dependency-Check).
3. **Container Security** — Scan Docker images for vulnerabilities (Trivy, Snyk, AWS ECR scanning).
4. **Infrastructure Security** — IaC scanning (tfsec, checkov) finds misconfigurations in Terraform.
5. **Secrets Management** — Never hardcode secrets. Use AWS Secrets Manager or HashiCorp Vault.
6. **Runtime Security** — WAF (Web Application Firewall), intrusion detection.`,
      },
      {
        heading: "AWS Security Services",
        body: `**IAM** — Control who can access what

**AWS KMS** — Manage encryption keys for data at rest. Used by S3, RDS, EBS, Lambda automatically.

**AWS Secrets Manager** — Store database passwords and API keys securely. Auto-rotation of credentials. Never put secrets in environment variables or code.

**AWS WAF** — Block SQL injection and XSS attacks. Rate limiting (DDoS protection). Attach to ALB, CloudFront, API Gateway.

**AWS Shield** — Shield Standard: Free, automatic DDoS protection. Shield Advanced: Enhanced DDoS protection ($3000/month).

**AWS GuardDuty** — Threat detection — analyzes VPC Flow Logs, DNS, CloudTrail. Detects unusual API calls, crypto mining, compromised credentials.

**AWS Security Hub** — Aggregates findings from GuardDuty, Inspector, Macie. Checks against security standards (CIS Benchmarks, PCI DSS).

**AWS Inspector** — Automated vulnerability assessments for EC2, ECR, Lambda.

\`\`\`bash
# Retrieve secret from AWS Secrets Manager
aws secretsmanager get-secret-value \
  --secret-id prod/myapp/database \
  --query SecretString \
  --output text
\`\`\`

\`\`\`javascript
// In Node.js application (using AWS SDK)
const { SecretsManagerClient, GetSecretValueCommand } = require('@aws-sdk/client-secrets-manager');
const client = new SecretsManagerClient({ region: 'us-east-1' });
const response = await client.send(new GetSecretValueCommand({ SecretId: 'prod/myapp/database' }));
const secret = JSON.parse(response.SecretString);
const dbPassword = secret.password;
\`\`\``,
      },
    ],
  },
  {
    id: 15,
    icon: "⚡",
    title: "Scaling & Load Balancing",
    tag: "Advanced",
    level: 3,
    content: [
      {
        heading: "Auto Scaling in AWS",
        body: `Auto Scaling automatically adjusts the number of EC2 instances (or containers, or Lambda concurrency) based on actual demand.

**Auto Scaling Components**:
• **Launch Template** — Defines WHAT to launch (AMI, instance type, security groups, user data)
• **Auto Scaling Group (ASG)** — Manages the fleet of instances. Defines min/max/desired count.
• **Scaling Policies** — Rules that trigger scale-out or scale-in actions

**Scaling Policy Types**:

1. **Target Tracking** (Recommended) — "Keep average CPU at 60%". AWS automatically scales to maintain the target.

2. **Step Scaling** — Defined steps based on alarm severity:
   • CPU 70-80% — Add 1 instance
   • CPU 80-90% — Add 2 instances
   • CPU above 90% — Add 5 instances

3. **Scheduled Scaling** — Scale based on predictable patterns:
   • Every Monday 9am — Min 10 instances (workday starts)
   • Every Friday 7pm — Min 2 instances (weekend)

\`\`\`bash
# Create Auto Scaling Group
aws autoscaling create-auto-scaling-group \
  --auto-scaling-group-name prod-web-asg \
  --launch-template LaunchTemplateName=prod-web-lt,Version='$Latest' \
  --min-size 2 \
  --max-size 20 \
  --desired-capacity 4 \
  --vpc-zone-identifier "subnet-abc123,subnet-def456" \
  --target-group-arns arn:aws:elasticloadbalancing:...:targetgroup/web/abc123

# Create target tracking policy (keep CPU at 60%)
aws autoscaling put-scaling-policy \
  --auto-scaling-group-name prod-web-asg \
  --policy-name cpu-target-60 \
  --policy-type TargetTrackingScaling \
  --target-tracking-configuration '{
    "TargetValue": 60.0,
    "PredefinedMetricSpecification": {
      "PredefinedMetricType": "ASGAverageCPUUtilization"
    }
  }'
\`\`\``,
      },
      {
        heading: "AWS Load Balancers",
        body: `**Application Load Balancer (ALB)** — Layer 7 (HTTP/HTTPS):
• Routes based on URL path (/api to backend, /static to S3)
• Routes based on hostname (api.example.com vs app.example.com)
• Supports WebSockets
• Best for microservices, container-based apps
• Integrates with WAF, Cognito, ECS, EKS

**Network Load Balancer (NLB)** — Layer 4 (TCP/UDP):
• Handles millions of requests per second
• Ultra-low latency
• Static IP addresses (useful for whitelisting)
• Best for non-HTTP workloads (gaming, IoT, database proxies)

**Gateway Load Balancer (GWLB)** — Layer 3:
• Deploy and scale third-party virtual appliances (firewalls, intrusion detection)

\`\`\`bash
# Create ALB
aws elbv2 create-load-balancer \
  --name prod-alb \
  --type application \
  --subnets subnet-abc123 subnet-def456 \
  --security-groups sg-12345678

# Create Target Group
aws elbv2 create-target-group \
  --name prod-web-tg \
  --protocol HTTP \
  --port 3000 \
  --vpc-id vpc-12345678 \
  --health-check-path /health \
  --health-check-interval-seconds 30 \
  --healthy-threshold-count 2 \
  --unhealthy-threshold-count 3
\`\`\``,
      },
    ],
  },
  {
    id: 16,
    icon: "🏃",
    title: "Real DevOps Flow",
    tag: "Professional",
    level: 2,
    content: [
      {
        heading: "End-to-End DevOps Workflow",
        body: `Here's the complete flow of how code goes from developer to production in a mature DevOps organization:

**1. Developer pushes code** (9:00 AM):
\`\`\`bash
git checkout -b feature/PROJ-456-user-notifications
# write code...
git commit -m "feat: add push notifications for order status"
git push origin feature/PROJ-456-user-notifications
# Opens Pull Request on GitHub
\`\`\`

**2. CI pipeline triggers automatically** (9:02 AM):
• Code checkout done
• npm install done
• ESLint passes
• 287 unit tests pass
• npm run build done
• Trivy security scan — 0 critical vulnerabilities
• Docker image built and tagged
• SonarQube code quality check passed

**3. Code review** (9:30 AM - 10:00 AM):
• Two senior developers review the PR
• Leave comments, request minor changes
• Changes addressed, CI re-runs
• PR approved and merged to develop

**4. Automatic deploy to staging** (10:05 AM):
• Merged to develop — CD pipeline triggers
• Docker image pushed to ECR
• ECS service updated on staging cluster
• Integration tests run against staging (Cypress E2E)
• Slack notification: "PROJ-456 deployed to staging"

**5. QA Verification** (10:30 AM):
• QA engineer verifies feature on staging
• Marks Jira ticket as "QA Passed"

**6. Deploy to production** (11:00 AM):
• Create PR from develop to main
• Engineering manager approves
• Canary deploy: 5% traffic to new version
• Monitor error rate, latency for 10 minutes
• All metrics normal — 100% traffic to new version
• Jira ticket moved to "Done"

**7. Post-deploy monitoring** (11:10 AM):
• CloudWatch dashboards show normal metrics
• Zero spike in error rate
• P99 latency unchanged
• Feature flag enables notification for 10% of users
• Gradually roll out 10% to 50% to 100%`,
      },
    ],
  },
  {
    id: 17,
    icon: "✨",
    title: "DevOps Best Practices",
    tag: "Professional",
    level: 2,
    content: [
      {
        heading: "The Essential DevOps Best Practices",
        body: `**Infrastructure**:
• EVERYTHING in code — no manual console clicks. If you did it manually, do it again in Terraform.
• Use modules in Terraform for reusable infrastructure components
• Always use remote state (S3 + DynamoDB) for Terraform
• Tag ALL AWS resources: Environment, Project, Owner, CostCenter
• Use AWS Organizations for multi-account strategy (dev account, staging account, prod account)

**CI/CD**:
• Never push directly to main/master. Always use PRs.
• Require at least 1-2 approvals before merging
• Keep pipeline fast — over 10 minutes kills developer productivity
• Fail fast — put fastest checks first (lint, unit tests) before slow ones (integration tests)
• Use semantic versioning (v1.2.3) for releases
• Pin dependency versions (package-lock.json, Pipfile.lock)

**Containers & Kubernetes**:
• Use multi-stage Docker builds — final images should be as small as possible
• Scan images for vulnerabilities before pushing to registry
• Set resource requests and limits on every container
• Use namespaces to separate environments (dev, staging, prod)
• Use Helm charts for reusable Kubernetes deployments
• Store sensitive data in Kubernetes Secrets (or better, AWS Secrets Manager with External Secrets Operator)

**Security**:
• Enable MFA on all human AWS accounts. No exceptions.
• Use IAM roles for EC2, Lambda, ECS — never access keys
• Enable CloudTrail in ALL regions to log every API call
• Enable GuardDuty to detect threats
• Review IAM policies quarterly — remove unused permissions
• Use AWS Config to track resource configuration changes

**Monitoring**:
• "You build it, you run it" — developers own production health
• Set up dashboards BEFORE going to production, not after
• Define SLOs and alert on SLO breach, not just on resource metrics
• Alert on symptoms (error rate, latency), not just causes (CPU high)
• Create runbooks for every alert — what to do when it fires
• Conduct post-mortems after every incident — blameless, focus on systems

**Cost Optimization**:
• Use Spot instances for non-critical batch workloads (70-90% savings)
• Right-size instances — use AWS Compute Optimizer recommendations
• Set up AWS Cost Explorer and billing alerts
• Delete unused resources (orphaned EBS volumes, old snapshots, unused EIPs)
• Use S3 Intelligent-Tiering for unpredictable access patterns`,
      },
    ],
  },

  {
    id: 18,
    icon: "🛠️",
    title: "Mini Projects",
    tag: "Hands-On",
    level: 2,
    content: [
      {
        heading: "Project 1: Complete CI/CD Pipeline with GitHub Actions",
        body: `Build a full CI/CD pipeline for a Node.js API.

\`\`\`yaml
name: Full CI/CD

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

env:
  AWS_REGION: us-east-1
  ECR_REPOSITORY: myapp
  ECS_CLUSTER: prod
  ECS_SERVICE: myapp-service

jobs:
  ci:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --coverage
      - run: npm run build

  build-and-push:
    needs: ci
    runs-on: ubuntu-latest
    if: github.event_name == 'push'
    outputs:
      image: \${{ steps.build-image.outputs.image }}
    steps:
      - uses: actions/checkout@v4
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: \${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: \${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: \${{ env.AWS_REGION }}

      - name: Login to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v2

      - name: Build, tag, and push image
        id: build-image
        env:
          ECR_REGISTRY: \${{ steps.login-ecr.outputs.registry }}
          IMAGE_TAG: \${{ github.sha }}
        run: |
          docker build -t $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG .
          docker push $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG
          echo "image=$ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG" >> $GITHUB_OUTPUT

  deploy:
    needs: build-and-push
    runs-on: ubuntu-latest
    steps:
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v4
        with:
          aws-access-key-id: \${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: \${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: \${{ env.AWS_REGION }}

      - name: Deploy to ECS
        run: |
          aws ecs update-service \
            --cluster $ECS_CLUSTER \
            --service $ECS_SERVICE \
            --force-new-deployment \
            --region $AWS_REGION
          
          aws ecs wait services-stable \
            --cluster $ECS_CLUSTER \
            --services $ECS_SERVICE
\`\`\``,
      },

      {
        heading: "Project 2: Dockerized Full-Stack App",
        body: `Containerize a React + Node.js + MongoDB application.

\`\`\`dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine AS production
RUN addgroup -S app && adduser -S app -G app
WORKDIR /app
COPY --from=builder --chown=app:app /app/dist ./dist
COPY --from=builder --chown=app:app /app/node_modules ./node_modules
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s CMD curl -f http://localhost:3000/health || exit 1
CMD ["node", "dist/index.js"]
\`\`\`

\`\`\`yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports: ["3001:80"]
    depends_on: [api]
    
  api:
    build: ./backend
    ports: ["3000:3000"]
    environment:
      - MONGO_URI=mongodb://mongo:27017/myapp
      - JWT_SECRET=\${JWT_SECRET}
    depends_on: [mongo, redis]
    
  mongo:
    image: mongo:7.0
    volumes: [mongo_data:/data/db]
    
  redis:
    image: redis:7-alpine
    volumes: [redis_data:/data]
    
  nginx:
    image: nginx:alpine
    ports: ["80:80", "443:443"]
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf
    depends_on: [frontend, api]

volumes:
  mongo_data:
  redis_data:
\`\`\`

\`\`\`bash
docker-compose up -d --build
docker-compose ps
docker-compose logs -f api
docker-compose exec api npm run migrate
\`\`\``,
      },

      {
        heading: "Project 3: Deploy to AWS with Terraform",
        body: `Deploy a complete production infrastructure on AWS.

\`\`\`hcl
resource "aws_ecs_cluster" "main" {
  name = "\${var.environment}-cluster"
}

resource "aws_ecs_task_definition" "api" {
  family = "\${var.environment}-api"
  cpu    = "256"
  memory = "512"
}
\`\`\`

\`\`\`bash
terraform init
terraform workspace new prod
terraform plan -var-file="environments/prod.tfvars"
terraform apply -var-file="environments/prod.tfvars" -auto-approve
\`\`\``,
      },

      {
        heading: "Project 4: Terraform Module for Reusable Infrastructure",
        body: `Build a reusable Terraform module for deploying microservices.

\`\`\`hcl
variable "service_name" { type = string }

resource "aws_ecr_repository" "this" {
  name = var.service_name
}

output "ecr_url" { value = aws_ecr_repository.this.repository_url }
\`\`\`

\`\`\`hcl
module "auth_service" {
  source       = "./modules/microservice"
  service_name = "auth-service"
}
\`\`\``,
      },
    ],
  },
];

const CodeBlock = ({ children }) => (
  <pre className="bg-black border border-gray-700/50 rounded-xl p-5 my-4 overflow-x-auto text-xs font-mono text-green-300 leading-relaxed whitespace-pre-wrap shadow-inner">
    <code>{children}</code>
  </pre>
);

const Note = ({ children, type = "tip" }) => {
  const styles = {
    tip: {
      bg: "bg-sky-950/50",
      border: "border-sky-600/30",
      text: "text-sky-200",
      icon: "💡",
    },
    warning: {
      bg: "bg-amber-950/50",
      border: "border-amber-600/30",
      text: "text-amber-200",
      icon: "⚠️",
    },
    critical: {
      bg: "bg-red-950/50",
      border: "border-red-600/30",
      text: "text-red-200",
      icon: "🚨",
    },
  };
  const s = styles[type];
  return (
    <div
      className={`flex gap-3 ${s.bg} border ${s.border} rounded-xl p-4 my-3`}
    >
      <span className="text-lg flex-shrink-0">{s.icon}</span>
      <p className={`${s.text} text-sm leading-relaxed`}>{children}</p>
    </div>
  );
};

const levelColors = {
  1: {
    bg: "bg-emerald-900/40",
    text: "text-emerald-300",
    border: "border-emerald-700/50",
    dot: "bg-emerald-400",
  },
  2: {
    bg: "bg-sky-900/40",
    text: "text-sky-300",
    border: "border-sky-700/50",
    dot: "bg-sky-400",
  },
  3: {
    bg: "bg-violet-900/40",
    text: "text-violet-300",
    border: "border-violet-700/50",
    dot: "bg-violet-400",
  },
};

const tagColors = {
  Beginner: "bg-emerald-900/40 text-emerald-300 border-emerald-700/50",
  Essential: "bg-lime-900/40 text-lime-300 border-lime-700/50",
  "Core DevOps": "bg-sky-900/40 text-sky-300 border-sky-700/50",
  Advanced: "bg-violet-900/40 text-violet-300 border-violet-700/50",
  Cloud: "bg-blue-900/40 text-blue-300 border-blue-700/50",
  Critical: "bg-rose-900/40 text-rose-300 border-rose-700/50",
  Professional: "bg-indigo-900/40 text-indigo-300 border-indigo-700/50",
  "Hands-On": "bg-amber-900/40 text-amber-300 border-amber-700/50",
};

const levelLabels = { 1: "Beginner", 2: "Intermediate", 3: "Advanced" };

function processInline(str) {
  const boldParts = str.split(/(\*\*[^*]+\*\*)/g);
  return boldParts.map((part, j) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={j} className="text-white font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    const codeParts = part.split(/(`[^`]+`)/g);
    return codeParts.map((cp, k) => {
      if (cp.startsWith("`") && cp.endsWith("`")) {
        return (
          <code
            key={k}
            className="bg-gray-800 text-green-300 px-1.5 py-0.5 rounded text-xs font-mono"
          >
            {cp.slice(1, -1)}
          </code>
        );
      }
      return cp;
    });
  });
}

function renderLine(line, key) {
  if (!line.trim()) return <br key={key} />;
  if (line.trim() === "---")
    return <hr key={key} className="border-gray-700/50 my-4" />;
  if (line.startsWith("• ") || line.startsWith("- ")) {
    return (
      <div key={key} className="flex gap-2 my-0.5">
        <span className="text-sky-400 mt-1 flex-shrink-0 text-xs">▸</span>
        <span className="text-gray-300 text-sm leading-relaxed">
          {processInline(line.slice(2))}
        </span>
      </div>
    );
  }
  if (/^\d+\. /.test(line)) {
    const m = line.match(/^(\d+)\. (.+)/);
    if (m) {
      return (
        <div key={key} className="flex gap-2 my-0.5">
          <span className="text-sky-400 font-bold text-sm min-w-[20px]">
            {m[1]}.
          </span>
          <span className="text-gray-300 text-sm leading-relaxed">
            {processInline(m[2])}
          </span>
        </div>
      );
    }
  }
  if (line.startsWith("|")) {
    return (
      <div
        key={key}
        className="text-xs text-gray-400 font-mono border-b border-gray-800 py-0.5 overflow-x-auto"
      >
        {line}
      </div>
    );
  }
  return (
    <p key={key} className="text-gray-300 text-sm leading-relaxed my-1">
      {processInline(line)}
    </p>
  );
}

function renderContent(text) {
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
      blocks.push(
        <CodeBlock key={`code-${i}`}>{codeLines.join("\n")}</CodeBlock>,
      );
      i++;
      continue;
    }
    if (line.includes("⚠️")) {
      blocks.push(
        <Note key={i} type="warning">
          {line
            .replace(/⚠️\s*\*\*[^*]+\*\*\s*—?\s*/, "")
            .replace(/⚠️/, "")
            .trim()}
        </Note>,
      );
      i++;
      continue;
    }
    if (line.includes("💡")) {
      blocks.push(
        <Note key={i} type="tip">
          {line
            .replace(/💡\s*\*\*[^*]+\*\*\s*—?\s*/, "")
            .replace(/💡/, "")
            .trim()}
        </Note>,
      );
      i++;
      continue;
    }
    if (line.includes("🚨")) {
      blocks.push(
        <Note key={i} type="critical">
          {line.replace(/🚨/, "").trim()}
        </Note>,
      );
      i++;
      continue;
    }
    blocks.push(<div key={i}>{renderLine(line, i)}</div>);
    i++;
  }
  return blocks;
}

export default function DevopsAws() {
  const [openSections, setOpenSections] = useState({ 1: true });
  const [activeSection, setActiveSection] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState(0);
  const sectionRefs = useRef({});
  const mainRef = useRef(null);

  const toggle = (id) => {
    setOpenSections((p) => ({ ...p, [id]: !p[id] }));
    setActiveSection(id);
  };

  const scrollTo = (id) => {
    sectionRefs.current[id]?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setOpenSections((p) => ({ ...p, [id]: true }));
    setActiveSection(id);
    setSidebarOpen(false);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(parseInt(e.target.dataset.id));
        });
      },
      { threshold: 0.15 },
    );
    Object.values(sectionRefs.current).forEach((el) => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const visible = sections.filter((s) => {
    const matchSearch =
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.tag.toLowerCase().includes(search.toLowerCase());
    const matchLevel = levelFilter === 0 || s.level === levelFilter;
    return matchSearch && matchLevel;
  });

  return (
    <div
      className="min-h-screen bg-gray-950 text-gray-100"
      style={{ fontFamily: "'Menlo', 'Monaco', 'Consolas', monospace" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-xl border-b border-gray-800/60">
        <div className="max-w-8xl mx-auto px-4 py-3 flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg bg-gray-800 hover:bg-gray-700"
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
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-violet-600 flex items-center justify-center text-sm font-bold">
              ⎈
            </div>
            <div>
              <h1 className="text-sm font-bold text-white">
                DevOps + AWS Master Course
              </h1>
              <p className="text-xs text-gray-500 hidden sm:block">
                0 to Pro · {sections.length} Modules
              </p>
            </div>
          </div>
          <div className="flex-1 flex gap-2 min-w-0">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search modules..."
              className="flex-1 bg-gray-800/80 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-sky-500 hidden sm:block"
            />
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(Number(e.target.value))}
              className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-300 focus:outline-none hidden sm:block"
            >
              <option value={0}>All Levels</option>
              <option value={1}>Beginner</option>
              <option value={2}>Intermediate</option>
              <option value={3}>Advanced</option>
            </select>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            {[1, 2, 3].map((l) => (
              <span
                key={l}
                className={`hidden md:flex items-center gap-1 text-xs px-2 py-1 rounded-full border ${levelColors[l].bg} ${levelColors[l].text} ${levelColors[l].border}`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${levelColors[l].dot}`}
                />
                {levelLabels[l]}
              </span>
            ))}
          </div>
        </div>
      </header>

      <div className="flex max-w-8xl mx-auto">
        {/* Sidebar */}
        <aside
          className={`fixed lg:sticky top-[57px] left-0 h-[calc(100vh-57px)] w-64 bg-gray-900/95 border-r border-gray-800/60 overflow-y-auto z-40 transition-transform duration-300 flex-shrink-0 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
        >
          <div className="p-3">
            <div className="space-y-1">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className="w-full sm:hidden bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-300 placeholder-gray-600 focus:outline-none mb-2"
              />
              <p className="text-xs text-gray-600 uppercase tracking-widest px-2 pb-1">
                Modules
              </p>
              {sections.map((s) => {
                const lc = levelColors[s.level];
                const isActive = activeSection === s.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => scrollTo(s.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 transition-all text-xs group ${
                      isActive
                        ? `${lc.bg} ${lc.text} border ${lc.border}`
                        : "text-gray-500 hover:text-gray-300 hover:bg-gray-800/60"
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isActive ? lc.dot : "bg-gray-700"}`}
                    />
                    <span className="text-base flex-shrink-0">{s.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="truncate font-medium">{s.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/70 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main */}
        <main ref={mainRef} className="flex-1 min-w-0 p-4 lg:p-6 space-y-3">
          {/* Hero */}
          <div className="rounded-2xl overflow-hidden relative mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-sky-950/30 to-violet-950/30" />
            <div
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                backgroundSize: "30px 30px",
              }}
            />
            <div className="relative p-6 lg:p-10">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-violet-600 flex items-center justify-center text-3xl flex-shrink-0 shadow-lg">
                  ⎈
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-sky-400 bg-sky-900/50 border border-sky-700/50 px-2 py-0.5 rounded-full">
                      3-4 Month Program
                    </span>
                    <span className="text-xs text-violet-400 bg-violet-900/50 border border-violet-700/50 px-2 py-0.5 rounded-full">
                      Industry Level
                    </span>
                  </div>
                  <h2 className="text-xl lg:text-3xl font-bold text-white mb-2">
                    DevOps + AWS Master Course
                    <span className="text-sky-400"> — Zero to Pro</span>
                  </h2>
                  <p className="text-gray-400 text-sm max-w-2xl leading-relaxed">
                    The complete, no-nonsense guide to becoming a DevOps
                    engineer. Linux, Git, Docker, Kubernetes, CI/CD pipelines,
                    Terraform, AWS, monitoring, security, and real-world
                    projects — all in one place.
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {[
                      "Linux",
                      "Docker",
                      "K8s",
                      "CI/CD",
                      "AWS",
                      "Terraform",
                      "Jenkins",
                      "Prometheus",
                    ].map((t) => (
                      <span
                        key={t}
                        className="text-xs font-mono bg-gray-800/80 text-gray-300 border border-gray-700 px-2 py-0.5 rounded"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
                {[
                  { label: "Modules", value: "18" },
                  { label: "Beginner Topics", value: "5" },
                  { label: "Intermediate", value: "9" },
                  { label: "Advanced", value: "4" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="bg-gray-800/50 border border-gray-700/50 rounded-xl p-3 text-center"
                  >
                    <div className="text-2xl font-bold text-white">
                      {s.value}
                    </div>
                    <div className="text-xs text-gray-500">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sections */}
          {visible.map((section) => {
            const lc = levelColors[section.level];
            const isOpen = openSections[section.id];
            return (
              <div
                key={section.id}
                ref={(el) => (sectionRefs.current[section.id] = el)}
                data-id={section.id}
                className="rounded-xl border border-gray-800/60 bg-gray-900/40 overflow-hidden"
              >
                <button
                  onClick={() => toggle(section.id)}
                  className="w-full px-4 py-3.5 flex items-center gap-3 hover:bg-gray-800/30 transition-colors text-left"
                >
                  <div className="w-9 h-9 rounded-xl bg-gray-800/80 flex items-center justify-center text-lg flex-shrink-0">
                    {section.icon}
                  </div>
                  <div className="flex-1 min-w-0 flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-gray-600 font-mono">
                      #{String(section.id).padStart(2, "0")}
                    </span>
                    <span className="text-white font-semibold text-sm">
                      {section.title}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border ${
                        tagColors[section.tag] ||
                        "bg-gray-800 text-gray-400 border-gray-700"
                      }`}
                    >
                      {section.tag}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border hidden sm:inline-flex items-center gap-1 ${lc.bg} ${lc.text} ${lc.border}`}
                    >
                      <span className={`w-1 h-1 rounded-full ${lc.dot}`} />
                      {levelLabels[section.level]}
                    </span>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full bg-gray-800 flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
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

                {isOpen && (
                  <div className="px-4 pb-6 border-t border-gray-800/60">
                    {section.content.map((block, bi) => (
                      <div key={bi} className="mt-5">
                        <h3 className="flex items-center gap-2 text-white font-bold text-sm mb-3">
                          <span
                            className={`w-1 h-5 rounded-full flex-shrink-0 ${lc.dot}`}
                          />
                          {block.heading}
                        </h3>
                        <div className="pl-3 space-y-0.5">
                          {renderContent(block.body)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {visible.length === 0 && (
            <div className="text-center py-20 text-gray-600">
              <div className="text-5xl mb-4">🔍</div>
              <p>No modules found for "{search}"</p>
              <button
                onClick={() => {
                  setSearch("");
                  setLevelFilter(0);
                }}
                className="mt-2 text-sky-400 hover:text-sky-300 text-sm underline"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Footer */}
          <div className="mt-10 rounded-2xl border border-gray-800/60 bg-gradient-to-br from-gray-900 to-sky-950/20 p-6 text-center">
            <div className="text-4xl mb-3">🎓</div>
            <h3 className="text-white font-bold text-lg mb-2">
              Course Complete — Now Build
            </h3>
            <p className="text-gray-500 text-sm max-w-xl mx-auto">
              You have the knowledge. The difference between a DevOps engineer
              and someone who just read about DevOps is PRACTICE. Deploy a real
              app on AWS, set up a real CI/CD pipeline, write real Terraform
              code today.
            </p>
            <div className="flex justify-center flex-wrap gap-2 mt-4">
              {[
                "Deploy to AWS",
                "Automate Everything",
                "Monitor in Production",
                "Infrastructure as Code",
                "Shift Left Security",
              ].map((tip) => (
                <span
                  key={tip}
                  className="text-xs font-mono bg-sky-900/30 text-sky-400 border border-sky-700/30 px-3 py-1 rounded-full"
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
