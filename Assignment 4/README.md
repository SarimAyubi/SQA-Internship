# Assignment No. 4 – API Testing (Postman & Apache JMeter)

## Project Overview
This repository contains the functional API test suite and basic performance test plan for the **JSONPlaceholder** public REST API (`https://jsonplaceholder.typicode.com`).

## Deliverables Included
- `JSONPlaceholder_API_Testing.postman_collection.json` – Postman collection with GET, POST, PUT, and DELETE requests and automated JavaScript test assertions.
- `JSONPlaceholder.postman_environment.json` – Postman environment defining `baseUrl` and `postId`.
- `JSONPlaceholder_LoadTest.jmx` – Apache JMeter load test plan (10 users, 5s ramp-up, 5 loops).
- `screenshots/` – Screenshots of Postman Collection Runner results and JMeter Summary Report / View Results Tree.

## How to Run the Postman Tests
1. Open **Postman**.
2. Click **Import** and select both `JSONPlaceholder_API_Testing.postman_collection.json` and `JSONPlaceholder.postman_environment.json`.
3. Select **JSONPlaceholder Environment** from the top-right environment dropdown.
4. Click on the **JSONPlaceholder API Testing** collection, select **Run**, and click **Run JSONPlaceholder API Testing**.
5. Verify that all test assertions pass (status codes, response time < 2000ms, JSON schema keys, and field values).

## How to Run the JMeter Load Test
1. Open **Apache JMeter** (`jmeter.bat` on Windows or `jmeter` on Linux/macOS).
2. Click **File -> Open** and select `JSONPlaceholder_LoadTest.jmx`.
3. Click the **Start (green play)** button in the toolbar to run the test (10 threads, 5s ramp-up, 5 loops = 50 total requests).
4. Inspect the **View Results Tree** listener to confirm individual requests return HTTP `200 OK`.
5. Inspect the **Summary Report** listener to analyze **Average Response Time (ms)**, **Throughput (requests/sec)**, and **Error %**.

## Performance Analysis
- **Response Time:** Review the Average, Min, and Max columns in the Summary Report after execution to confirm latency remains acceptable under concurrent load.
- **Throughput:** Check requests per second handled by the endpoint across the 50 total samples.
- **Error Rate:** Confirm `Error %` is `0.00%`.

*Note: JSONPlaceholder is a fake REST API; POST, PUT, and DELETE operations return simulated success responses without persisting changes on the server.*