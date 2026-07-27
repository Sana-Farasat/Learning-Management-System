from models.models import User

def create_instructor(client, db):
    resp = client.post("/auth/register", json={
        "email": "instructor@test.com",
        "password": "pass123",
        "name": "Instructor"
    })
    token = resp.json()["access_token"]
    user = db.query(User).filter(User.email == "instructor@test.com").first()
    user.role = "instructor"
    db.commit()
    return token

def get_student_token(client):
    resp = client.post("/auth/register", json={
        "email": "student@test.com",
        "password": "pass123",
        "name": "Student"
    })
    return resp.json()["access_token"]

def test_get_all_courses_empty(client):
    response = client.get("/courses/")
    assert response.status_code == 200
    assert response.json() == []

def test_create_course_as_instructor(client, db):
    token = create_instructor(client, db)
    response = client.post(
        "/courses/",
        json={"title": "Test Course", "description": "A test course"},
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Test Course"
    assert data["description"] == "A test course"
    assert "id" in data
    assert "instructor_id" in data

def test_create_course_as_non_instructor(client, db):
    token = get_student_token(client)
    response = client.post(
        "/courses/",
        json={"title": "Unauthorized", "description": "Should fail"},
        headers={"Authorization": f"Bearer {token}"}
    )
    assert response.status_code == 403

def test_create_course_unauthenticated(client):
    response = client.post(
        "/courses/",
        json={"title": "No Auth", "description": "Should fail"}
    )
    assert response.status_code == 401

def test_get_all_courses_with_data(client, db):
    token = create_instructor(client, db)
    client.post(
        "/courses/",
        json={"title": "Course 1", "description": "First"},
        headers={"Authorization": f"Bearer {token}"}
    )
    client.post(
        "/courses/",
        json={"title": "Course 2", "description": "Second"},
        headers={"Authorization": f"Bearer {token}"}
    )
    response = client.get("/courses/")
    assert response.status_code == 200
    assert len(response.json()) == 2

def test_get_course_by_id(client, db):
    token = create_instructor(client, db)
    create_resp = client.post(
        "/courses/",
        json={"title": "Specific Course", "description": "Find me"},
        headers={"Authorization": f"Bearer {token}"}
    )
    course_id = create_resp.json()["id"]
    response = client.get(f"/courses/{course_id}")
    assert response.status_code == 200
    assert response.json()["title"] == "Specific Course"

def test_get_course_not_found(client):
    response = client.get("/courses/99999")
    assert response.status_code == 404

def test_enroll_in_course(client, db):
    token = create_instructor(client, db)
    create_resp = client.post(
        "/courses/",
        json={"title": "Enrollable", "description": "Join me"},
        headers={"Authorization": f"Bearer {token}"}
    )
    course_id = create_resp.json()["id"]
    student_token = get_student_token(client)
    response = client.post(
        f"/courses/{course_id}/enroll",
        headers={"Authorization": f"Bearer {student_token}"}
    )
    assert response.status_code == 200
    assert "enrolled" in response.json()["message"].lower()

def test_enroll_duplicate(client, db):
    token = create_instructor(client, db)
    create_resp = client.post(
        "/courses/",
        json={"title": "Duplicate", "description": "Enroll twice"},
        headers={"Authorization": f"Bearer {token}"}
    )
    course_id = create_resp.json()["id"]
    student_token = get_student_token(client)
    client.post(
        f"/courses/{course_id}/enroll",
        headers={"Authorization": f"Bearer {student_token}"}
    )
    response = client.post(
        f"/courses/{course_id}/enroll",
        headers={"Authorization": f"Bearer {student_token}"}
    )
    assert response.status_code == 400
    assert "already enrolled" in response.json()["detail"].lower()

def test_enroll_nonexistent_course(client, db):
    student_token = get_student_token(client)
    response = client.post(
        "/courses/99999/enroll",
        headers={"Authorization": f"Bearer {student_token}"}
    )
    assert response.status_code == 404

def test_enroll_unauthenticated(client):
    response = client.post("/courses/1/enroll")
    assert response.status_code == 401
