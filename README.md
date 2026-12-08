
# SwiftParcel – Courier Booking and Tracking System

## Project Overview

SwiftParcel is a courier booking and tracking web application developed using React, Node.js, Express.js and MongoDB.

Customers can register, log in, book parcels, view their bookings and cancel parcels. Agents can view all parcels and update their delivery status.

## Technologies Used

### Frontend
- React.js
- React Router DOM
- Vite
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- NodeCache
- EventEmitter

## Project Structure

```text
swiftparcel/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── events/
│   ├── listeners/
│   ├── .env.example
│   └── server.js
│
└── README.md
```

## Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/priyanshi-2110/itue301-exam-24it056-c1.git
cd itue301-exam-24it056-c1
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example`.

Configure:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/swiftparcel
JWT_SECRET=your_secret_here
```

Start backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

http://localhost:5173

## Main Features

### Customer
- Customer registration and login.
- JWT-based authentication.
- Book courier parcels.
- Automatic delivery charge calculation.
- View personal parcels.
- Filter parcels by delivery status.
- Cancel parcels only when status is booked.

### Agent
- Agent login.
- View all parcels.
- Update parcel delivery status.
- Follow valid delivery status transitions.

### Parcel Status Flow

```text
Booked
  ↓
In Transit
  ↓
Out for Delivery
  ↓
Delivered
```

A parcel can also be cancelled while it is in booked status.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/auth/register | Register customer |
| POST | /api/v1/auth/login | Customer/agent login |
| GET | /api/v1/hubs | Get all hubs |
| PATCH | /api/v1/hubs/:id | Toggle hub availability |
| POST | /api/v1/parcels | Book parcel |
| GET | /api/v1/parcels/my | Get customer parcels |
| GET | /api/v1/parcels/agent | Get all parcels for agent |
| PATCH | /api/v1/parcels/:id/cancel | Cancel parcel |
| PATCH | /api/v1/parcels/:id/status | Update parcel status |

## Middleware

- **Request Logger:** Logs HTTP method, route, status code and response time.
- **Auth Guard:** Verifies JWT tokens.
- **Role Authorization:** Restricts access based on user roles.
- **Parcel Validation:** Validates parcel booking details.
- **Error Handler:** Handles validation, duplicate and invalid ID errors.

## Database Models

### Customer
Stores customer name, email, password, phone and role.

### Hub
Stores hub name, city, pincode and operational status.

### Parcel
Stores tracking ID, customer, origin hub, destination, weight, service type, charge and delivery status.

## Caching

NodeCache is used to cache hub data.

- Cache TTL: 60 seconds.
- First request: Cache MISS.
- Subsequent requests: Cache HIT.
- Cache is invalidated when hub availability is updated.

### Cache Testing Results

| Request | Cache Status |
|---|---|
| 1 | MISS |
| 2 | HIT |
| 3 | HIT |
| 4 | HIT |

## Asynchronous Notification

Node.js EventEmitter is used for asynchronous parcel booking notifications.

After successful parcel booking:
1. Parcel is saved in MongoDB.
2. API responds with 201 Created.
3. EventEmitter triggers the notification listener.
4. Listener simulates notification processing with a 2-second delay.
5. Tracking ID, destination and customer email are logged.

## Lazy Loading

React.lazy() and Suspense are used to lazy-load the Agent Panel.

Production build generates a separate AgentPanel JavaScript chunk.

### Production Build Results

| File | Size |
|---|---:|
| Main JavaScript | 266.94 KB |
| AgentPanel JavaScript | 1.34 KB |
| CSS | 1.34 KB |

## Scalability Analysis

### Current Limitations
- NodeCache stores data in application memory.
- EventEmitter works within a single Node.js process.
- Multiple backend instances do not automatically share cached data or events.

### Future Improvements
- Replace NodeCache with Redis for shared distributed caching.
- Replace EventEmitter with RabbitMQ or Apache Kafka for distributed message processing.
- Use load balancing to distribute incoming requests across multiple backend instances.

## API Maturity

The application follows Richardson Maturity Model Level 2 by using resource-based URLs and HTTP methods such as GET, POST and PATCH, along with HTTP status codes.

## Author

Priyanshi Padshala

B.Tech Information Technology

CHARUSAT
