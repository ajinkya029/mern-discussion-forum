# Forumly – MERN Discussion Forum

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
</p>

<p align="center">
  A full-stack discussion forum where users can share ideas, ask questions, participate in conversations, and connect with a community.
</p>

---

## 📸 Screenshots

<!-- Add your project screenshots inside a screenshots folder -->

### Home Page

![Forumly Home Page](./screenshots/home.png)

### Login Page

![Login Page](./screenshots/login.png)

### Registration Page

![Registration Page](./screenshots/register.png)

### Discussion Details

![Discussion Details](./screenshots/discussion.png)

### Create Discussion

![Create Discussion](./screenshots/create-discussion.png)

---

## ✨ Features

- **User Authentication:** Secure registration and login using JWT.
- **Password Encryption:** Passwords hashed using bcrypt.
- **Create Discussions:** Start new discussions with titles, descriptions, and categories.
- **Browse Discussions:** Explore discussions posted by community members.
- **Comments:** Participate in conversations by adding replies.
- **Like Discussions:** Like and unlike discussions.
- **Search:** Search discussions by keywords.
- **Category Filtering:** Filter discussions by category.
- **Authorization:** Only discussion owners can delete their discussions, and users can delete their own comments.
- **Responsive Design:** Clean interface for desktop and mobile devices.
- **Seed Script:** Populate MongoDB with sample users and discussions.

## 🛠️ Technologies Used

### Frontend

- React.js
- React Router
- Axios
- Vite
- Lucide React
- CSS3

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## 📂 Project Structure

```text
mern-discussion-forum/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── api.js
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── seed.js
│   │   └── server.js
│   └── .env.example
│
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/MERN-Discussion-Forum.git
```

### 2. Navigate to the Project

```bash
cd mern-discussion-forum
```

### 3. Install Dependencies

Install root dependencies:

```bash
npm install
```

Install frontend and backend dependencies:

```bash
npm run install:all
```

### 4. Configure Environment Variables

Navigate to the server directory:

```bash
cd server
```

Create a `.env` file using `.env.example` as a template.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/discussion_forum
JWT_SECRET=your_generated_secret_key
CLIENT_URL=http://localhost:5173
```

**Note:** Replace `JWT_SECRET` with a secure randomly generated secret. Make sure MongoDB is running.

### 5. Seed the Database

Return to the project root and execute:

```bash
npm run seed
```

This inserts sample users and discussions into MongoDB.

**Note:** The seed script deletes existing users and discussions before inserting demo data. Use only with a development database.

### 6. Run the Application

From the project root:

```bash
npm run dev
```

The application will be available at:

- Frontend: http://localhost:5173
- Backend: http://localhost:5000/api

---

## 🔑 Demo Credentials

You can use the following accounts after running the seed script.

| Email            | Password     |
| ---------------- | ------------ |
| alex@example.com | Password123! |
| sam@example.com  | Password123! |

## 🔌 API Endpoints

### Authentication

| Method | Endpoint             | Description      | Access  |
| ------ | -------------------- | ---------------- | ------- |
| POST   | `/api/auth/register` | Register user    | Public  |
| POST   | `/api/auth/login`    | Login user       | Public  |
| GET    | `/api/auth/me`       | Get current user | Private |

### Discussions

| Method | Endpoint                                   | Description            | Access  |
| ------ | ------------------------------------------ | ---------------------- | ------- |
| GET    | `/api/discussions`                         | Get all discussions    | Public  |
| GET    | `/api/discussions/:id`                     | Get discussion details | Public  |
| POST   | `/api/discussions`                         | Create discussion      | Private |
| DELETE | `/api/discussions/:id`                     | Delete discussion      | Private |
| POST   | `/api/discussions/:id/like`                | Like/unlike discussion | Private |
| POST   | `/api/discussions/:id/comments`            | Add comment            | Private |
| DELETE | `/api/discussions/:id/comments/:commentId` | Delete comment         | Private |

## 🔐 Security

- Passwords are hashed using bcryptjs.
- JWT is used for authentication.
- Protected API routes require a valid JWT.
- Users can only delete their own discussions and comments.
- Environment variables are used for sensitive configuration.

## 🚀 Future Improvements

- User profile management
- Edit discussions and comments
- Pagination and sorting
- Notifications
- Follow users and topics
- Markdown editor
- Image uploads
- Admin dashboard and moderation
- Forgot password functionality

## 👨‍💻 Author

**Ajinkya Dhatrak**

GitHub: [@ajinkya029](https://github.com/ajinkya029)

---

<p align="center">
  ⭐ If you like this project, consider giving it a star!
</p>
