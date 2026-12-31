# NIBSS by Phoenix API

An Express.js API for customer registration, JWT authentication, BVN/NIN onboarding and validation, account operations, transfers, and transaction status checks. The service connects to MongoDB and integrates with the NIBSS/Phoenix external API.

- **Live API documentation:** https://my-portfiolo.onrender.com/api-docs/
- **OpenAPI JSON:** https://my-portfiolo.onrender.com/api-docs.json
- **Runtime:** Node.js and Express
- **Database:** MongoDB Atlas or MongoDB

## Features

- Customer registration and login with bcrypt password hashing
- JWT authentication with a one-hour token lifetime
- Role-based authorization for `user`, `admin`, and `owner`
- BVN and NIN registration and validation
- Customer account creation and account balance enquiries
- Account name enquiries and account listing
- Fund transfers and transaction reference lookup
- Swagger/OpenAPI documentation
- Centralized handling for validation, JWT, MongoDB, and application errors
- CORS support

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Node.js / Express 5 | HTTP API server |
| MongoDB / Mongoose | Data persistence |
| JWT | Stateless authentication |
| bcryptjs | Password hashing |
| Axios | NIBSS/Phoenix API integration |
| Zod | Dependency included for request/data validation |
| Swagger UI / OpenAPI 3 | API documentation |
| dotenv | Environment configuration |
| cors | Cross-origin request handling |

## Project Structure

```text
.
|-- app.js                         # Express app, middleware, routes, Swagger setup
|-- config/
|   |-- db.js                      # MongoDB connection
|   `-- swagger.js                 # OpenAPI 3 specification
|-- controllers/
|   |-- auth.controller.js         # Registration and login
|   `-- nibss.controller.js        # NIBSS and account operations
|-- middleware/
|   |-- auth.middleware.js         # JWT verification
|   |-- catch.async.middleware.js  # Async controller error forwarding
|   |-- errorHandler.middleware.js # Centralized error responses
|   `-- role.middleware.js         # Role authorization
|-- models/
|   |-- account.model.js           # Customer account data
|   |-- customer.model.js          # Customer identity and credentials
|   `-- transaction.model.js       # Transfer transaction data
|-- routes/
|   |-- auth.route.js              # Registration and login routes
|   `-- nibss.routes.js            # Protected NIBSS routes
|-- services/
|   `-- nibss.server.js            # External NIBSS/Phoenix HTTP client
|-- utility/
|   `-- app.error.js               # Application error type
|-- package.json
`-- package-lock.json
```

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm
- A MongoDB database
- NIBSS/Phoenix API credentials

### Installation

```bash
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```dotenv
PORT=3000
DB_CONNECTION=mongodb://127.0.0.1:27017/nibss
JWT_SECRET=replace-with-a-long-random-secret
NIBSS_BASE_URL=https://nibssbyphoenix.onrender.com
NIBSS_API_KEY=your-nibss-api-key
NIBSS_API_SECRET=your-nibss-api-secret
```

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | HTTP port. Defaults to `3000`. |
| `DB_CONNECTION` | Yes | MongoDB connection string used by Mongoose. |
| `JWT_SECRET` | Yes | Secret used to sign and verify application JWTs. |
| `NIBSS_BASE_URL` | No | External NIBSS/Phoenix base URL. Defaults to `https://nibssbyphoenix.onrender.com`. |
| `NIBSS_API_KEY` | Yes | API key used to request a NIBSS access token. |
| `NIBSS_API_SECRET` | Yes | API secret used to request a NIBSS access token. |

Keep `.env` out of source control. The repository ignores `.env` and `.env.*`.

### Run Locally

Development mode with automatic restarts:

```bash
npm run dev
```

Production-style start:

```bash
npm start
```

The server is available at `http://localhost:3000` by default.

- Root `/` redirects to `/api-docs`
- Swagger UI: `http://localhost:3000/api-docs`
- OpenAPI JSON: `http://localhost:3000/api-docs.json`

## Authentication

Register and log in to receive a JWT:

```bash
curl -X POST http://localhost:3000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"customer@example.com","password":"your-password"}'
```

Send the token in subsequent protected requests:

```text
Authorization: Bearer <jwt>
```

JWTs expire after one hour.

## API Overview

