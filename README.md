# 🔴 CrimeWatch — Geo-Spatial Crime Analysis System

A full-stack web application for managing and analyzing crime data, built with **HTML/CSS/JavaScript** on the frontend and **Node.js + Express + PostgreSQL** on the backend.

---

## 📸 Preview

> A dark-themed dashboard with sidebar navigation, stat cards, data tables, and modals for full CRUD operations across crimes, suspects, victims, witnesses, officers, stations, and more.

---

## 🚀 Features

- 📊 **Dashboard** with live stats and bar charts
- 🗂️ **Full CRUD** for 10 entities: Crimes, Suspects, Victims, Witnesses, Officers, Stations, Assignments, Locations, Categories, Laws
- 🔍 **Live search/filter** on all data tables
- 📍 **Geo data support** — latitude & longitude for crime locations
- ➕ **Inline creation** — add new locations or categories while adding a crime
- 🧾 **Modal forms** for adding and editing records
- 🟢 **Toast notifications** for success/error feedback
- 💻 Fully responsive dark UI

---

## 🛠️ Tech Stack

| Layer      | Technology                    |
|------------|-------------------------------|
| Frontend   | HTML, CSS, Vanilla JavaScript |
| Backend    | Node.js, Express.js           |
| Database   | PostgreSQL                    |
| Other      | CORS, pg (node-postgres)      |

---

## 📁 Project Structure

```
crimewatch/
├── index.html          # Frontend — entire UI in a single file
├── server.js           # Backend — Express API server
├── db.js               # PostgreSQL connection config
├── package.json        # Node.js dependencies
├── package-lock.json   # Lockfile
└── README.md
```

---

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/crimewatch.git
cd crimewatch
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure the Database

Open `db.js` and update it with your PostgreSQL credentials:

```js
const pool = new Pool({
  user: 'postgres',       // your pgAdmin username
  host: 'localhost',
  database: 'crime_db',  // your database name
  password: 'your_password', // ← change this
  port: 5432,
});
```

### 4. Set Up the Database

Create the database in PostgreSQL:

```sql
CREATE DATABASE crime_db;
```

Then run your schema SQL to create all the tables (crimes, suspects, victims, etc.).

### 5. Start the Server

```bash
node server.js
```

The API will be available at: `http://localhost:3000/api`

### 6. Open the Frontend

Open `index.html` in your browser, or serve it with:

```bash
npx serve .
```

---

## 🔌 API Endpoints

| Method | Endpoint              | Description         |
|--------|-----------------------|---------------------|
| GET    | `/api/crimes`         | Get all crimes      |
| POST   | `/api/crimes`         | Add a new crime     |
| PUT    | `/api/crimes/:id`     | Update a crime      |
| DELETE | `/api/crimes/:id`     | Delete a crime      |
| GET    | `/api/suspects`       | Get all suspects    |
| GET    | `/api/victims`        | Get all victims     |
| GET    | `/api/witnesses`      | Get all witnesses   |
| GET    | `/api/officers`       | Get all officers    |
| GET    | `/api/stations`       | Get all stations    |
| GET    | `/api/assignments`    | Get all assignments |
| GET    | `/api/locations`      | Get all locations   |
| GET    | `/api/categories`     | Get all categories  |
| GET    | `/api/laws`           | Get all laws        |

> All entities support GET, POST, PUT, DELETE.

---


