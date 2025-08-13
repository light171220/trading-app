# TradeApp - Professional Trading Platform

A complete full-stack trading application built with React frontend, Spring Boot backend, MySQL database, and Docker deployment.

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for local development)
- Java 17+ (for local development)
- MySQL 8+ (for local development)

### Running with Docker

```bash
git clone <repository-url>
cd trading-app
docker-compose up --build
```

Access the application:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api
- MySQL: localhost:3306

### Demo Credentials
- Email: admin@tradeapp.com
- Password: password

## 🏗️ Architecture

### Frontend (React)
- **Framework**: React 18 with functional components
- **Routing**: React Router v6
- **Charts**: Recharts for stock charts and portfolio analytics
- **HTTP Client**: Axios with JWT authentication
- **Styling**: CSS modules with Zerodha-inspired design
- **State Management**: React Context + Custom hooks

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.2 with Java 17
- **Security**: Spring Security with JWT authentication
- **Database**: MySQL 8 with JPA/Hibernate
- **API**: RESTful APIs with comprehensive error handling
- **External**: Alpha Vantage API integration for market data

### Database Schema
- **Users**: User accounts with balance management
- **Stocks**: Stock master data with real-time prices
- **Portfolio**: User holdings and position tracking
- **Transactions**: Complete trading history

## 📁 Project Structure

```
trading-app/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page-level components
│   │   ├── services/       # API service layer
│   │   ├── hooks/          # Custom React hooks
│   │   ├── context/        # React Context providers
│   │   ├── utils/          # Utility functions
│   │   └── styles/         # CSS modules
│   ├── public/
│   ├── package.json
│   └── Dockerfile
├── backend/                 # Spring Boot application
│   ├── src/main/java/com/tradeapp/
│   │   ├── controller/     # REST controllers
│   │   ├── service/        # Business logic
│   │   ├── repository/     # Data access layer
│   │   ├── entity/         # JPA entities
│   │   ├── dto/           # Data transfer objects
│   │   ├── security/      # JWT security config
│   │   ├── config/        # Application configuration
│   │   └── exception/     # Error handling
│   ├── src/main/resources/
│   ├── pom.xml
│   └── Dockerfile
├── docker-compose.yml
└── README.md
```

## 🔧 Local Development

### Frontend Development
```bash
cd frontend
npm install
npm start
```

### Backend Development
```bash
cd backend
mvn spring-boot:run
```

### Database Setup
```sql
CREATE DATABASE tradeapp;
-- Tables will be auto-created by Hibernate
```

## 🌟 Features

### Trading Features
- **Real-time Stock Data**: Live prices and charts
- **Buy/Sell Orders**: Market orders with instant execution
- **Portfolio Management**: Holdings tracking and performance
- **Transaction History**: Complete trading records

### User Experience
- **Modern UI**: Clean, professional Zerodha-inspired design
- **Responsive Design**: Mobile-first responsive layout
- **Real-time Updates**: Live market data and portfolio values
- **Interactive Charts**: Price history and portfolio performance

### Security & Performance
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Comprehensive data validation
- **Error Handling**: User-friendly error messages
- **Caching**: Optimized API response caching

## 🔒 Security Features

- Password encryption with BCrypt
- JWT token authentication
- CORS configuration
- Input validation and sanitization
- SQL injection prevention
- XSS protection

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Token refresh

### User Management
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update user profile
- `POST /api/user/add-funds` - Add funds to account

### Stock Management
- `GET /api/stocks` - Get all stocks (with search/filter)
- `GET /api/stocks/{symbol}` - Get specific stock
- `GET /api/stocks/{symbol}/chart` - Get stock chart data

### Portfolio Management
- `GET /api/portfolio` - Get user portfolio
- `GET /api/portfolio/summary` - Get portfolio summary
- `POST /api/portfolio/buy` - Buy stock
- `POST /api/portfolio/sell` - Sell stock

### Transactions
- `GET /api/transactions` - Get transaction history
- `GET /api/transactions/{id}` - Get specific transaction

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm test
```

### Backend Testing
```bash
cd backend
mvn test
```

## 🚀 Deployment

### Docker Production Deployment
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Environment Variables
```bash
# Backend
SPRING_DATASOURCE_URL=jdbc:mysql://mysql:3306/tradeapp
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key
EXTERNAL_API_KEY=your_alpha_vantage_key

# Frontend
REACT_APP_API_URL=http://your-backend-url/api
```

## 📈 Sample Data

The application comes with pre-loaded sample data:
- 10 popular stocks (AAPL, GOOGL, MSFT, etc.)
- Real-time price simulation
- Demo user account with $50,000 starting balance

## 🛠️ Technology Stack

### Frontend
- React 18
- React Router v6
- Recharts
- Axios
- CSS Modules

### Backend
- Spring Boot 3.2
- Spring Security 6
- Spring Data JPA
- MySQL 8
- JWT Authentication
- Maven

### DevOps
- Docker
- Docker Compose
- MySQL Container

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🔗 Links

- [Frontend Demo](http://localhost:3000)
- [Backend API](http://localhost:8080/api)
- [API Documentation](http://localhost:8080/swagger-ui.html)