### Authentication

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/register` | Public | Register a customer |
| `POST` | `/api/login` | Public | Authenticate and receive a JWT |

### NIBSS and Accounts

| Method | Endpoint | Required role | Description |
| --- | --- | --- | --- |
| `POST` | `/api/nibss/onboard` | `owner` | Onboard a fintech |
| `POST` | `/api/nibss/insert-kyc` | `admin`, `owner` | Register a customer's BVN or NIN with NIBSS |
| `POST` | `/api/nibss/validate-kyc` | `admin`, `owner` | Validate a customer's BVN or NIN |
| `GET` | `/api/nibss/token` | `admin` | Generate an external NIBSS access token |
| `POST` | `/api/nibss/create-account` | `user`, `admin`, `owner` | Create an account for a verified customer |
| `GET` | `/api/nibss/account-balance` | `user`, `admin`, `owner` | Get the authenticated customer's account balance |
| `GET` | `/api/nibss/account-enquiry` | `user`, `admin`, `owner` | Get the authenticated customer's account name |
| `GET` | `/api/nibss/accounts` | `admin`, `owner` | List NIBSS accounts |
| `POST` | `/api/nibss/transfer` | `user`, `admin` | Transfer funds to another account |
| `GET` | `/api/nibss/transaction/:ref` | `user`, `admin` | Get a transaction by reference |

## Example Requests

### Register

```bash
curl -X POST http://localhost:3000/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Ada",
    "lastName": "Lovelace",
    "email": "ada@example.com",
    "password": "secure-password",
    "dob": "1994-05-10",
    "phone": "08000000000",
    "kycID": "12345678901",
    "kycType": "bvn"
  }'
```

New customers are assigned the `user` role by default. Roles must be changed directly in the database or through a separately implemented administrative process.

### Submit BVN or NIN

```bash
curl -X POST http://localhost:3000/api/nibss/insert-kyc \
  -H "Authorization: Bearer <jwt>" \
  -H "Content-Type: application/json" \
  -d '{"kycID":"12345678901"}'
```

The customer is looked up by `kycID`; the saved `kycType` determines whether the BVN or NIN endpoint is used.

### Validate KYC

```bash
curl -X POST http://localhost:3000/api/nibss/validate-kyc \
  -H "Authorization: Bearer <jwt>" \
  -H "Content-Type: application/json" \
  -d '{"kycID":"12345678901"}'
```

A successful external validation marks the matching customer as `isVerified: true`.

### Create Account

```bash
curl -X POST http://localhost:3000/api/nibss/create-account \
  -H "Authorization: Bearer <jwt>" \
  -H "Content-Type: application/json" \
  -d '{"kycID":"12345678901"}'
```

The customer must exist and be verified before an account can be created.

### Transfer Funds

```bash
curl -X POST http://localhost:3000/api/nibss/transfer \
  -H "Authorization: Bearer <jwt>" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "0987654321",
    "amount": 1000
  }'
```

The transfer is rejected when the sender account is missing, the amount exceeds the local account balance or is negative, or the recipient is the sender's own account.

### Check Transaction

```bash
curl http://localhost:3000/api/nibss/transaction/<reference> \
  -H "Authorization: Bearer <jwt>"
```

## Data Models

### Customer

- `firstName`, `lastName`
- `email`, `password`
- `phone`, `dob`
- `kycType`: `bvn` or `nin`
- `kycID`
- `role`: `user`, `admin`, or `owner`
- `isVerified`
- `status`: `active`, `closed`, or `blocked`

### Account

- Customer reference
- 10-digit `accountNumber`
- `accountName`
- `bankCode`
- `fintechId`
- `balance`
- Creation and update timestamps

### Transaction

- Sender and receiver account numbers
- Amount
- Unique reference
- Status
- Creation and update timestamps

## Error Responses

Errors are returned as JSON through the centralized error handler.

| Status | Meaning |
| --- | --- |
| `400` | Validation or bad-request error |
| `401` | Missing, invalid, or expired JWT |
| `403` | Authenticated user lacks the required role |
| `404` | Customer or account was not found |
| `409` | Duplicate MongoDB field or KYC conflict |
| `500` | Unexpected server error or external integration failure |

Example application error:

```json
{
  "status": 404,
  "message": "Account not found"
}
```

## Deployment

The project is suitable for deployment on Render or a similar Node.js host.

For a Render web service:

1. Use `npm install` as the build command.
2. Use `npm start` as the start command.
3. Add `DB_CONNECTION`, `JWT_SECRET`, `NIBSS_API_KEY`, and `NIBSS_API_SECRET` in the environment settings.
4. Optionally set `NIBSS_BASE_URL`.
5. Set `PORT` if the host requires an explicit value; Express also defaults to `3000`.

The deployed service currently exposes Swagger UI at:

https://my-portfiolo.onrender.com/api-docs/
