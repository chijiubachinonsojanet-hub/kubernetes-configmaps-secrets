# Kubernetes ConfigMaps and Secrets

A 3-tier application deployed on Kubernetes demonstrating how to manage configuration and sensitive data using ConfigMaps and Secrets instead of hardcoding values in application code.

## What are ConfigMaps and Secrets?

**ConfigMap** stores non-sensitive configuration data such as:
- Database host
- Database port
- Database name

**Secret** stores sensitive data in base64 encoded format such as:
- Database username
- Database password

Both are injected into pods as environment variables at runtime.

---

## Architecture
- **Frontend**: Nginx serving web content (NodePort on port 30001)
- **Backend**: Node.js REST API reading config from ConfigMap and Secret
- **Database**: MongoDB with credentials injected from Secret

---

## Prerequisites
Make sure you have the following installed:
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Minikube](https://minikube.sigs.k8s.io/docs/start/)
- [kubectl](https://kubernetes.io/docs/tasks/tools/)
- [VS Code](https://code.visualstudio.com/)

---

## Step-by-Step Setup

### Step 1 - Clone the Repository
Open VS Code, press Ctrl+ to open the terminal, then run:

    git clone https://github.com/YOUR_USERNAME/kubernetes-configmaps-secrets.git
    cd kubernetes-configmaps-secrets

### Step 2 - Start Minikube
Make sure Docker Desktop is running first, then run:

    minikube start --driver=docker

Confirm your cluster is ready:

    kubectl get nodes

You should see STATUS: Ready.

### Step 3 - Point Docker to Minikube
Run this before building any image:

    & minikube -p minikube docker-env --shell powershell | Invoke-Expression

### Step 4 - Build the Backend Docker Image

    cd backend
    docker build -t backend:2.3 .
    cd ..

### Step 5 - Create the Secret
The Secret stores MongoDB username and password in base64. Apply it first:

    kubectl apply -f mongo-secret.yaml

### Step 6 - Create the ConfigMap
The ConfigMap stores the database host, port and name:

    kubectl apply -f mongo-configmap.yaml

Verify both were created:

    kubectl get configmap,secret

### Step 7 - Deploy Everything

    kubectl apply -f mongo-deployment.yaml
    kubectl apply -f mongo-service.yaml
    kubectl apply -f backend-deployment.yaml
    kubectl apply -f backend-service.yaml
    kubectl apply -f frontend-deployment.yaml
    kubectl apply -f frontend-service.yaml

### Step 8 - Verify Everything is Running

    kubectl get pods,services

All 3 pods should show STATUS: Running.

### Step 9 - Open the Frontend in Your Browser

    minikube service frontend-service

### Step 10 - Test the Backend API
Open a new terminal tab and run:

    minikube service backend-service --url

Open the URL in your browser. You should see:

    {"message":"Backend is running!","database":"k8sdb","host":"mongo-service"}

The database and host values are coming from the ConfigMap - not hardcoded!

---

## Troubleshooting

**ErrImageNeverPull error**
Minikube restarted and lost the Docker environment. Run Step 3 again, then rebuild the image in Step 4.

**CrashLoopBackOff on backend pod**
Check the logs with: kubectl logs pod/POD_NAME_HERE
Then fix and rebuild the image with a new version number.

**Pod stuck in ContainerCreating**
Wait 1-2 minutes and run kubectl get pods again.

**minikube start fails**
Make sure Docker Desktop is open and running first.

---

## What I Learned
- Creating and applying Kubernetes Secrets with base64 encoded values
- Creating and applying Kubernetes ConfigMaps for app configuration
- Injecting ConfigMap and Secret values as environment variables into pods
- Why hardcoding credentials in application code is bad practice
- How to separate configuration from application code in a real-world setup
