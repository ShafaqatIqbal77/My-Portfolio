export const projects = [
  {
    id: 7,
    title: "End-to-End MERN Stack Deployment & Monitoring on Kubernetes",
    category: "DevOps",
    visual: "kubernetes-monitoring",
    status: "Hands-on Deployment & Monitoring",
    description:
      "Containerized a MERN application and deployed it to Kubernetes on AWS EC2 with GitOps-based synchronization and Prometheus/Grafana monitoring for cluster resource usage.",
    tech: [
      "AWS EC2",
      "Ubuntu Linux",
      "Docker",
      "Kubernetes",
      "Git & GitHub",
      "Argo CD",
      "Helm",
      "Prometheus",
      "Grafana",
      "PromQL",
      "GitHub Actions (Explored)",
    ],
    highlights: [
      "Containerized MERN application components with Docker and deployed them on Kubernetes using Deployments and Services.",
      "Configured replica management and Persistent Volume Claims (PVCs) for MongoDB storage.",
      "Version-controlled Kubernetes manifests in GitHub and used Argo CD for GitOps synchronization; resolved merge conflicts and OutOfSync states.",
      "Installed the monitoring stack with Helm, configured Prometheus and Grafana for Kubernetes CPU and memory utilization, and analyzed pod metrics with PromQL.",
    ],
    explored: [
      "Explored GitHub Actions workflows for CI/CD automation.",
      "Explored Grafana alerting for high incoming network traffic.",
    ],
    workflow: [
      {
        title: "Cloud & cluster",
        detail: "Prepared an AWS EC2 Ubuntu Linux environment and Kubernetes cluster.",
      },
      {
        title: "Containerized application",
        detail: "Packaged MERN components with Docker; deployed workloads with Kubernetes Deployments, Services, replicas, and MongoDB PVC storage.",
      },
      {
        title: "GitOps delivery",
        detail: "Managed manifests in GitHub and connected Argo CD to synchronize cluster state from the repository.",
      },
      {
        title: "Monitoring",
        detail: "Installed Prometheus and Grafana with Helm, then queried pod-level CPU and memory metrics with PromQL.",
      },
    ],
    learnings: [
      "Kubernetes storage: connected MongoDB workloads to persistent storage through Persistent Volume Claims.",
      "GitOps troubleshooting: resolved manifest merge conflicts and investigated Argo CD OutOfSync states.",
      "Observability: used PromQL to inspect pod-level resource metrics in a Prometheus and Grafana monitoring setup.",
    ],
    screenshots: [],
    hideUnprovidedLinks: true,
  },
  {
    id: 6,
    title: "CI/CD Pipeline for Portfolio on Kubernetes",
    category: "DevOps",
    visual: "docker",
    description:
      "Containerized a React (Vite) portfolio with a multi-stage Docker build and deployed it on a two-node kubeadm cluster on AWS EC2. A GitHub Actions workflow builds the image, pushes it to Docker Hub and rolls out the update on every push to main.",
    tech: ["Docker", "Kubernetes", "GitHub Actions", "AWS EC2", "Nginx", "Linux"],
    github: "https://github.com/ShafaqatIqbal77/My-Portfolio",
  },
  {
    id: 1,
    featured: true,
    title: "Laravel Jobs Portal on AWS EC2",
    category: "DevOps",
    status: "[PLACEHOLDER: LIVE or IN PROGRESS]",
    region: "ap-southeast-2",
    description:
      "Deployed an existing Laravel 9 jobs-portal application manually from scratch over SSH onto an AWS EC2 Ubuntu 26.04 LTS instance in ap-southeast-2 with Nginx, PHP-FPM 8.2, and MySQL 8.4.",
    tech: [
      "AWS EC2",
      "Ubuntu 26.04 LTS",
      "Nginx",
      "PHP-FPM 8.2",
      "MySQL 8.4",
      "Laravel 9",
      "Composer",
      "Git",
    ],
    github: "[PLACEHOLDER: REPO LINK]",
    // Live link omitted unless public
    caseStudy: {
      summary:
        "Manual, end-to-end production-style deployment of an existing Laravel 9 jobs portal onto a fresh AWS EC2 instance running Ubuntu 26.04 LTS in ap-southeast-2. Provisioned the LEMP stack over SSH, resolved PHP 8.5 vs. Laravel 9 version incompatibility via packages.sury.org, locked down MySQL with a dedicated least-privilege user, and fixed real Composer, Carbon, permission, and Nginx socket errors from server logs.",
      facts: [
        "Deployed an existing Laravel 9 jobs-portal app on an AWS EC2 instance in ap-southeast-2 running Ubuntu 26.04 LTS, manually from scratch over SSH.",
        "Stack: Nginx, PHP-FPM 8.2, MySQL 8.4, Composer, Git.",
        "Ubuntu 26.04 ships only PHP 8.5, whereas Laravel 9 supports up to PHP 8.2, so the packages.sury.org repository was added to install PHP 8.2 and required extensions.",
        "Created a dedicated MySQL database and least-privilege user instead of using root; configured credentials via .env.",
        "Moved the app to /var/www and set ownership to www-data with 775 permissions on storage and bootstrap/cache.",
        "Wrote an Nginx server block pointing to /public with try_files and PHP-FPM socket, and removed the default site that conflicted on port 80.",
        "Opened only ports 22, 80, and 443 via the EC2 Security Group.",
        "Used git clone for deployment so future updates can be pulled cleanly.",
      ],
      timeline: [
        {
          step: 1,
          title: "Launch EC2 Instance",
          detail:
            "Provisioned an Ubuntu 26.04 LTS instance in ap-southeast-2 and configured the Security Group to allow only SSH (22), HTTP (80), and HTTPS (443).",
        },
        {
          step: 2,
          title: "Install Stack & PHP 8.2",
          detail:
            "Ubuntu 26.04 defaults to PHP 8.5, which exceeds Laravel 9's max supported PHP 8.2. Added packages.sury.org and installed PHP 8.2, PHP-FPM 8.2, required PHP extensions, Nginx, MySQL 8.4, Composer, and Git.",
          snippetLang: "bash",
          snippet: `sudo apt update && sudo apt install -y nginx mysql-server git composer\n# Added packages.sury.org repo for PHP 8.2\nsudo apt install -y php8.2 php8.2-fpm php8.2-mysql php8.2-mbstring php8.2-xml php8.2-curl php8.2-zip`,
        },
        {
          step: 3,
          title: "Configure MySQL Database",
          detail:
            "Avoided using MySQL root in the application by creating a dedicated database and a least-privilege application user.",
          snippetLang: "sql",
          snippet: `CREATE DATABASE jobs_portal;\nCREATE USER '<db_user>'@'localhost' IDENTIFIED BY '<strong_password>';\nGRANT ALL PRIVILEGES ON jobs_portal.* TO '<db_user>'@'localhost';\nFLUSH PRIVILEGES;`,
        },
        {
          step: 4,
          title: "Clone & Configure Application",
          detail:
            "Cloned the repository into /var/www so updates can be pulled via Git, updated locked PHP dependencies incompatible with 8.2, and configured .env with database credentials.",
          snippetLang: "bash",
          snippet: `cd /var/www && sudo git clone <repo-url> jobs-portal\ncd /var/www/jobs-portal\ncomposer update nette/schema nette/utils phpspec/prophecy nesbot/carbon\ncomposer install --no-dev --optimize-autoloader`,
        },
        {
          step: 5,
          title: "Set Ownership & Permissions",
          detail:
            "Assigned /var/www/jobs-portal ownership to www-data, applied 775 permissions on storage and bootstrap/cache, and ran artisan commands as www-data.",
          snippetLang: "bash",
          snippet: `sudo chown -R www-data:www-data /var/www/jobs-portal\nsudo chmod -R 775 /var/www/jobs-portal/storage /var/www/jobs-portal/bootstrap/cache\nsudo -u www-data php artisan migrate`,
        },
        {
          step: 6,
          title: "Configure Nginx Virtual Host",
          detail:
            "Created an Nginx server block pointing document root to /public with try_files and the php8.2-fpm.sock FastCGI socket, and removed the conflicting default site on port 80.",
          snippetLang: "nginx",
          snippet: `server {\n    listen 80;\n    server_name _;\n    root /var/www/jobs-portal/public;\n    index index.php;\n\n    location / {\n        try_files $uri $uri/ /index.php?$query_string;\n    }\n\n    location ~ \\.php$ {\n        include snippets/fastcgi-php.conf;\n        fastcgi_pass unix:/run/php/php8.2-fpm.sock;\n    }\n}`,
        },
        {
          step: 7,
          title: "Verify Deployment",
          detail:
            "Validated Nginx configuration syntax, reloaded Nginx and PHP-FPM 8.2, verified database queries and Laravel routes, and inspected Nginx/Laravel logs to confirm zero runtime errors.",
          snippetLang: "bash",
          snippet: `sudo rm -f /etc/nginx/sites-enabled/default\nsudo nginx -t && sudo systemctl reload nginx\nsudo systemctl status php8.2-fpm nginx mysql`,
        },
      ],
      troubleshooting: [
        {
          id: "php-repo",
          problem: '"Unable to locate package php8.3-*"',
          rootCause:
            "Ubuntu 26.04 LTS ships only PHP 8.5 in its default repositories and has no PHP 8.3 packages, while Laravel 9 supports up to PHP 8.2.",
          fix: "Added the packages.sury.org repository and installed PHP 8.2 along with PHP-FPM 8.2 and the required extensions.",
          snippetLang: "bash",
          snippet: `# After adding packages.sury.org repository\nsudo apt update\nsudo apt install -y php8.2 php8.2-fpm php8.2-mysql php8.2-mbstring php8.2-xml php8.2-curl php8.2-zip`,
        },
        {
          id: "composer-lock",
          problem: "composer install failed on lock file",
          rootCause:
            "Old locked packages (nette/schema, nette/utils, phpspec/prophecy) in composer.lock only supported PHP versions below 8.2.",
          fix: "Updated only the incompatible packages selectively with composer update <package>, then ran composer install.",
          snippetLang: "bash",
          snippet: `composer update nette/schema nette/utils phpspec/prophecy\ncomposer install --no-dev --optimize-autoloader`,
        },
        {
          id: "carbon-typeerror",
          problem: "HTTP 500: Carbon::setLastErrors() TypeError",
          rootCause:
            "The locked version of nesbot/carbon was incompatible with PHP 8.2's stricter DateTime::getLastErrors() return types.",
          fix: "Updated nesbot/carbon to version 2.73.0.",
          snippetLang: "bash",
          snippet: `composer require nesbot/carbon:2.73.0 --with-all-dependencies`,
        },
        {
          id: "mysql-access-denied",
          problem: 'HTTP 500: "Access denied for user root"',
          rootCause:
            "The application .env file was still configured to connect as the MySQL root user.",
          fix: "Created a dedicated MySQL database and least-privilege user, then updated DB_USERNAME and DB_PASSWORD in .env.",
          snippetLang: "env",
          snippet: `DB_CONNECTION=mysql\nDB_HOST=127.0.0.1\nDB_PORT=3306\nDB_DATABASE=jobs_portal\nDB_USERNAME=<db_user>\nDB_PASSWORD=<strong_password>`,
        },
        {
          id: "laravel-log-permission",
          problem: '"Permission denied" writing laravel.log',
          rootCause:
            "The storage directory was not writable by the Nginx/PHP-FPM web user (www-data).",
          fix: "Changed ownership to www-data, set 775 permissions on storage and bootstrap/cache, and ran artisan commands as www-data.",
          snippetLang: "bash",
          snippet: `sudo chown -R www-data:www-data /var/www/jobs-portal\nsudo chmod -R 775 /var/www/jobs-portal/storage /var/www/jobs-portal/bootstrap/cache\nsudo -u www-data php artisan config:clear`,
        },
        {
          id: "nginx-socket-conflict",
          problem: 'Nginx "conflicting server name" and PHP-FPM socket mismatch',
          rootCause:
            "The default Nginx site remained enabled on port 80 and the FastCGI config pointed at a php8.3 socket instead of php8.2.",
          fix: "Removed the default site from sites-enabled and updated fastcgi_pass to unix:/run/php/php8.2-fpm.sock.",
          snippetLang: "nginx",
          snippet: `# Remove conflicting default site:\n# sudo rm /etc/nginx/sites-enabled/default\n\nlocation ~ \\.php$ {\n    include snippets/fastcgi-php.conf;\n    fastcgi_pass unix:/run/php/php8.2-fpm.sock;\n}`,
        },
      ],
      learned: [
        {
          title: "Read logs first",
          detail:
            "Checking Nginx error logs and storage/logs/laravel.log immediately isolated PHP package, database auth, and permission issues instead of guessing.",
        },
        {
          title: "Match PHP version to framework",
          detail:
            "Ubuntu 26.04's default PHP 8.5 exceeded Laravel 9's supported ceiling (8.2), requiring packages.sury.org and targeted lock-file updates.",
        },
        {
          title: "Apply least privilege",
          detail:
            "Using a dedicated MySQL user scoped to the app database and running web/artisan processes as www-data keeps root credentials out of the app.",
        },
      ],
      plannedNext: [
        "HTTPS with Certbot and a domain",
        "Automated deploy script",
        "GitHub Actions CI/CD",
        "Scheduled database backups to S3",
        "Dockerizing the app",
      ],
    },
  },
  {
    id: 2,
    title: "AWS ALB Lab",
    category: "DevOps",
    status: "Completed (Lab)",
    region: "ap-southeast-2",
    description:
      "Deployed two EC2 instances behind an Application Load Balancer in ap-southeast-2 with target group health checks and separate security groups for the ALB and web servers.",
    tech: [
      "AWS EC2",
      "Application Load Balancer",
      "Target Groups",
      "Security Groups",
    ],
    github: "[PLACEHOLDER: REPO LINK]",
    highlights: [
      "Provisioned two EC2 instances in ap-southeast-2 behind an Application Load Balancer.",
      "Configured Target Group health checks to route traffic only to healthy instances.",
      "Separated network access using distinct Security Groups for the ALB and backend web servers.",
    ],
  },
  {
    id: 3,
    title: "EC2 Security Hardening & Static Hosting",
    category: "DevOps",
    status: "Completed (Lab)",
    description:
      "Hardened an AWS EC2 Ubuntu instance by enforcing IMDSv2, allocating an Elastic IP, and hosting a static portfolio with Nginx.",
    tech: ["AWS EC2", "IMDSv2", "Elastic IP", "Nginx", "Ubuntu"],
    github: "[PLACEHOLDER: REPO LINK]",
    highlights: [
      "Enforced IMDSv2 on the EC2 instance metadata service.",
      "Allocated and associated a static Elastic IP.",
      "Hosted a static portfolio site with Nginx on Ubuntu.",
    ],
    plannedNext: [
      "SSH restriction to trusted IP ranges",
      "Least-privilege IAM role attachment",
      "Automated EBS snapshots",
    ],
  },
  {
    id: 4,
    title: "AWS S3 Bucket Management & Cloud Storage",
    category: "DevOps",
    visual: "storage",
    status: "Cloud Storage",
    description:
      "Configured Amazon S3 buckets for cloud storage, file management, secure object access, and data backup.",
    tech: ["Amazon Web Services (AWS)", "Amazon S3", "AWS IAM", "Cloud Storage"],
    github: "[PLACEHOLDER: REPO LINK]",
    highlights: [
      "Created and configured S3 buckets.",
      "Uploaded and managed files (objects).",
      "Explored bucket permissions and access control.",
      "Learned S3 versioning.",
      "Explored lifecycle management.",
      "Practiced secure cloud storage management.",
    ],
  },
  {
    id: 5,
    title: "Dockerized Web Application",
    category: "DevOps",
    visual: "docker",
    description:
      "Containerized a web application with Docker, created custom images from Dockerfiles, and managed containers, port mapping, and Docker networking.",
    tech: ["Docker", "Dockerfile", "Nginx", "Node.js", "Linux"],
    github: "[PLACEHOLDER: REPO LINK]",
    highlights: [
      "Containerized a web application using Docker.",
      "Created custom Docker images using Dockerfiles.",
      "Managed containers, port mapping, and Docker networking.",
    ],
  },
];
