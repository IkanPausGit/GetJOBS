
# GetJOBS — v0.9.0

GetJOBS is a web-based job recruitment platform designed to connect job applicants and employers through an integrated application with a microservices architecture.

## Features

- User registration and authentication
- Role-based access control
- Job listing and search
- Job posting and recruitment management
- Resume and document uploads
- Audit logging and monitoring
- MySQL database integration
- HTTPS communication
- Docker containerization

## Technology Stack

| Component | Technology |
|-----------|------------|
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MySQL |
| Containerization | Docker, Docker Compose |
| Communication | REST API, HTTPS |
| Architecture | Microservices |

## Prerequisites

Ensure the following software is installed:

- Git
- Docker Desktop
- Node.js
- mkcert

## Installation and Setup

### 1. Clone the Repository

```powershell
git clone https://github.com/IkanPausGit/GetJOBS.git
cd GetJOBS
```

### 2. Configure Environment Variables

Generate the environment configuration and credentials:

```powershell
node scripts/setup-lab.cjs
```

This creates the `.env.docker` file required by the application.

### 3. Install mkcert

```powershell
winget install --id FiloSottile.mkcert -e
```

Install the local certificate authority:

```powershell
mkcert -install
```

### 4. Generate HTTPS Certificates

Create the certificate directory:

```powershell
New-Item -ItemType Directory -Force certs
```

Generate the HTTPS certificates:

```powershell
mkcert -key-file certs/localhost-key.pem -cert-file certs/localhost.pem localhost 127.0.0.1
```

### 5. Build and Start the Application

Ensure Docker Desktop is running.

```powershell
docker compose --env-file .env.docker up -d --build
```

### 6. Verify Container Status

```powershell
docker compose --env-file .env.docker ps
```

### 7. Access the Application

Open your browser and navigate to:

[https://localhost:3443](https://localhost:3443)

## Docker Management

### View Application Logs

```powershell
docker compose --env-file .env.docker logs -f
```

### Restart Containers

```powershell
docker compose --env-file .env.docker restart
```

### Rebuild Containers

```powershell
docker compose --env-file .env.docker up -d --build
```

### Stop the Application

```powershell
docker compose --env-file .env.docker down
```

## Security Notice

This configuration is intended for local development. Environment variables, database credentials and private certificates must not be shared or committed to GitHub.

## License

This project is licensed under the terms specified in the LICENSE file.
