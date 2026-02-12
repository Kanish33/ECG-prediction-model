import requests

def test_backend():
    """Test if the backend server is running and responding"""
    base_url = "http://localhost:5000"
    
    print("Testing backend server...")
    
    # Test GET endpoint
    try:
        response = requests.get(f"{base_url}/api/test")
        print("\nGET /api/test:")
        print(response.json())
    except Exception as e:
        print(f"Error testing GET endpoint: {e}")
    
    # Test POST endpoint
    try:
        test_data = {
            "age": 25,
            "sex": 1,
            "height": 175,
            "weight": 70
        }
        
        response = requests.post(
            f"{base_url}/api/predict",
            json=test_data
        )
        print("\nPOST /api/predict:")
        print(response.json())
    except Exception as e:
        print(f"Error testing POST endpoint: {e}")

if __name__ == "__main__":
    test_backend() 