# Flex Fusion Gym — Web Application

Full-stack web application for Flex Fusion Gym built with Node.js, Express.js, a relational database (config/db.js), centralized error handling (middleware/errorHandler.js), and a responsive HTML/CSS/JavaScript frontend.

## Project Structure
- backend/ — Express server, routes (members, membership, payments, plans), config/db.js, middleware/errorHandler.js, .env.example
- frontend/ — index.html, dashboard.html, members.html, add-member.html, membership.html, payment.html, plans.html, script.js, style.css

## Setup
1. cd backend && npm install
2. Copy .env.example to .env and fill in your database credentials
3. Start the API server (node server.js)
4. Serve frontend/ via Live Server or your static host

## API Endpoints
- Members: GET /api/members, GET /api/members/:id, POST /api/members, PUT /api/members/:id, DELETE /api/members/:id
- Memberships: GET /api/memberships, GET /api/memberships/:id, POST /api/memberships, PUT /api/memberships/:id, DELETE /api/memberships/:id
- Payments: GET /api/payments, GET /api/payments/:id, POST /api/payments, PUT /api/payments/:id, DELETE /api/payments/:id
- Plans: GET /api/plans, GET /api/plans/:id, POST /api/plans, PUT /api/plans/:id, DELETE /api/plans/:id
