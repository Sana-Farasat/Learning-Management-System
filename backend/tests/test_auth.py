def test_register_user(client):
    response = client.post("/auth/register", json={
        "email": "test@example.com",
        "password": "testpass123",
        "name": "Test User"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"

def test_register_duplicate_email(client):
    client.post("/auth/register", json={
        "email": "dupe@example.com",
        "password": "testpass123",
        "name": "User One"
    })
    response = client.post("/auth/register", json={
        "email": "dupe@example.com",
        "password": "otherpass456",
        "name": "User Two"
    })
    assert response.status_code == 400
    assert "already registered" in response.json()["detail"].lower()

def test_login_success(client):
    client.post("/auth/register", json={
        "email": "login@example.com",
        "password": "mypassword",
        "name": "Login User"
    })
    response = client.post("/auth/login", data={
        "username": "login@example.com",
        "password": "mypassword"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data

def test_login_wrong_password(client):
    client.post("/auth/register", json={
        "email": "wrongpw@example.com",
        "password": "correctpass",
        "name": "User"
    })
    response = client.post("/auth/login", data={
        "username": "wrongpw@example.com",
        "password": "wrongpass"
    })
    assert response.status_code == 401

def test_login_nonexistent_user(client):
    response = client.post("/auth/login", data={
        "username": "nobody@example.com",
        "password": "somepass"
    })
    assert response.status_code == 401
