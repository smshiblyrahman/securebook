# Cursor IDE Prompt: Build Securebook - Complete Facebook Clone

## Project Overview

You are tasked with building **Securebook**, a complete Facebook clone with enterprise-grade architecture. This is a full-stack social media platform with microservices, real-time features, end-to-end encryption, video calls, and comprehensive security.

---

## 🎯 Project Specifications

### Application Name
**Securebook** - A secure, scalable social networking platform

### Core Features
1. User authentication & authorization (JWT + OAuth)
2. User profiles with customizable privacy
3. Friend connections and network
4. Post creation (text, images, videos, mixed media)
5. News feed with intelligent algorithm
6. Real-time messaging with E2E encryption
7. Group chats
8. Voice and video calls (WebRTC)
9. Real-time notifications
10. Stories (24-hour ephemeral content)
11. Live streaming
12. Search functionality
13. Comments and reactions
14. File sharing
15. Activity tracking and analytics

---

## 📋 Technology Stack

### Frontend
```
Framework: Next.js 14 (App Router)
Language: TypeScript
Styling: Tailwind CSS + shadcn/ui
State Management: Zustand + React Query
Real-time: Socket.io Client
WebRTC: simple-peer
Forms: React Hook Form + Zod
Animations: Framer Motion
Icons: Lucide React
```

### Backend - Microservices Architecture

#### API Gateway
```
Framework: Node.js + Express + TypeScript
Routing: express-gateway or custom
Rate Limiting: express-rate-limit + Redis
Authentication: JWT validation
Load Balancing: Built-in proxy
```

#### Microservices (Each service in separate directory)

**1. User Service** (Port: 3001)
```
Framework: Node.js + Express + TypeScript
Database: PostgreSQL
Cache: Redis
Responsibilities:
- User registration/login
- Profile management
- Friend connections
- User search
- Privacy settings
```

**2. Post Service** (Port: 3002)
```
Framework: Node.js + Express + TypeScript
Database: PostgreSQL (metadata) + MongoDB (content)
Cache: Redis
Storage: AWS S3 / MinIO
Responsibilities:
- Create/edit/delete posts
- Post interactions (likes, shares)
- Comments management
- Media upload/processing
```

**3. Feed Service** (Port: 3003)
```
Framework: Node.js + Express + TypeScript
Database: Cassandra / MongoDB
Cache: Redis
Responsibilities:
- Generate personalized news feed
- Feed ranking algorithm
- Feed caching strategies
- Infinite scroll pagination
```

**4. Messaging Service** (Port: 3004)
```
Framework: Node.js + Express + TypeScript
Database: MongoDB
Cache: Redis
Message Queue: RabbitMQ
Responsibilities:
- One-on-one messaging
- Group chats
- Message encryption
- Message history
- Typing indicators
- Read receipts
```

**5. Notification Service** (Port: 3005)
```
Framework: Node.js + Express + TypeScript
Database: Cassandra / MongoDB
Message Queue: RabbitMQ
Push: Firebase Cloud Messaging
Responsibilities:
- Real-time notifications via WebSocket
- Push notifications
- Email notifications
- Notification preferences
```

**6. Call Service** (Port: 3006)
```
Framework: Node.js + Express + TypeScript
Database: PostgreSQL
Real-time: Socket.io
WebRTC: Mediasoup / Kurento
Responsibilities:
- Signaling server for WebRTC
- Call management
- Call history
- Screen sharing
```

**7. Media Service** (Port: 3007)
```
Framework: Node.js + Express + TypeScript
Storage: AWS S3 / MinIO
Processing: Sharp, FFmpeg
CDN: CloudFront / Custom
Responsibilities:
- Image processing and optimization
- Video transcoding
- Thumbnail generation
- Media delivery
```

**8. Search Service** (Port: 3008)
```
Framework: Node.js + Express + TypeScript
Search Engine: Elasticsearch
Cache: Redis
Responsibilities:
- User search
- Post search
- Hashtag indexing
- Search suggestions
- Full-text search
```

**9. Analytics Service** (Port: 3009)
```
Framework: Node.js + Express + TypeScript
Database: ClickHouse / TimescaleDB
Message Queue: RabbitMQ
Responsibilities:
- User behavior tracking
- Engagement metrics
- Real-time analytics
- Reports generation
```

**10. Story Service** (Port: 3010)
```
Framework: Node.js + Express + TypeScript
Database: MongoDB
Storage: AWS S3 / MinIO
Cache: Redis
Responsibilities:
- Story creation/viewing
- 24-hour auto-deletion
- Story reactions
- Story privacy
```

### Real-time Infrastructure
```
WebSocket Server: Socket.io
Message Broker: RabbitMQ
Pub/Sub: Redis Pub/Sub
Event Streaming: Apache Kafka (optional)
```

### Databases
```
PostgreSQL 16: Relational data (users, posts metadata)
MongoDB 7: Document storage (messages, logs)
Redis 7: Caching, sessions, real-time presence
Cassandra / ScyllaDB: Time-series data (notifications, feeds)
Elasticsearch 8: Full-text search
```

### DevOps & Infrastructure
```
Containerization: Docker + Docker Compose
Orchestration: Kubernetes (production)
CI/CD: GitHub Actions
Monitoring: Prometheus + Grafana
Logging: ELK Stack (Elasticsearch, Logstash, Kibana)
Tracing: Jaeger
API Documentation: Swagger/OpenAPI
```

---

## 🏗️ Project Structure

Generate the following directory structure:

