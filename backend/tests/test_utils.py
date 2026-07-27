from utils import hash_password, verify_password, create_access_token
from jose import jwt
import os

def test_hash_and_verify_password():
    password = "testpassword123"
    hashed = hash_password(password)
    assert hashed != password
    assert verify_password(password, hashed)

def test_verify_wrong_password():
    hashed = hash_password("correctpassword")
    assert not verify_password("wrongpassword", hashed)

def test_hash_truncates_long_password():
    long_pw = "a" * 100
    hashed = hash_password(long_pw)
    assert verify_password("a" * 72, hashed)
    assert verify_password("a" * 100, hashed)

def test_create_access_token():
    data = {"sub": "test@example.com"}
    token = create_access_token(data)
    payload = jwt.decode(token, os.getenv("SECRET_KEY"), algorithms=["HS256"])
    assert payload["sub"] == "test@example.com"
