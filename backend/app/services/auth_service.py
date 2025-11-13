from sqlalchemy.orm import Session
from app.models.models import User
from app.core.security import hash_password, verify_password, create_access_token, create_refresh_token
from app.schemas.schemas import UserRegisterRequest
from datetime import datetime


class AuthService:
    """Authentication service."""
    
    @staticmethod
    def register_user(db: Session, user_data: UserRegisterRequest) -> dict:
        """Register a new user."""
        # Check if user already exists
        if db.query(User).filter(User.username == user_data.username).first():
            raise ValueError("Username already exists")
        if db.query(User).filter(User.email == user_data.email).first():
            raise ValueError("Email already exists")
        
        # Create new user with defaults for optional fields
        user = User(
            username=user_data.username,
            email=user_data.email,
            password_hash=hash_password(user_data.password),
            full_name=user_data.full_name or user_data.username,
            phone=user_data.phone or "Not provided",
            date_of_birth=user_data.date_of_birth or datetime(1990, 1, 1).date(),
        )
        
        db.add(user)
        db.commit()
        db.refresh(user)
        
        # Generate tokens
        access_token = create_access_token({"sub": str(user.id), "username": user.username})
        refresh_token = create_refresh_token({"sub": str(user.id)})
        
        return {
            "user_id": user.id,
            "access_token": access_token,
            "refresh_token": refresh_token,
            "username": user.username,
            "email": user.email,
        }
    
    @staticmethod
    def login_user(db: Session, username: str, password: str) -> dict:
        """Login a user."""
        user = db.query(User).filter(User.username == username).first()
        if not user or not verify_password(password, user.password_hash):
            raise ValueError("Invalid username or password")
        
        # Generate tokens
        access_token = create_access_token({"sub": str(user.id), "username": user.username})
        refresh_token = create_refresh_token({"sub": str(user.id)})
        
        return {
            "user_id": user.id,
            "access_token": access_token,
            "refresh_token": refresh_token,
            "username": user.username,
            "email": user.email,
        }
    
    @staticmethod
    def get_user_by_id(db: Session, user_id: int) -> User:
        """Get user by ID."""
        return db.query(User).filter(User.id == user_id).first()