```
securebook/
├── frontend/                          # Next.js frontend
│   ├── src/
│   │   ├── app/                      # App router pages
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   └── register/
│   │   │   ├── (main)/
│   │   │   │   ├── feed/
│   │   │   │   ├── profile/
│   │   │   │   ├── messages/
│   │   │   │   ├── notifications/
│   │   │   │   └── settings/
│   │   │   ├── api/                  # API routes
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/
│   │   │   ├── ui/                   # shadcn/ui components
│   │   │   ├── auth/
│   │   │   ├── feed/
│   │   │   ├── post/
│   │   │   ├── messaging/
│   │   │   ├── notifications/
│   │   │   ├── call/
│   │   │   └── shared/
│   │   ├── lib/
│   │   │   ├── api.ts               # API client
│   │   │   ├── socket.ts            # Socket.io client
│   │   │   ├── webrtc.ts            # WebRTC utilities
│   │   │   └── utils.ts
│   │   ├── hooks/
│   │   │   ├── useAuth.ts
│   │   │   ├── useSocket.ts
│   │   │   ├── useWebRTC.ts
│   │   │   └── useNotifications.ts
│   │   ├── store/                    # Zustand stores
│   │   │   ├── authStore.ts
│   │   │   ├── chatStore.ts
│   │   │   └── notificationStore.ts
│   │   ├── types/
│   │   └── styles/
│   ├── public/
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── next.config.js
│
├── backend/
│   ├── api-gateway/                  # API Gateway (Port: 3000)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── routes/
│   │   │   ├── middleware/
│   │   │   │   ├── auth.middleware.ts
│   │   │   │   ├── rateLimit.middleware.ts
│   │   │   │   └── logging.middleware.ts
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── user-service/                 # User Service (Port: 3001)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── user.controller.ts
│   │   │   │   └── friend.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── user.service.ts
│   │   │   │   └── friend.service.ts
│   │   │   ├── models/
│   │   │   │   ├── User.model.ts
│   │   │   │   └── Friendship.model.ts
│   │   │   ├── routes/
│   │   │   ├── middleware/
│   │   │   ├── config/
│   │   │   │   └── database.ts
│   │   │   ├── validators/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── post-service/                 # Post Service (Port: 3002)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   ├── post.controller.ts
│   │   │   │   ├── comment.controller.ts
│   │   │   │   └── reaction.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── post.service.ts
│   │   │   │   ├── comment.service.ts
│   │   │   │   └── media.service.ts
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── middleware/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── feed-service/                 # Feed Service (Port: 3003)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   └── feed.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── feed.service.ts
│   │   │   │   └── ranking.service.ts
│   │   │   ├── algorithms/
│   │   │   │   └── feedRanking.algorithm.ts
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── messaging-service/            # Messaging Service (Port: 3004)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   ├── message.controller.ts
│   │   │   │   └── conversation.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── message.service.ts
│   │   │   │   ├── encryption.service.ts
│   │   │   │   └── rabbitmq.service.ts
│   │   │   ├── socket/
│   │   │   │   └── messaging.socket.ts
│   │   │   ├── models/
│   │   │   │   ├── Message.model.ts
│   │   │   │   └── Conversation.model.ts
│   │   │   ├── routes/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── notification-service/         # Notification Service (Port: 3005)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   └── notification.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── notification.service.ts
│   │   │   │   ├── push.service.ts
│   │   │   │   ├── email.service.ts
│   │   │   │   └── rabbitmq.service.ts
│   │   │   ├── consumers/
│   │   │   │   └── notification.consumer.ts
│   │   │   ├── socket/
│   │   │   │   └── notification.socket.ts
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── call-service/                 # Call Service (Port: 3006)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   └── call.controller.ts
│   │   │   ├── services/
│   │   │   │   └── call.service.ts
│   │   │   ├── socket/
│   │   │   │   └── signaling.socket.ts
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── media-service/                # Media Service (Port: 3007)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   └── media.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── upload.service.ts
│   │   │   │   ├── image.service.ts
│   │   │   │   ├── video.service.ts
│   │   │   │   └── storage.service.ts
│   │   │   ├── processors/
│   │   │   │   ├── image.processor.ts
│   │   │   │   └── video.processor.ts
│   │   │   ├── routes/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── search-service/               # Search Service (Port: 3008)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   └── search.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── elasticsearch.service.ts
│   │   │   │   └── search.service.ts
│   │   │   ├── indexers/
│   │   │   │   ├── user.indexer.ts
│   │   │   │   └── post.indexer.ts
│   │   │   ├── routes/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── analytics-service/            # Analytics Service (Port: 3009)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   └── analytics.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── analytics.service.ts
│   │   │   │   └── tracking.service.ts
│   │   │   ├── consumers/
│   │   │   │   └── event.consumer.ts
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   ├── story-service/                # Story Service (Port: 3010)
│   │   ├── src/
│   │   │   ├── index.ts
│   │   │   ├── controllers/
│   │   │   │   └── story.controller.ts
│   │   │   ├── services/
│   │   │   │   ├── story.service.ts
│   │   │   │   └── cleanup.service.ts
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── config/
│   │   │   └── utils/
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── Dockerfile
│   │
│   └── shared/                       # Shared utilities
│       ├── types/
│       ├── utils/
│       ├── constants/
│       └── interfaces/
│
├── infrastructure/
│   ├── docker-compose.yml            # Development environment
│   ├── docker-compose.prod.yml       # Production environment
│   ├── kubernetes/                   # K8s manifests
│   │   ├── api-gateway/
│   │   ├── services/
│   │   ├── databases/
│   │   ├── ingress/
│   │   └── monitoring/
│   ├── nginx/
│   │   └── nginx.conf
│   ├── prometheus/
│   │   └── prometheus.yml
│   ├── grafana/
│   │   └── dashboards/
│   └── scripts/
│       ├── init-db.sh
│       └── seed-data.sh
│
├── database/
│   ├── migrations/
│   │   ├── postgres/
│   │   └── mongodb/
│   ├── seeds/
│   └── schemas/
│       ├── postgres/
│       │   ├── users.sql
│       │   ├── posts.sql
│       │   ├── friendships.sql
│       │   └── calls.sql
│       ├── mongodb/
│       │   ├── messages.json
│       │   └── stories.json
│       └── cassandra/
│           └── notifications.cql
│
├── docs/
│   ├── API.md
│   ├── ARCHITECTURE.md
│   ├── DEPLOYMENT.md
│   └── CONTRIBUTING.md
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── e2e/
│
├── .github/
│   └── workflows/
│       ├── ci.yml
│       └── cd.yml
│
├── .gitignore
├── .env.example
├── README.md
└── package.json
```

