# Totle Topic Retrieval API – Backend Developer Intern (Round 1 Submission)

This project implements a simple Node.js and Express API that retrieves topic data from a local JSON file. The API supports searching for topics by name and includes optional alphabetical sorting. This project is built according to the specifications given in the Totle Round 1 assignment.

## Project Overview

The API reads from a `topics.json` file and provides a single endpoint that returns:
1. All topics by default,
2. Filtered topics when a search query is provided,
3. Sorted topics when the `sort=name` parameter is used.

All error cases are handled and returned in JSON format.

## How to Run the Project

1. Open the project folder in Visual Studio Code.
2. Install dependencies using:
   npm install

3. Start the development server using:
   npm run dev

4. The server will run at:
   http://localhost:3000

## API Endpoint

GET /api/topics?search=<query>&sort=name

### Query Parameters
- search (optional): Filters topics by matching the provided text in the topic name. The search is case-insensitive.
- sort (optional): Use sort=name to sort topics alphabetically.

## Example Requests

1. Get all topics:
   http://localhost:3000/api/topics

2. Search for topics containing "node":
   http://localhost:3000/api/topics?search=node

3. Sort topics alphabetically:
   http://localhost:3000/api/topics?sort=name

4. Search and sort together:
   http://localhost:3000/api/topics?search=js&sort=name

## Folder Structure

api/
├── server.js
├── topics.json
├── package.json
├── package-lock.json
└── README.md

## Workflow Summary

1. The Express server starts on port 3000.
2. When `/api/topics` is requested, the server reads `topics.json`.
3. If a search query is present, topics are filtered by name.
4. If `sort=name` is included, the results are sorted alphabetically.
5. The final list is returned as JSON.
6. Any server or file errors are returned with appropriate status codes.

## Video Demonstration Requirement

Record a 1–2 minute video that includes:
- Starting the server,
- Showing server.js and topics.json,
- Demonstrating API requests in the browser,
- Showing your GitHub repository.

## GitHub Repository

Add your repository link here after pushing the project:

https://github.com/<your-username>/totle-topic-api

## Author

Sneha S. Nair
