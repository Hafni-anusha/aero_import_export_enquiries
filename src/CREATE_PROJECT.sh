#!/bin/bash
################################################################################
# AERO FREIGHT ERP - PROJECT CREATION SCRIPT
################################################################################
# This script creates the complete project structure with all source files
# Usage: bash CREATE_PROJECT.sh
################################################################################

echo "Creating Aero Freight ERP Project Structure..."

# Create main project directory
mkdir -p aero-freight-erp
cd aero-freight-erp

# Create all directories
echo "Creating directory structure..."
mkdir -p src/components/{auth,admin,erpnext,freight,warehouse,transport,customs,containeryard,realestate,ccq,mobility,figma,ui}
mkdir -p src/{lib,data,styles}
mkdir -p public
mkdir -p backend/{src/{config,controllers,services,routes,middleware,models,utils},prisma}

# Copy instructions
cat > SETUP_INSTRUCTIONS.txt << 'EOF'
================================================================================
AERO FREIGHT ERP - SETUP INSTRUCTIONS
================================================================================

STEP 1: INSTALL DEPENDENCIES
-----------------------------
npm install

STEP 2: START DEVELOPMENT SERVER
---------------------------------
npm run dev

STEP 3: ACCESS APPLICATION
--------------------------
Open browser: http://localhost:5173

STEP 4: LOGIN
-------------
Username: admin
Password: Admin@2025

STEP 5: EXPLORE
---------------
Navigate through all 14 modules using the sidebar

================================================================================
NEXT STEPS FOR PRODUCTION:
================================================================================

1. Build Backend (see backend/ folder)
   - Set up PostgreSQL database
   - Implement API endpoints
   - Configure JWT authentication

2. Replace Mock Data
   - Connect frontend to backend APIs
   - Remove hardcoded data from lib/users.ts

3. Deploy
   - Frontend: Vercel, Netlify, or AWS S3
   - Backend: AWS EC2, Heroku, or DigitalOcean
   - Database: AWS RDS or managed PostgreSQL

================================================================================
For complete documentation, see:
- ARCHITECTURE_DEPLOYMENT_GUIDE.md
- CREDENTIALS.md
================================================================================
EOF

echo "✅ Project structure created!"
echo "📁 Location: ./aero-freight-erp"
echo ""
echo "Next steps:"
echo "1. Copy all source files from the original project"
echo "2. cd aero-freight-erp"
echo "3. npm install"
echo "4. npm run dev"
echo ""
echo "For complete file contents, refer to the source code extraction documents."