---

## 🚀 Implementation Instructions for Cursor

### Phase 1: Project Initialization

#### Step 1.1: Create Root Project Structure
```bash
# Create root directory and initialize
mkdir securebook && cd securebook
npm init -y
git init

# Create main directories
mkdir -p frontend backend infrastructure database docs tests
```

#### Step 1.2: Setup Frontend (Next.js)
```bash
cd frontend
npx create-next-app@latest . --typescript --tailwind --app --src-dir --import-alias "@/*"

# Install dependencies
npm install zustand @tanstack/react-query socket.io-client simple-peer
npm install react-hook-form zod @hookform/resolvers
npm install framer-motion lucide-react
npm install -D @types/node @types/react

# Install shadcn/ui
npx shadcn-ui@latest init

# Add shadcn components
npx shadcn-ui@latest add button input card avatar dialog dropdown-menu
npx shadcn-ui@latest add form select textarea toast tabs sheet
```

**Generate these frontend files:**

1. **`frontend/src/lib/api.ts`** - API client with axios
2. **`frontend/src/lib/socket.ts`** - Socket.io client configuration
3. **`frontend/src/lib/webrtc.ts`** - WebRTC utilities
4. **`frontend/src/hooks/useAuth.ts`** - Authentication hook
5. **`frontend/src/hooks/useSocket.ts`** - WebSocket hook
6. **`frontend/src/store/authStore.ts`** - Auth state management
7. **`frontend/src/app/(auth)/login/page.tsx`** - Login page
8. **`frontend/src/app/(auth)/register/page.tsx`** - Register page
9. **`frontend/src/app/(main)/feed/page.tsx`** - News feed page
10. **`frontend/src/app/(main)/messages/page.tsx`** - Messages page
11. **`frontend/src/components/feed/PostCard.tsx`** - Post component
12. **`frontend/src/components/messaging/ChatBox.tsx`** - Chat component
13. **`frontend/src/components/call/VideoCall.tsx`** - Video call component

#### Step 1.3: Setup Backend Microservices Foundation

For EACH microservice, create the following structure:

```bash
cd backend
mkdir -p service-name/src/{controllers,services,models,routes,middleware,config,utils}
cd service-name
npm init -y
```

**Install common dependencies for each service:**
```bash
npm install express cors helmet morgan dotenv
npm install pg mongodb redis ioredis
npm install jsonwebtoken bcryptjs
npm install socket.io
npm install amqplib # RabbitMQ client
npm install winston # Logging
npm install joi # Validation
npm install axios

npm install -D typescript @types/node @types/express
npm install -D ts-node nodemon
npm install -D @types/cors @types/bcryptjs @types/jsonwebtoken
```

---

### Phase 2: API Gateway Implementation

**Create `backend/api-gateway/src/index.ts`:**

Generate a complete API Gateway with:
- Express server setup
- JWT authentication middleware
- Rate limiting with Redis
- Request logging
- Error handling
- Health check endpoints
- Service proxy configuration
- CORS configuration
- Request/response transformation
- Load balancing to microservices

**Key features to implement:**
```typescript
// Rate limiting by IP
// JWT token validation
// Service routing map:
{
  '/api/users': 'http://user-service:3001',
  '/api/posts': 'http://post-service:3002',
  '/api/feed': 'http://feed-service:3003',
  '/api/messages': 'http://messaging-service:3004',
  '/api/notifications': 'http://notification-service:3005',
  '/api/calls': 'http://call-service:3006',
  '/api/media': 'http://media-service:3007',
  '/api/search': 'http://search-service:3008',
  '/api/analytics': 'http://analytics-service:3009',
  '/api/stories': 'http://story-service:3010'
}
```

---

### Phase 3: User Service Implementation

**Generate complete User Service with:**

#### 3.1 Database Schema (`database/schemas/postgres/users.sql`)
```sql
-- Users table
-- Friendships table
-- Privacy settings table
-- User sessions table
-- All indexes and constraints
```

#### 3.2 Models (`backend/user-service/src/models/`)
- **User.model.ts**: User entity with all fields
- **Friendship.model.ts**: Friend connections
- **Session.model.ts**: User sessions

#### 3.3 Controllers (`backend/user-service/src/controllers/`)
- **auth.controller.ts**: 
  - register()
  - login()
  - logout()
  - refreshToken()
  - forgotPassword()
  - resetPassword()
  - verifyEmail()

- **user.controller.ts**:
  - getProfile()
  - updateProfile()
  - uploadAvatar()
  - uploadCover()
  - getUsers()
  - searchUsers()
  - getUserById()
  - updatePrivacy()

- **friend.controller.ts**:
  - sendFriendRequest()
  - acceptFriendRequest()
  - rejectFriendRequest()
  - removeFriend()
  - blockUser()
  - unblockUser()
  - getFriends()
  - getFriendRequests()
  - getSuggestions()

#### 3.4 Services (`backend/user-service/src/services/`)
- **auth.service.ts**: Authentication logic
- **user.service.ts**: User management logic
- **friend.service.ts**: Friend management logic

