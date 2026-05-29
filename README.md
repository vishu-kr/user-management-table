# User Management Table

A React application that fetches user data from a public API and displays it in a searchable, sortable, and filterable table.

## Features

- Fetches user data from JSONPlaceholder API
- Displays users in a table format
- Search users by Name or Email
- Sort users by Name (A–Z and Z–A)
- Filter users by City
- Loading state handling
- Error state handling
- Empty state handling when no users are found

## API Used

https://jsonplaceholder.typicode.com/users

## Tech Stack

- React
- JavaScript (ES6+)
- Vite
- Fetch API
- CSS

## Project Setup

### Clone the Repository

```bash
git clone https://github.com/vishu-kr/user-management-table.git
cd user-management-table
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

## Project Structure

```text
src/
|-- services/
    |-- api.js
|-- App.jsx
|-- main.jsx
```

## Functionality

### Search

Users can search by:

- Name
- Email

### Sort

Users can sort names:

- A–Z
- Z–A

### Filter

Users can filter records by city using a dropdown.

## Author

Vishwajeet Kumar
