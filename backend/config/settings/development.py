from .base import *

DEBUG = True

ALLOWED_HOSTS = []

# Using your .env for the Database URL
DATABASES = {
    'default': env.db('DATABASE_URL', default='postgres://hostel_admin:admin123@localhost:5432/hostel_hub_db')
}
CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]