#### 3.5 Routes (`backend/user-service/src/routes/`)
- **auth.routes.ts**: Auth endpoints
- **user.routes.ts**: User endpoints
- **friend.routes.ts**: Friend endpoints

#### 3.6 Middleware
- **auth.middleware.ts**: JWT validation
- **validation.middleware.ts**: Request validation

---

### Phase 4: Post Service Implementation

**Generate complete Post Service with:**

#### 4.1 Database Schema
```sql
-- Posts table (PostgreSQL)
-- Likes table
-- Comments table
-- Shares table
-- Post tags table
```

#### 4.2 Controllers
- **post.controller.ts**:
  - createPost()
  - updatePost()
  - deletePost()
  - getPost()
  - getUserPosts()
  - likePost()
  - unlikePost()
  - sharePost()

- **comment.controller.ts**:
  - addComment()
  - updateComment()
  - deleteComment()
  - getComments()
  - likeComment()

#### 4.3 Services
- **post.service.ts**: Post CRUD operations
- **comment.service.ts**: Comment operations
- **media.service.ts**: Media upload handling
- **notification.publisher.ts**: Publish events to RabbitMQ

#### 4.4 RabbitMQ Integration
Publish events for:
- New post created → notify friends
- Post liked → notify author
- Comment added → notify post author
- User mentioned → notify mentioned user

---

### Phase 5: Feed Service Implementation

**Generate complete Feed Service with:**

#### 5.1 Controllers
- **feed.controller.ts**:
  - getNewsFeed()
  - getExplore()
  - refreshFeed()

#### 5.2 Services
- **feed.service.ts**: Feed generation
- **ranking.service.ts**: Feed ranking algorithm

#### 5.3 Ranking Algorithm (`algorithms/feedRanking.algorithm.ts`)
Implement a scoring algorithm considering:
- Recency (time decay)
- Engagement (likes, comments, shares)
- User relationship (close friends score higher)
- Content type preferences
- User interaction history

Score formula:
```
Score = (Engagement * 0.4) + (Recency * 0.3) + (Relationship * 0.2) + (Relevance * 0.1)
```

#### 5.4 Caching Strategy
- Cache feeds in Redis with 5-minute TTL
- Invalidate on new posts from friends
- Pre-generate feeds for active users

---

### Phase 6: Messaging Service with RabbitMQ

**Generate complete Messaging Service with:**

#### 6.1 Database Schema (MongoDB)
```javascript
// Conversation schema
// Message schema with encryption fields
```

#### 6.2 Controllers
- **message.controller.ts**:
  - sendMessage()
  - getMessages()
  - deleteMessage()
  - editMessage()
  - markAsRead()
  - searchMessages()

- **conversation.controller.ts**:
  - createConversation()
  - getConversations()
  - deleteConversation()
  - addParticipant()
  - removeParticipant()

#### 6.3 Services
- **message.service.ts**: Message operations
- **encryption.service.ts**: E2E encryption using Signal Protocol
- **rabbitmq.service.ts**: RabbitMQ publisher/consumer

#### 6.4 Socket.io Implementation (`socket/messaging.socket.ts`)
Implement WebSocket handlers for:
- `connect`: User connects, join personal room
- `join_conversation`: Join conversation room
- `send_message`: Send message to conversation
- `typing_start`: Broadcast typing indicator
- `typing_stop`: Stop typing indicator
- `mark_as_read`: Mark messages as read
- `disconnect`: Handle disconnection

#### 6.5 RabbitMQ Integration
- **Queue**: `message_notifications`
- **Exchange**: `messages`
- **Routing**: Publish message events for notifications
- **Consumer**: Listen for message delivery confirmations

#### 6.6 Encryption Implementation
Use libsignal-protocol for E2E encryption:
- Generate identity keys for each user
- Pre-key generation and storage
- Session establishment
- Message encryption/decryption
- Key rotation

---

### Phase 7: Notification Service with RabbitMQ

**Generate complete Notification Service with:**

#### 7.1 Database Schema (Cassandra)
```sql
CREATE TABLE notifications (
    user_id UUID,
    notification_id TIMEUUID,
    type TEXT,
    actor_id UUID,
    entity_type TEXT,
    entity_id UUID,
    content TEXT,
    is_read BOOLEAN,
    created_at TIMESTAMP,
    PRIMARY KEY (user_id, notification_id)
) WITH CLUSTERING ORDER BY (notification_id DESC);
```

#### 7.2 Controllers
- **notification.controller.ts**:
  - getNotifications()
  - markAsRead()
  - markAllAsRead()
  - deleteNotification()
  - getUnreadCount()

#### 7.3 Services
- **notification.service.ts**: Notification management
- **push.service.ts**: Push notifications (FCM)
- **email.service.ts**: Email notifications
- **rabbitmq.service.ts**: Message broker

#### 7.4 RabbitMQ Consumers (`consumers/notification.consumer.ts`)
Listen to these queues:
- `post_notifications`: New posts, likes, comments
- `friend_notifications`: Friend requests, acceptances
- `message_notifications`: New messages
- `call_notifications`: Missed calls
- `mention_notifications`: User mentions

#### 7.5 Socket.io Implementation
Real-time notification delivery via WebSocket

---

### Phase 8: Call Service with WebRTC

**Generate complete Call Service with:**

#### 8.1 Database Schema
```sql
-- Calls table
-- Call participants table
-- Call quality metrics table
```

#### 8.2 Controllers
- **call.controller.ts**:
  - initiateCall()
  - endCall()
  - getCallHistory()
  - getCallDetails()

