# Suggested Commands

## Development
- **Install Dependencies**:
  ```bash
  npm install
  ```
- **Start Development Server**:
  ```bash
  npm run dev
  ```
  Runs Vite dev server.

## Production
- **Build**:
  ```bash
  npm run build
  ```
  Compiles the application to the `dist/` directory.

- **Preview Build**:
  ```bash
  npm run preview
  ```
  Locally preview the production build.

## Deployment
- **Deploy Script**:
  ```bash
  ./deploy.sh
  ```
  Builds the project and syncs the `dist/` folder to the VPS using `rsync`. **Note**: Requires configuration of VPS credentials in the script.

## Utilities
- **Find Components**:
  ```bash
  ls components/
  ```
  (Or use `find_file` tool)
