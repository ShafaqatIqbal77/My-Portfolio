# My Portfolio

My personal portfolio website, built with React, Vite and Tailwind CSS, containerized with Docker and deployed to Kubernetes on AWS EC2 using GitHub Actions.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS
- **Containerization:** Docker (multi-stage build), Nginx
- **Registry:** Docker Hub
- **Orchestration:** Kubernetes (kubeadm)
- **Cloud:** AWS EC2
- **CI/CD:** GitHub Actions

## Architecture

```mermaid
flowchart LR
    Dev["git push to main"] --> GHA["GitHub Actions"]
    GHA -->|"build and push"| DH["Docker Hub"]
    GHA -->|"SSH: kubectl set image"| CP["Control plane node"]
    CP --> Pods["Worker node: 2 portfolio pods"]
    DH -.->|"image pull"| Pods
    User["Browser"] -->|"NodePort 30080"| Pods
```

## CI/CD Pipeline

Every push to `main`:

1. Checks out the code
2. Logs in to Docker Hub
3. Builds the image, tagged with the commit SHA
4. Pushes it to `shafaqatiqbal/portfolio`
5. Connects to the control plane node over SSH
6. Updates the Deployment with a rolling update

### Required GitHub Secrets

| Secret | Purpose |
|---|---|
| `DOCKERHUB_TOKEN` | Docker Hub access token |
| `SSH_KEY` | Private deploy key |
| `MASTER_IP` | Public IP of the control plane node |

> The Kubernetes manifest (`portfolio.yaml`) is stored on the control plane node, not in this repository.

## Run Locally

With npm:

```bash
git clone https://github.com/ShafaqatIqbal77/My-Portfolio.git
cd My-Portfolio
npm install
npm run dev
```

With Docker:

```bash
docker build -t portfolio:local .
docker run --rm -p 8080:80 portfolio:local
```

Then open `http://localhost:8080`.

## What I Learned

- Writing a multi-stage Dockerfile
- Setting up a two-node kubeadm cluster
- Deployments, NodePort Services and rolling updates
- Automating deployments with GitHub Actions and secrets
- Debugging security group, SSH key and pipeline errors

## Future Improvements

- Move the Kubernetes manifest into this repository
- Add HTTPS with a domain name
- Deploy without opening SSH to the internet