#### 8.3 Socket.io Signaling Server (`socket/signaling.socket.ts`)
Implement WebRTC signaling:
- `call_user`: Send call offer
- `answer_call`: Send answer
- `ice_candidate`: Exchange ICE candidates
- `reject_call`: Reject incoming call
- `end_call`: End active call
- `toggle_audio`: Mute/unmute
- `toggle_video`: Video on/off

#### 8.4 TURN/STUN Server Configuration
Configure ICE servers for NAT traversal

---

### Phase 9: Media Service

**Generate complete Media Service with:**

#### 9.1 Controllers
- **media.controller.ts**:
  - uploadImage()
  - uploadVideo()
  - processMedia()
  - getMedia()
  - deleteMedia()

#### 9.2 Services
- **upload.service.ts**: File upload handling
- **storage.service.ts**: S3/MinIO integration
- **image.service.ts**: Image processing with Sharp
- **video.service.ts**: Video processing with FFmpeg

#### 9.3 Image Processing
- Resize to multiple sizes (thumbnail, medium, large)
- Optimize compression
- Format conversion (WebP)
- Generate thumbnails

#### 9.4 Video Processing
- Transcode to multiple resolutions (360p, 720p, 1080p)
- Generate thumbnails
- Extract metadata
- Optimize for streaming

---

### Phase 10: Search Service

**Generate complete Search Service with:**

#### 10.1 Elasticsearch Configuration
Create indices for:
- Users
- Posts
- Hashtags

#### 10.2 Controllers
- **search.controller.ts**:
  - searchUsers()
  - searchPosts()
  - searchHashtags()
  - getSearchSuggestions()

#### 10.3 Services
- **elasticsearch.service.ts**: Elasticsearch operations
- **search.service.ts**: Search logic

#### 10.4 Indexers
- **user.indexer.ts**: Index user data
- **post.indexer.ts**: Index post data

Listen to RabbitMQ for real-time indexing updates

---

### Phase 11: Analytics Service

**Generate complete Analytics Service with:**

#### 11.1 Controllers
- **analytics.controller.ts**:
  - trackEvent()
  - getUserAnalytics()
  - getPostAnalytics()
  - getEngagementMetrics()
  - generateReport()

#### 11.2 Services
- **analytics.service.ts**: Analytics processing
- **tracking.service.ts**: Event tracking

#### 11.3 Event Consumer (`consumers/event.consumer.ts`)
Listen to RabbitMQ queues:
- `user_events`: Login, logout, profile views
- `post_events`: Post views, interactions
- `engagement_events`: Likes, comments, shares

#### 11.4 Metrics Tracked
- Daily active users (DAU)
- Monthly active users (MAU)
- Post engagement rate
- Average session duration
- User retention rate
- Content performance

---

### Phase 12: Story Service

**Generate complete Story Service with:**

#### 12.1 Database Schema (MongoDB)
```javascript
{
  _id: ObjectId,
  user_id: String,
  media_url: String,
  media_type: String,
  caption: String,
  views: [{
    user_id: String,
    viewed_at: Date
  }],
  replies: [{
    user_id: String,
    message: String,
    created_at: Date
  }],
  created_at: Date,
  expires_at: Date
}
```

#### 12.2 Controllers
- **story.controller.ts**:
  - createStory()
  - getStories()
  - viewStory()
  - deleteStory()
  - replyToStory()

#### 12.3 Services
- **story.service.ts**: Story operations
- **cleanup.service.ts**: Auto-delete expired stories (cron job)

---

### Phase 13: Docker Compose Setup

**Generate `infrastructure/docker-compose.yml`:**

