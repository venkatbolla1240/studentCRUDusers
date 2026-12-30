# Student CRUD - Admin and User Login

## Roles
- Admin: login, view, add, edit and delete student records. The Actions column is visible.
- User: login, view and add student records. The Actions column is hidden. The backend also blocks update/delete requests.

## 1. Configure backend environment
1. Open the `backend` folder.
2. Copy `.env.example` to a new file named `.env`.
3. Set your existing MongoDB Atlas connection string as `MONGO_URI`.
4. Set a long random `JWT_SECRET` (at least 32 characters).
5. Set your preferred admin and user email/password values. Do not use the sample passwords in production.
6. Never upload `.env` to GitHub. It is ignored by `.gitignore`.

## 2. Install and run locally
Open two VS Code terminals:

Terminal 1:
```bash
cd backend
npm install
npm start
```

Terminal 2:
```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite. On first backend start, the two accounts are created in the existing MongoDB database. Existing accounts are not overwritten if environment credentials are changed later.

## 3. Vercel deployment
In Vercel, configure the backend environment variables from `backend/.env.example` under Project Settings > Environment Variables. Use the same MongoDB Atlas database and set strong unique passwords and JWT_SECRET. Redeploy after adding or changing environment variables. Do not add the `.env` file to GitHub.

## 4. Test permissions
- Log in with the admin account: Actions column should show Edit and Delete.
- Log in with the user account: Add Student form remains available, but Actions column is not rendered.
- A user attempting PUT or DELETE directly through an API client receives HTTP 403.

## Notes
- No public registration endpoint is provided. Admin/User accounts are provisioned through backend environment variables.
- Student records are not deleted or migrated by this authentication update.
- JWT tokens expire after 12 hours. Logging out removes the token from this browser.
