import requests
import sys
from datetime import datetime
import json

class KioskAPITester:
    def __init__(self, base_url="https://document-hub-127.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                except:
                    print(f"   Response: {response.text[:100]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    "test": name,
                    "endpoint": endpoint,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "endpoint": endpoint,
                "error": str(e)
            })
            return False, {}

    def test_health_check(self):
        """Test health check endpoint"""
        success, response = self.run_test(
            "Health Check",
            "GET",
            "api/health",
            200
        )
        if success:
            assert 'status' in response, "Health check should return status"
            assert response['status'] == 'healthy', "Status should be healthy"
            print(f"   Health status: {response['status']}")
        return success

    def test_root_endpoint(self):
        """Test root API endpoint"""
        success, response = self.run_test(
            "Root API Endpoint",
            "GET",
            "api/",
            200
        )
        if success:
            assert 'message' in response, "Root should return message"
            print(f"   API Message: {response['message']}")
        return success

    def test_menu_items(self):
        """Test menu items endpoint"""
        success, response = self.run_test(
            "Menu Items",
            "GET",
            "api/menu",
            200
        )
        if success:
            assert isinstance(response, list), "Menu should return a list"
            assert len(response) == 10, f"Should have 10 menu items, got {len(response)}"
            
            # Check required menu items
            expected_ids = ['admin', 'rukovodstvo', 'grafik', 'profsoyuz', 'struktura', 
                          'kontakty', 'sait', 'produkciya', 'video-mode', 'doc-schedule']
            actual_ids = [item['id'] for item in response]
            
            for expected_id in expected_ids:
                assert expected_id in actual_ids, f"Missing menu item: {expected_id}"
            
            # Check structure of first item
            first_item = response[0]
            required_fields = ['id', 'name_ru', 'name_en', 'icon']
            for field in required_fields:
                assert field in first_item, f"Menu item missing field: {field}"
            
            print(f"   Found {len(response)} menu items with correct structure")
        return success

    def test_status_check_create(self):
        """Test creating a status check"""
        test_data = {
            "client_name": f"test_client_{datetime.now().strftime('%H%M%S')}"
        }
        
        success, response = self.run_test(
            "Create Status Check",
            "POST",
            "api/status",
            200,
            data=test_data
        )
        
        if success:
            assert 'id' in response, "Status check should return ID"
            assert 'client_name' in response, "Status check should return client_name"
            assert response['client_name'] == test_data['client_name'], "Client name should match"
            print(f"   Created status check with ID: {response['id']}")
            return response['id']
        return None

    def test_status_check_list(self):
        """Test getting status checks list"""
        success, response = self.run_test(
            "Get Status Checks",
            "GET",
            "api/status",
            200
        )
        
        if success:
            assert isinstance(response, list), "Status checks should return a list"
            print(f"   Found {len(response)} status checks")
        return success

def main():
    print("🚀 Starting БГКСО Kiosk API Tests")
    print("=" * 50)
    
    # Setup
    tester = KioskAPITester()
    
    # Run tests in order
    tests = [
        tester.test_health_check,
        tester.test_root_endpoint,
        tester.test_menu_items,
        tester.test_status_check_create,
        tester.test_status_check_list,
    ]
    
    for test in tests:
        try:
            test()
        except Exception as e:
            print(f"❌ Test failed with exception: {str(e)}")
            tester.failed_tests.append({
                "test": test.__name__,
                "error": str(e)
            })

    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for failure in tester.failed_tests:
            print(f"   - {failure['test']}: {failure.get('error', 'Status code mismatch')}")
    
    success_rate = (tester.tests_passed / tester.tests_run * 100) if tester.tests_run > 0 else 0
    print(f"📈 Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())