
# Testing automatic Jenkins CI/CD trigger
from app import app, check_password


def test_weak_password():
    strength, _ = check_password("abc")
    assert strength == "Weak"


def test_medium_password():
    strength, _ = check_password("Hello123")
    assert strength == "Medium"


def test_strong_password():
    strength, _ = check_password("Hello@123")
    assert strength == "Strong"


def test_missing_special_character():
    _, suggestions = check_password("Hello123")
    assert "Add special characters" in suggestions


def test_missing_uppercase():
    _, suggestions = check_password("hello@123")
    assert "Add uppercase letters" in suggestions


def test_homepage_loads():
    client = app.test_client()
    response = client.get("/")
    assert response.status_code == 200
    assert b"Password Strength" in response.data
