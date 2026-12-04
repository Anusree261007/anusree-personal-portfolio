# Personal Portfolio Website

A responsive student portfolio built with HTML, CSS and JavaScript, plus a Node.js/Express API that stores contact form submissions in a local JSON file.

## 1. Requirements
- Node.js 18 or later
- npm

## 2. Run the project
Open a terminal inside this project folder and run:

```bash
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

When a visitor submits the contact form, the server validates the fields and saves the message in `messages.json` (created automatically).

## 3. Personalise before submitting
Open `public/index.html` and replace:
- Personal details included: Anusree, B.Tech - CSE at VIT-AP University, Intermediate at Sri Chaitanya, email anusreemeda12@gmail.com, GitHub Anusree261007.
- `Your Branch` and `Your College Name`
- Intermediate / school details
- `your.email@example.com` with your email
- `your-username` with your GitHub username
- Sample project descriptions with your actual project details

Update the browser title and footer too. Adjust the skills to match what you really know. Add links to your own GitHub repositories or live demos.

## 4. Project structure

```text
personal-portfolio/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── package.json
├── server.js
└── README.md
```

## 5. Database integration
- `POST /api/contact` accepts `name`, `email`, and `message`.
- Input is validated on the server.
- Valid messages are saved in the local `messages.json` file.
- `GET /api/health` checks whether the API is running.

## 6. GitHub submission
Create a new GitHub repository, then run these commands from the project folder:

```bash
git init
git add .
git commit -m "Create personal portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Replace the remote URL with your actual GitHub repository URL (username: Anusree261007). Do not upload private credentials or personal data. The SQLite database file is created at runtime and should not be committed.

## 7. Important
This is a starter project. Personalise the placeholder details and verify the site locally before submitting it to your course portal. For public deployment, use a host that supports Node.js and persistent storage, or configure a hosted database.
