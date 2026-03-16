// Get the client
const mysql = require('mysql2');

// Create the connection to database
// Note to change the password first execute USE DATABASE;
const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '123',
  database: 'test'
});

connection.connect((err) => {
  if (err) {
    console.error("Connection failed:", err);
    return;
  }

  console.log("Connected to MySQL!");
});


connection.execute(`CREATE TABLE delivery_routes (
    route_id INT AUTO_INCREMENT PRIMARY KEY,
    route_name VARCHAR(100),
    start_location VARCHAR(100),
    end_location VARCHAR(100),
    distance_km DECIMAL(6,2),
    estimated_time_minutes INT)`, (err) => {
        if (err) {
            console.error(err);
            return;
        }

        console.log("route table created");
    });
// connection.query(
//   'SELECT * FROM Employees',
//   function (err, results, fields) {
//     const firstEntry = results[0];
//     console.log(firstEntry.id);
//   }
// );

// A simple SELECT query
// connection.query(
//   'SELECT * FROM `table` WHERE `name` = "Page" AND `age` > 45',
//   function (err, results, fields) {
//     console.log(results); // results contains rows returned by server
//     console.log(fields); // fields contains extra meta data about results, if available
//   }
// );

// // Using placeholders
// connection.query(
//   'SELECT * FROM `table` WHERE `name` = ? AND `age` > ?',
//   ['Page', 45],
//   function (err, results) {
//     console.log(results);

//     // Close the connection
//     connection.end();
//   }
// );