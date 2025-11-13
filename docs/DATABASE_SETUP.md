# Database Setup

## MySQL Installation

### Windows
1. Download MySQL Community Server from https://dev.mysql.com/downloads/mysql/
2. Run the installer
3. Configure MySQL Server (port 3306, default)
4. Start MySQL Service

### macOS
```bash
brew install mysql
brew services start mysql
mysql_secure_installation
```

### Linux (Ubuntu)
```bash
sudo apt-get install mysql-server
sudo mysql_secure_installation
```

## Database Creation

```bash
# Connect to MySQL
mysql -u root -p

# Create database
CREATE DATABASE savemore_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Create user
CREATE USER 'savemore_user'@'localhost' IDENTIFIED BY 'strong_password';

# Grant privileges
GRANT ALL PRIVILEGES ON savemore_db.* TO 'savemore_user'@'localhost';
FLUSH PRIVILEGES;

# Exit
EXIT;
```

## Update .env

Update `backend/.env` with:
```
DATABASE_URL=mysql+pymysql://savemore_user:strong_password@localhost:3306/savemore_db
```

## Run Migrations

```bash
cd backend
alembic upgrade head
```

## Verify Tables

```bash
mysql -u savemore_user -p savemore_db
SHOW TABLES;
DESCRIBE users;
```

## Sample Data (Optional)

For testing purposes, you can populate sample data:

```sql
INSERT INTO users (username, email, password_hash, full_name, phone, date_of_birth)
VALUES ('testuser', 'test@example.com', '$2b$12$...', 'Test User', '+91 98765 43210', '1995-05-15');
```

## Troubleshooting

### Connection Error
- Ensure MySQL is running: `mysql -u root -p`
- Check DATABASE_URL format in .env

### Permission Denied
- Verify user privileges: `SHOW GRANTS FOR 'savemore_user'@'localhost';`

### Table Issues
- Drop and recreate: `DROP DATABASE savemore_db; CREATE DATABASE savemore_db;`
- Re-run migrations