```yaml
version: '3.8'

services:
  # Databases
  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: securebook
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./database/schemas/postgres:/docker-entrypoint-initdb.d

  mongodb:
    image: mongo:7
    environment:
      MONGO_INITDB_ROOT_USERNAME: admin
      MONGO_INITDB_ROOT_PASSWORD: password
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    command: redis-server --appendonly yes
    volumes:
      - redis_data:/data

  cassandra:
    image: cassandra:5
    ports:
      - "9042:9042"
    environment:
      CASSANDRA_CLUSTER_NAME: SecurebookCluster
    volumes:
      - cassandra_data:/var/lib/cassandra

  elasticsearch:
    image: elasticsearch:8.11.0
    environment:
      - discovery.type=single-node
      - xpack.security.enabled=false
    ports:
      - "9200:9200"
    volumes:
      - elasticsearch_data:/usr/share/elasticsearch/data

  # Message Broker
  rabbitmq:
    image: rabbitmq:3-management-alpine
    ports:
      - "5672:5672"
      - "15672:15672"
    environment:
      RABBITMQ_DEFAULT_USER: admin
      RABBITMQ_DEFAULT_PASS: password
    volumes:
      - rabbitmq_data:/var/lib/rabbitmq

  # MinIO (S3-compatible storage)
  minio:
    image: minio/minio:latest
    ports:
      - "9000:9000"
      - "9001:9001"
    environment:
      MINIO_ROOT_USER: minioadmin
      MINIO_ROOT_PASSWORD: minioadmin
    command: server /data --console-address ":9001"
    volumes:
      - minio_data:/data

  # Microservices
  api-gateway:
    build: ./backend/api-gateway
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - PORT=3000
      - REDIS_URL=redis://redis:6379
    depends_on:
      - redis
      - user-service
      - post-service

  user-service:
    build: ./backend/user-service
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=development
      - PORT=3001
      - DATABASE_URL=postgresql://admin:password@postgres:5432/securebook
      - REDIS_URL=redis://redis:6379
      - JWT_SECRET=your-secret-key
    depends_on:
      - postgres
      - redis

  post-service:
    build: ./backend/post-service
    ports:
      - "3002:3002"
    environment:
      - NODE_ENV=development
      - PORT=3002
      - DATABASE_URL=postgresql://admin:password@postgres:5432/securebook
      - MONGODB_URL=mongodb://admin:password@mongodb:27017/securebook
      - REDIS_URL=redis://redis:6379
      - RABBITMQ_URL=amqp://admin:password@rabbitmq:5672
    depends_on:
      - postgres
      - mongodb
      - redis
      - rabbitmq

  feed-service:
    build: ./backend/feed-service
    ports:
      - "3003:3003"
    environment:
      - NODE_ENV=development
      - PORT=3003
      - MONGODB_URL=mongodb://admin:password@mongodb:27017/securebook
      - REDIS_URL=redis://redis:6379
    depends_on:
      - mongodb
      - redis

  messaging-service:
    build: ./backend/messaging-service
    ports:
      - "3004:3004"
    environment:
      - NODE_ENV=development
      - PORT=3004
      - MONGODB_URL=mongodb://admin:password@mongodb:27017/securebook
      - REDIS_URL=redis://redis:6379
      - RABBITMQ_URL=amqp://admin:password@rabbitmq:5672
    depends_on:
      - mongodb
      - redis
      - rabbitmq

  notification-service:
    build: ./backend/notification-service
    ports:
      - "3005:3005"
    environment:
      - NODE_ENV=development
      - PORT=3005
      - CASSANDRA_HOSTS=cassandra
      - REDIS_URL=redis://redis:6379
      - RABBITMQ_URL=amqp://admin:password@rabbitmq:5672
    depends_on:
      - cassandra
      - redis
      - rabbitmq

  call-service:
    build: ./backend/call-service
    ports:
      - "3006:3006"
    environment:
      - NODE_ENV=development
      - PORT=3006
      - DATABASE_URL=postgresql://admin:password@postgres:5432/securebook
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis

  media-service:
    build: ./backend/media-service
    ports:
      - "3007:3007"
    environment:
      - NODE_ENV=development
      - PORT=3007
      - MINIO_ENDPOINT=minio
      - MINIO_PORT=9000
      - MINIO_ACCESS_KEY=minioadmin
      - MINIO_SECRET_KEY=minioadmin
      - REDIS_URL=redis://redis:6379
    depends_on:
      - minio
      - redis

  search-service:
    build: ./backend/search-service
    ports:
      - "3008:3008"
    environment:
      - NODE_ENV=development
      - PORT=3008
      - ELASTICSEARCH_URL=http://elasticsearch:9200
      - REDIS_URL=redis://redis:6379
      - RABBITMQ_URL=amqp://admin:password@rabbitmq:5672
    depends_on:
      - elasticsearch
      - redis
      - rabbitmq

  analytics-service:
    build: ./backend/analytics-service
    ports:
      - "3009:3009"
    environment:
      - NODE_ENV=development
      - PORT=3009
      - MONGODB_URL=mongodb://admin:password@mongodb:27017/securebook
      - RABBITMQ_URL=amqp://admin:password@rabbitmq:5672
    depends_on:
      - mongodb
      - rabbitmq

  story-service:
    build: ./backend/story-service
    ports:
      - "3010:3010"
    environment:
      - NODE_ENV=development
      - PORT=3010
      - MONGODB_URL=mongodb://admin:password@mongodb:27017/securebook
      - REDIS_URL=redis://redis:6379
      - MINIO_ENDPOINT=minio
      - MINIO_PORT=9000
    depends_on:
      - mongodb
      - redis
      - minio

  # Frontend
  frontend:
    build: ./frontend
    ports:
      - "3100:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:3000
      - NEXT_PUBLIC_SOCKET_URL=http://localhost:3004
    depends_on:
      - api-gateway

  # Monitoring
  prometheus:
    image: prom/prometheus:latest
    ports:
      - "9090:9090"
    volumes:
      - ./infrastructure/prometheus/prometheus.yml:/etc/prometheus/prometheus.yml
      - prometheus_data:/prometheus
    command:
      - '--config.file=/etc/prometheus/prometheus.yml'

  grafana:
    image: grafana/grafana:latest
    ports:
      - "3200:3000"
    environment:
      - GF_SECURITY_ADMIN_PASSWORD=admin
    volumes:
      - grafana_data:/var/lib/grafana
      - ./infrastructure/grafana/dashboards:/etc/grafana/provisioning/dashboards
    depends_on:
      - prometheus

volumes:
  postgres_data:
  mongodb_data:
  redis_data:
  cassandra_data:
  elasticsearch_data:
  rabbitmq_data:
  minio_data:
  prometheus_data:
  grafana_data:
```

---

### Phase 14: Environment Configuration

**Generate `.env.example` in root:**

```env
# Application
NODE_ENV=development
APP_NAME=Securebook

# API Gateway
API_GATEWAY_PORT=3000
API_GATEWAY_URL=http://localhost:3000

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_SOCKET_URL=http://localhost:3004

# Databases
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=securebook
POSTGRES_USER=admin
POSTGRES_PASSWORD=password

MONGODB_URL=mongodb://admin:password@localhost:27017/securebook

REDIS_HOST=localhost
REDIS_PORT=6379

CASSANDRA_HOSTS=localhost
CASSANDRA_KEYSPACE=securebook

ELASTICSEARCH_URL=http://localhost:9200

# RabbitMQ
RABBITMQ_URL=amqp://admin:password@localhost:5672
RABBITMQ_MANAGEMENT_URL=http://localhost:15672

# MinIO / S3
MINIO_ENDPOINT=localhost
MINIO_PORT=9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin
MINIO_BUCKET=securebook

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d

# Email (SendGrid/AWS SES)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-password
EMAIL_FROM=noreply@securebook.com

# Push Notifications (Firebase)
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email
FIREBASE_PRIVATE_KEY=your-private-key

# WebRTC
TURN_SERVER_URL=turn:your-turn-server.com:3478
TURN_USERNAME=username
TURN_PASSWORD=password
STUN_SERVER_URL=stun:stun.l.google.com:19302

# Monitoring
PROMETHEUS_PORT=9090
GRAFANA_PORT=3200

# Rate Limiting
RATE_LIMIT_WINDOW=15 # minutes
RATE_LIMIT_MAX=100 # requests

# Upload Limits
MAX_FILE_SIZE=50 # MB
MAX_VIDEO_SIZE=500 # MB
```

