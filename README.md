# Phylobandits Multi-Omics Biomarker Studio

A comprehensive platform for multi-omics data analysis, biomarker discovery, and visualization.

## Project Structure
- `backend/`: FastAPI application for data processing and analysis.
- `frontend/`: React + Vite application for the user interface.
- `infra/`: Docker configuration and database setup.

## Features
- [ ] Data Upload & Validation
- [ ] Quality Control (QC) & Statistics
- [ ] Differential Expression Analysis
- [ ] Machine Learning Pipeline (Classification/Survival)
- [ ] Network Analysis (PPI hub genes)
- [ ] Functional Enrichment Analysis (GSEAPY)

## Getting Started
### Prerequisites
- Docker & Docker Compose
- Python 3.9+
- Node.js & npm

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/shreyabhatt56-bioinformatician/multiomics-biomarker.git
   ```
2. Run with Docker:
   ```bash
   docker-compose up --build
   ```

## License
MIT
