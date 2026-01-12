# Docker Workflow
To run the system in Docker locally:

1.  **Network**: Ensure the `webproxy` network exists (mimicking the production environment).
    ```bash
    docker network create webproxy || true
    ```
2.  **Start**:
    ```bash
    docker-compose up -d --build
    ```
3.  **Access**: The app runs on port `3080` by default.
    - URL: `http://localhost:3080`