---

### Phase 15: Dockerfile for Each Service

**Generate Dockerfile template for each microservice:**

```dockerfile
FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build TypeScript
RUN npm run build

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s \
  CMD node healthcheck.js || exit 1

# Start application
CMD ["npm", "start"]
```

---

### Phase 16: RabbitMQ Queue Setup

**Generate RabbitMQ configuration script:**

Create queues and exchanges:
- **Exchange**: `securebook.events` (topic)
- **Queues**:
  - `post.notifications`
  - `friend.notifications`
  - `message.notifications`
  - `call.notifications`
  - `mention.notifications`
  - `analytics.events`
  - `search.indexing`

**Routing keys:**
- `post.created`
- `post.liked`
- `post.commented`
- `friend.request_sent`
- `friend.request_accepted`
- `message.sent`
- `call.missed`
- `user.mentioned`

---

### Phase 17: Testing Setup

#### 17.1 Unit Tests
Generate unit tests for each service using Jest:
- Test all service methods
- Mock database calls
- Test validation
- Test error handling

#### 17.2 Integration Tests
Generate integration tests:
- Test API endpoints
- Test database operations
- Test RabbitMQ messaging
- Test WebSocket connections

#### 17.3 E2E Tests
Generate E2E tests using Playwright:
- User registration and login flow
- Post creation and interaction
- Messaging flow
- Friend connection flow

---

### Phase 18: Documentation

#### 18.1 Generate `README.md`
Comprehensive README with:
- Project overview
- Architecture diagram
- Setup instructions
- Running locally
- Running with Docker
- Environment variables
- API documentation link

#### 18.2 Generate `docs/API.md`
Complete API documentation for all endpoints:
- Authentication endpoints
- User endpoints
- Post endpoints
- Messaging endpoints
- All other service endpoints
- Request/response examples
- Error codes

#### 18.3 Generate `docs/ARCHITECTURE.md`
Detailed architecture documentation:
- System overview
- Microservices architecture
- Database schema
- Message queue flows
- Real-time communication
- Security implementation
- Scaling strategy

---

### Phase 19: CI/CD Pipeline

**Generate `.github/workflows/ci.yml`:**

```yaml
name: CI Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
      
      redis:
        image: redis:7
        options: >-
          --health-cmd "redis-cli ping"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run tests
        run: npm test
      
      - name: Build
        run: npm run build
  
  docker:
    runs-on: ubuntu-latest
    needs: test
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Build Docker images
        run: docker-compose build
      
      - name: Run Docker containers
        run: docker-compose up -d
      
      - name: Health check
        run: |
          sleep 30
          curl -f http://localhost:3000/health || exit 1
```

---

### Phase 20: Monitoring & Logging

#### 20.1 Prometheus Configuration
Generate `infrastructure/prometheus/prometheus.yml`:
```yaml
global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'api-gateway'
    static_configs:
      - targets: ['api-gateway:3000']
  
  - job_name: 'user-service'
    static_configs:
      - targets: ['user-service:3001']
  
  # Add all services...
```

#### 20.2 Grafana Dashboards
Generate Grafana dashboard JSONs for:
- Service health metrics
- Request rate and latency
- Database performance
- RabbitMQ queue depth
- Error rates
- User activity

---

## 📝 Implementation Checklist

Use this checklist to track implementation progress:

### Backend Core
- [ ] API Gateway with routing and authentication
- [ ] User Service with auth and profiles
- [ ] Post Service with CRUD operations
- [ ] Feed Service with ranking algorithm
- [ ] Messaging Service with E2E encryption
- [ ] Notification Service with push notifications
- [ ] Call Service with WebRTC signaling
- [ ] Media Service with image/video processing
- [ ] Search Service with Elasticsearch
- [ ] Analytics Service with event tracking
- [ ] Story Service with auto-expiry

### Real-time Features
- [ ] Socket.io integration for messaging
- [ ] Socket.io integration for notifications
- [ ] WebRTC for audio calls
- [ ] WebRTC for video calls
- [ ] Typing indicators
- [ ] Online presence
- [ ] Read receipts

### Message Queue Integration
- [ ] RabbitMQ setup and configuration
- [ ] Event publishers in each service
- [ ] Event consumers for notifications
- [ ] Event consumers for analytics
- [ ] Event consumers for search indexing

### Databases
- [ ] PostgreSQL schema and migrations
- [ ] MongoDB schema
- [ ] Redis caching strategy
- [ ] Cassandra/ScyllaDB for time-series
- [ ] Elasticsearch indices

### Frontend
- [ ] Authentication UI (login/register)
- [ ] News feed with infinite scroll
- [ ] Post creation and interactions
- [ ] Messaging interface
- [ ] Video/audio call UI
- [ ] Notification center
- [ ] User profile pages
- [ ] Search interface
- [ ] Settings and privacy

### Security
- [ ] JWT authentication
- [ ] Password hashing with bcrypt/argon2
- [ ] E2E encryption for messages
- [ ] Rate limiting
- [ ] CORS configuration
- [ ] Input validation
- [ ] SQL injection prevention
- [ ] XSS prevention

