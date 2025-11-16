# FeedMe - Food Ordering App

This is a complete food ordering web application built with React, Vite, and Tailwind CSS.

## Features

* **Full Menu:** Browse a complete, categorized menu with 145 items.
* **Veg/Non-Veg Filter:** Quickly filter the menu to see "All," "Veg," or "Non-Veg" items.
* **Category Navigation:** A floating "Browse Categories" button allows you to jump to any menu section.
* **Full Cart System:** Add items, adjust quantities, and see a running total.
* **Separate Cart Page:** A dedicated page to review your order.
* **Multi-Step Checkout:** A complete checkout modal with:
    * Payment method selection (COD, Card, UPI, QR Code)
    * Conditional forms for Card Details and UPI ID with validation.
    * QR code display.
    * Order confirmation and success message.
* **Editable User Profile:** A slide-out panel to view and edit user details (name, email, phone, address).
* **Dark Mode:** A toggle in the header to switch between light and dark themes.
* **Responsive Design:** Built with Tailwind CSS for a great experience on mobile and desktop.

## How to Run This Project Locally

1.  **Download Files:**
    * Create a new folder for your project (e.g., `feedme-app`).
    * Save all the files from our chat into this folder, making sure to follow the folder structure (e.g., `app.jsx`, `main.jsx`, and `index.css` should go inside a `src` folder).

2.  **Open a Terminal:**
    * Navigate into your new project folder:
        ```bash
        cd feedme-app
        ```

3.  **Install Dependencies:**
    * You'll need [Node.js](https://nodejs.org/) installed on your computer.
    * Run the following command to install React, Vite, Tailwind, and all other required packages:
        ```bash
        npm install
        ```

4.  **Run the Development Server:**
    * Once the installation is complete, start the app:
        ```bash
        npm run dev
        ```

5.  **View Your App:**
    * Open your web browser and go to the local address shown in the terminal (usually `http://localhost:5173`).

You should now see the complete "FeedMe" app running on your machine!

## How to Upload to GitHub

1.  **Create a New Repository:**
    * Go to [GitHub](https://github.com/) and create a new, empty repository (e.g., `feedme-food-app`).

2.  **Initialize Git:**
    * In your project folder in the terminal, run these commands:
        ```bash
        git init
        git add .
        git commit -m "Initial commit: Add FeedMe app"
        ```

3.  **Link and Push:**
    * Follow the instructions on your new GitHub repository page to "push an existing repository from the command line." It will look something like this:
        ```bash
        git remote add origin [https://github.com/YOUR-USERNAME/feedme-food-app.git](https://github.com/YOUR-USERNAME/feedme-food-app.git)
        git branch -M main
        git push -u origin main
        ```

And that's it! Your project will be live on GitHub.