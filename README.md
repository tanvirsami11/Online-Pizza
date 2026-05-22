It is a web application where customers order pizzas 
online and admins can manage those orders. 

# Project Overview

Customers can see the menu, add pizzas the cart and place 
an order. On the othe rpage admins can view the orders, update the status 
and delete an order. All data will be saved in t local JSON file.


# System Requirements

- version 16 or higher Node.js 
- A web browser


## Installation and Running

1. Clone the repository:
   git clone https://github.com/YOUR_USERNAME/pizza-ordering-system.git

2. Go into the project folder:
   cd pizza-ordering-system

3. Install dependencies:
   npm install

4. Start the server:
   npm start

5. Open the browser and ccheck:
   http://localhost:3000

   Admin page:
   http://localhost:3000/admin.html

# Troubleshooting

- problemmwith Node.js then it may not be installed, download 
  it from https://nodejs.org

- "Port 3000 already in use" → another app is using that port, 
  close it or change PORT in server.js

- Admin page shows "Loading..."  → make sure the server 
  is running and npm is installed

- Orders not saving → make sure the data folder exists and 
  orders.json is inside it


# Additional Notes

- No database setup needed, everything is stored in data/orders.json
- To change the port edit the PORT variable in server.js