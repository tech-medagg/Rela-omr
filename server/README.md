# Rela Hospitals Redhills local preview

Run npm install, then npm run dev. Open http://127.0.0.1:5173. The Express API listens on port 3001.

## PostgreSQL
Create an empty PostgreSQL database named js_global_hospital. Copy .env.example to .env and set DATABASE_URL to your local connection string. Run npm run db:setup and restart npm run dev.

Without DATABASE_URL, the application serves read-only sample directory data. Appointment and enquiry submissions require PostgreSQL. Requests are pending care-desk confirmation.

## Content and images
Directory entries use role-based placeholders. Confirm all departments, schedules, packages, contact details and imagery with the hospital before publication. The preview uses illustrative Unsplash photographs. Replace them with approved hospital photographs and the official logo.

## Workspace storage
On this machine the client, server and node_modules directories are linked to D:\JSGlobalHospital-dependencies because C: ran out of space. Copy the linked directories to normal directories when moving the project to another machine.