### DevOps
- [ ] Docker Compose for development
- [ ] Dockerfiles for all services
- [ ] Kubernetes manifests (optional)
- [ ] CI/CD pipeline
- [ ] Monitoring with Prometheus
- [ ] Dashboards with Grafana
- [ ] Centralized logging with ELK

### Testing
- [ ] Unit tests for all services
- [ ] Integration tests
- [ ] E2E tests
- [ ] Load testing
- [ ] Security testing

### Documentation
- [ ] README with setup instructions
- [ ] API documentation
- [ ] Architecture documentation
- [ ] Deployment guide
- [ ] Contributing guidelines

---

## 🎨 UI/UX Design Guidelines

### Color Scheme
```
Primary: #1877F2 (Facebook Blue)
Secondary: #42B72A (Green)
Accent: #FF6B6B (Red for important actions)
Background: #F0F2F5 (Light Gray)
Dark Mode: #18191A (Dark Gray)
Text: #050505 (Almost Black)
Text Secondary: #65676B (Gray)
```

### Design Principles
1. Clean and minimalist interface
2. Consistent spacing (8px grid)
3. Clear visual hierarchy
4. Accessible (WCAG 2.1 AA)
5. Responsive (mobile-first)
6. Fast and smooth animations
7. Loading states for all async operations
8. Error states with helpful messages

---

## 🔐 Security Best Practices

1. **Never commit sensitive data** (use .env files)
2. **Use parameterized queries** (prevent SQL injection)
3. **Sanitize user input** (prevent XSS)
4. **Implement rate limiting** (prevent brute force)
5. **Use HTTPS in production**
6. **Implement CSRF protection**
7. **Secure headers with Helmet**
8. **Regular security audits**
9. **Keep dependencies updated**
10. **Implement proper logging** (but don't log sensitive data)

---

## 🚀 Deployment Strategy

### Development
```bash
docker-compose up
```

### Staging
```bash
docker-compose -f docker-compose.prod.yml up
```

### Production (Kubernetes)
```bash
kubectl apply -f infrastructure/kubernetes/
```

---

## 📊 Performance Optimization

1. **Database Indexing**: Index all frequently queried columns
2. **Caching**: Use Redis for frequently accessed data
3. **CDN**: Serve static assets via CDN
4. **Lazy Loading**: Load images and content on demand
5. **Code Splitting**: Split frontend code into chunks
6. **Compression**: Use gzip/brotli compression
7. **Database Connection Pooling**: Reuse connections
8. **Horizontal Scaling**: Scale microservices independently
9. **Load Balancing**: Distribute traffic across instances
10. **Monitoring**: Track performance metrics continuously

---

## 🎯 Success Criteria

The application is complete when:

1. ✅ All microservices are running and communicating
2. ✅ Users can register, login, and manage profiles
3. ✅ Users can create posts with media
4. ✅ News feed displays personalized content
5. ✅ Real-time messaging works with encryption
6. ✅ Video/audio calls work peer-to-peer
7. ✅ Notifications are delivered in real-time
8. ✅ Search functionality works across users and posts
9. ✅ Analytics tracking is operational
10. ✅ All tests pass (unit, integration, E2E)
11. ✅ Application is containerized and deployable
12. ✅ Monitoring and logging are configured
13. ✅ Documentation is complete

---

## 🔧 Troubleshooting Guide

### Common Issues

**Database Connection Failed**
- Check if database containers are running
- Verify connection strings in .env
- Check network connectivity between services

**RabbitMQ Connection Error**
- Ensure RabbitMQ container is healthy
- Verify RABBITMQ_URL in .env
- Check queue and exchange configuration

**WebSocket Connection Failed**
- Verify CORS configuration
- Check Socket.io client URL
- Ensure websocket proxy is configured in nginx

**Media Upload Failed**
- Check MinIO/S3 credentials
- Verify bucket exists and is accessible
- Check file size limits

---

## 📚 Additional Resources

- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [Next.js Documentation](https://nextjs.org/docs)
- [Socket.io Documentation](https://socket.io/docs/)
- [RabbitMQ Tutorials](https://www.rabbitmq.com/tutorials)
- [WebRTC Samples](https://webrtc.github.io/samples/)
- [Microservices Patterns](https://microservices.io/patterns/)

---

## 🎓 Learning Path

For developers new to this stack:

1. **Week 1-2**: Node.js, Express, TypeScript basics
2. **Week 3-4**: PostgreSQL, MongoDB, Redis
3. **Week 5-6**: Microservices architecture
4. **Week 7-8**: RabbitMQ and message queues
5. **Week 9-10**: Socket.io and real-time communication
6. **Week 11-12**: WebRTC for video/audio calls
7. **Week 13-14**: Docker and container orchestration
8. **Week 15-16**: Next.js and React
9. **Week 17-18**: Testing and CI/CD
10. **Week 19-20**: Production deployment and monitoring

---

## 🤝 Contribution Guidelines

When implementing this project:

1. Follow TypeScript strict mode
2. Write meaningful commit messages
3. Add tests for new features
4. Update documentation
5. Use ESLint and Prettier
6. Create feature branches
7. Submit pull requests for review
8. Keep services decoupled
9. Use async/await (avoid callbacks)
10. Handle errors properly

---

## 📝 Final Notes

This is a comprehensive prompt designed for Cursor IDE to build Securebook from scratch. Generate each component systematically, ensuring:

- **Type safety** with TypeScript throughout
- **Error handling** in all async operations
- **Validation** for all user inputs
- **Logging** for debugging and monitoring
- **Comments** for complex logic
- **Modularity** for maintainability
- **Scalability** for growth
- **Security** as a priority

Start with Phase 1 and proceed sequentially. Each phase builds upon the previous one. Test thoroughly at each stage before moving forward.

Good luck building Securebook! 🚀
