// ============================================================
//  todos.js - the page where the CRUD happens
// ============================================================

// Get the elements we need from todos.html
//   greeting, logoutButton, todoForm, todoText, todoList, message

// ------------------------------------------------------------
// loadUser()   -  GET /api/auth/me
//   if it returns 401, send the visitor to /login.html
//   otherwise show "Hello, <username>"
// ------------------------------------------------------------

// ------------------------------------------------------------
// loadTodos()  -  READ    GET /api/todos
//   empty the list, then build one <li> per todo
//   each <li> gets an Edit button and a Delete button
// ------------------------------------------------------------

// ------------------------------------------------------------
// todoForm submit  -  CREATE   POST /api/todos
// ------------------------------------------------------------

// ------------------------------------------------------------
// editTodo(id, oldText)  -  UPDATE   PUT /api/todos/:id
//   use prompt("Edit todo:", oldText)
// ------------------------------------------------------------

// ------------------------------------------------------------
// deleteTodo(id)  -  DELETE   DELETE /api/todos/:id
//   use confirm("Are you sure you want to delete this todo?")
// ------------------------------------------------------------

// ------------------------------------------------------------
// logoutButton click  -  POST /api/auth/logout
// ------------------------------------------------------------

// Finally, run loadUser() and loadTodos() when the page opens
