# Node.js CRUD Project with MongoDB

This project demonstrates a full **CRUD (Create, Read, Update, Delete)** application using **Node.js**, **Express**, **MongoDB**, and **EJS**.  
It supports both **EJS frontend** and **RESTful JSON APIs**.

---

## **Features**

- Full **MVC structure**:
  - Models: `models/userModel.js`
  - Controllers: `controllers/userController.js` (EJS), `controllers/apiController.js` (API)
  - Routes: `routes/userRoutes.js` (EJS), `routes/api.js` (API)
- MongoDB database connection via **`.env`**
- CRUD operations:
  - **Create, Read, Update, Delete** users
- API version for real-world integration
- EJS version for frontend rendering

---

## **Requirements**

- Node.js >= 18
- MongoDB installed and running locally
- npm

---

## **Installation**

1. Clone the repository:
```bash
git clone <repository-url>
cd nodetest

## Install dependencies:
npm install


#Create .env file in project root:
MONGO_URI=mongodb://127.0.0.1:27017/node_crud
PORT=3000

#Start the server:
nodemon index.js

Server will run at http://localhost:3000/

## Project Structure
nodetest/
├── config/
│   └── db.js          # MongoDB connection
├── controllers/
│   ├── userController.js  # EJS controller
│   └── apiController.js   # API controller
├── models/
│   └── userModel.js
├── routes/
│   ├── userRoutes.js      # EJS routes
│   └── api.js             # API routes
├── views/
│   ├── index.ejs
│   ├── addUser.ejs
│   └── editUser.ejs
├── .env
├── index.js
└── package.json

## EJS CRUD Usage

Home / List users: http://localhost:3000/
Add user: http://localhost:3000/add
Edit user: http://localhost:3000/edit/:id
Delete user: http://localhost:3000/delete/:id

API CRUD Usage

Base URL: http://localhost:3000/api

Method	Endpoint	             Description
GET	    /users	                 Get all users
GET	    /users/:id	             Get single user by ID
POST	/users	                 Create new user
PUT	    /users/:id	             Update user by ID
DELETE	/users/:id	             Delete user by ID


## Example JSON for POST / PUT:
{
  "name": "Amit",
  "email": "amit@gmail.com",
  "age": 30
}


##Sample GET /users Response:
[
  {
    "_id": "651234abcd1234abcd1234ab",
    "name": "Deepak",
    "email": "deepak@gmail.com",
    "age": 25,
    "createdAt": "2025-12-12T12:00:00.000Z",
    "updatedAt": "2025-12-12T12:00:00.000Z",
    "__v": 0
  }
]
