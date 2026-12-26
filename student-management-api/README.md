# Student Management REST API

A Node.js and Express API for creating, reading, updating, and deleting students. It uses an in-memory array and needs no database installation.

## Start

Install Node.js 18 or newer. In PowerShell, open this project folder and run

```powershell
npm ci
npm start
```

The server runs at http://localhost:3000. Keep the terminal open while testing. The API starts with two example students. Changes are lost when the server restarts.

## Files

- `src/students.js` contains the student router and CRUD operations.
- `src/app.js` connects the router to Express.
- `src/server.js` starts the server.
- `test/students.test.js` tests the endpoints.

## Test with Postman

| Method | URL | Action |
| --- | --- | --- |
| GET | http://localhost:3000/api/students | List students |
| GET | http://localhost:3000/api/students/1 | Read student 1 |
| POST | http://localhost:3000/api/students | Create a student |
| PUT | http://localhost:3000/api/students/1 | Update student 1 |
| DELETE | http://localhost:3000/api/students/1 | Delete student 1 |

For POST, select **Body → raw → JSON** and enter

```json
{
  "name": "Hana Tesfaye",
  "department": "Computer Science",
  "year": 1
}
```

For PUT, send the fields you want to change, such as `{"year":2}`.

Successful creation returns 201. Other successful operations return 200. Invalid input returns 400 and missing students return 404.

## Automated tests

Run `npm test` in a separate terminal. Tests start their own server on an available port.
