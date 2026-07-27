from unittest.mock import patch, AsyncMock

@patch("routers.ai.Runner.run", new_callable=AsyncMock)
def test_ai_chat(mock_runner, client):
    mock_runner.return_value.final_output = "This is a test response"
    response = client.post("/ai/chat", json={
        "query": "What is Python?",
        "context": "Programming"
    })
    assert response.status_code == 200
    data = response.json()
    assert "response" in data
    assert data["response"] == "This is a test response"

@patch("routers.ai.Runner.run", new_callable=AsyncMock)
def test_ai_chat_without_context(mock_runner, client):
    mock_runner.return_value.final_output = "Response without context"
    response = client.post("/ai/chat", json={
        "query": "Hello"
    })
    assert response.status_code == 200
    assert response.json()["response"] == "Response without context"

@patch("routers.ai.Runner.run", side_effect=Exception("API error"))
def test_ai_chat_error(mock_runner, client):
    response = client.post("/ai/chat", json={
        "query": "Trigger error"
    })
    assert response.status_code == 200
    data = response.json()
    assert "error" in data["response"].lower()
