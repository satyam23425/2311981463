## Stage 1 – REST API Design

Base URL:
/api/v1/notifications

1. Get Notifications

GET /api/v1/notifications?userId=123&page=1&limit=10

Response:
{
  "notifications": [
    {
      "id": "1",
      "type": "event",
      "message": "New event available",
      "isRead": false,
      "createdAt": "2026-05-05T10:00:00Z"
    }
  ]
}

2. Mark as Read

PUT /api/v1/notifications/{id}/read

Response:
{
  "message": "Notification marked as read"
}

3. Create Notification

POST /api/v1/notifications

Request:
{
  "userId": "123",
  "type": "event",
  "message": "New event available"
}

Response:
{
  "message": "Notification created"
}

4. Delete Notification

DELETE /api/v1/notifications/{id}

Response:
{
  "message": "Notification deleted"
}

Real-time:
Use WebSockets for pushing notifications instantly to users.
## Stage 2 – Database Design

Database: PostgreSQL

Table: notifications

Columns:
- id (UUID, Primary Key)
- user_id (VARCHAR)
- type (ENUM: event, result, placement)
- message (TEXT)
- is_read (BOOLEAN)
- created_at (TIMESTAMP)

SQL:

CREATE TABLE notifications (
  id UUID PRIMARY KEY,
  user_id VARCHAR(50),
  type VARCHAR(20),
  message TEXT,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

Queries:

1. Insert Notification

INSERT INTO notifications (id, user_id, type, message)
VALUES ('uuid', '123', 'event', 'New event');

2. Get Notifications

SELECT * FROM notifications
WHERE user_id = '123'
ORDER BY created_at DESC
LIMIT 10;

Problems:
- Large data growth
- Slow queries

Solutions:
- Indexing
- Partitioning
- Archiving old data
## Stage 3 – Query Optimization

Problem:
Query is slow due to large data volume.

Existing Query:

SELECT * FROM notifications
WHERE studentID = 1042 AND isRead = false
ORDER BY createdAt DESC;

Issues:
- Full table scan
- No indexing

Optimized Solution:

1. Add Index

CREATE INDEX idx_notifications_user_read_time
ON notifications (studentID, isRead, createdAt DESC);

2. Optimized Query

SELECT id, message, type, createdAt
FROM notifications
WHERE studentID = 1042 AND isRead = false
ORDER BY createdAt DESC
LIMIT 20;

Why Faster:
- Index reduces scan time
- LIMIT reduces data load

Index Advice:
Adding index on every column is not effective because:
- Increases storage
- Slows inserts/updates

Better Approach:
Use composite index on frequently queried columns.
## Stage 4 – Performance Optimization

Problem:
Notifications are fetched on every page load for every student, causing high DB load and slow response time.

Solutions:

1. Caching (Redis / In-Memory Cache)
- Store frequently accessed notifications in cache
- Reduce repeated DB queries
- Tradeoff: Slight data staleness

2. Pagination / Lazy Loading
- Fetch limited notifications (e.g., 10–20 at a time)
- Improves response time and reduces DB load
- Tradeoff: Multiple API calls needed

3. Indexing
- Add indexes on:
  - user_id
  - timestamp
  - notification_type
- Speeds up query performance
- Tradeoff: Extra storage and slower writes

4. Read Replicas
- Use replicas for read-heavy operations
- Offloads traffic from primary DB
- Tradeoff: Eventual consistency

5. Push-Based Updates (WebSockets)
- Instead of polling, push notifications in real time
- Reduces unnecessary API calls
- Tradeoff: More complex implementation

Conclusion:
Best approach is combining caching + pagination + indexing for optimal performance.
## Stage 5 – Scalable Notification System

Problems in Given Implementation:
- Sequential execution (slow)
- No retry mechanism
- No fault tolerance
- If email fails → system breaks
- Not scalable for 50,000 users

Solution:

Use:
- Message Queue (Kafka / RabbitMQ)
- Asynchronous processing
- Retry mechanism
- Worker-based architecture

Improved Design:

1. Producer:
- Push all notification jobs to queue

2. Workers:
- Consume jobs independently
- Send email
- Save to DB
- Push to app

3. Retry Logic:
- Failed jobs are retried automatically

4. Parallel Processing:
- Multiple workers process jobs concurrently

Revised Pseudocode:

function notify_all(student_ids, message):
    for student_id in student_ids:
        push_to_queue(student_id, message)

worker_process():
    while true:
        job = get_job_from_queue()
        try:
            send_email(job.student_id, job.message)
            save_to_db(job.student_id, job.message)
            push_to_app(job.student_id, job.message)
        except:
            retry_job(job)

Key Improvements:
- High scalability
- Fault tolerance
- Faster execution
- Reliable delivery

Conclusion:
Queue-based asynchronous architecture ensures system is fast, reliable, and scalable.