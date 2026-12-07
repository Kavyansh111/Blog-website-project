# Blog Website Layout

A beginner-friendly project that builds a complete blog website layout using **HTML** and the **CSS Grid** system, with a header, sidebar, main content area, and footer.

---

## Table of Contents

1. [Introduction](#1-introduction)
2. [Problem Statement](#2-problem-statement)
3. [Project Objective](#3-project-objective)
4. [Design Overview](#4-design-overview)
5. [Implementation](#5-implementation)
6. [Features](#6-features)
7. [Challenges](#7-challenges)
8. [Output](#8-output)
9. [Conclusion](#9-conclusion)

---

## Project Information

| Item                 | Details              |
| -------------------- | -------------------- |
| **Project Title**    | Blog Website Layout  |
| **Difficulty Level** | Beginner             |
| **Primary Skills**   | HTML, CSS Grid, Git  |
| **Dataset Source**   | Self-Created Content |

---

## 1. Introduction

Most blogs follow a familiar page structure: a header at the top, a main area for posts, a sidebar for extra information, and a footer at the bottom. This project recreates that structure from scratch using HTML for the content and CSS Grid for the layout, while also practicing version control with Git.

## 2. Problem Statement

Create a blog layout with a **header, sidebar, main content area, and footer** using CSS Grid.

## 3. Project Objective

The objective of this project is to enable students to build a blog website layout using HTML and the CSS Grid system.

## 4. Design Overview

### Layout Structure

```
+------------------------------------------+
|                  HEADER                  |
+--------------------------+---------------+
|                          |               |
|      MAIN CONTENT        |    SIDEBAR    |
|      (Blog Posts)        |               |
|                          |               |
+--------------------------+---------------+
|                  FOOTER                  |
+------------------------------------------+
```

### Design Phases

- **Phase 1: Problem Understanding**: understand the blog layout structure, identify sections, define the output.
- **Phase 2: Design**: plan the grid structure, define layout areas, choose styling.
- **Phase 3: Development**: create the HTML, apply the Grid system, style using CSS.
- **Phase 4: Version Control**: initialize Git, track changes, push to the repository.
- **Phase 5: Testing**: check layout behavior, fix issues.
- **Phase 6: Final Output**: an organized UI with a proper layout.

## 5. Implementation

The project is built in 10 steps:

| Step | Task                  | Description                                                      |
| ---- | --------------------- | ---------------------------------------------------------------- |
| 1    | Create HTML structure | Set up `index.html` with `header`, `main`, `aside`, and `footer` |
| 2    | Define grid layout    | Use `display: grid` with `grid-template-areas`                   |
| 3    | Add blog posts        | Add self-created post content inside the main area               |
| 4    | Create sidebar        | Add about section, recent posts, and categories                  |
| 5    | Style typography      | Choose fonts, sizes, line heights, and colors                    |
| 6    | Add images            | Add images to posts and the header                               |
| 7    | Improve spacing       | Tune margins, padding, and grid gaps                             |
| 8    | Apply responsiveness  | Use media queries so the layout stacks on small screens          |
| 9    | Test layout           | Check on different screen sizes and browsers                     |
| 10   | Push to Git           | Commit changes and push to a remote repository                   |

### Example Grid Setup

```css
.container {
  display: grid;
  grid-template-columns: 3fr 1fr;
  grid-template-areas:
    "header  header"
    "main    sidebar"
    "footer  footer";
  gap: 20px;
}

header {
  grid-area: header;
}
main {
  grid-area: main;
}
aside {
  grid-area: sidebar;
}
footer {
  grid-area: footer;
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: 1fr;
    grid-template-areas:
      "header"
      "main"
      "sidebar"
      "footer";
  }
}
```

### Suggested Folder Structure

```
blog-website-layout/
├── index.html
├── style.css
├── images/
└── README.md
```

### Git Workflow

```bash
git init
git add .
git commit -m "Initial commit: blog layout structure"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

## 6. Features

- Clean four-part layout: header, main content, sidebar, footer
- Built with CSS Grid using named grid areas
- Multiple self-created blog posts
- Sidebar with supporting content
- Styled typography and images
- Consistent spacing
- Responsive design for desktop, tablet, and mobile
- Version controlled with Git

## 7. Challenges

- Understanding how `grid-template-areas` maps to HTML elements
- Making the layout collapse correctly on smaller screens
- Keeping spacing consistent across sections
- Sizing images so they do not break the layout
- Learning the Git workflow: init, commit, and push

## 8. Output

The final output is an organized, responsive blog page with a proper layout. _(Add screenshots here after completing the project.)_

```
![Desktop View](images/desktop-screenshot.png)
![Mobile View](images/mobile-screenshot.png)
```

## 9. Conclusion

This project demonstrates how CSS Grid makes it simple to build a structured, responsive page layout. It strengthens core skills in HTML, CSS Grid, and Git, and provides a solid foundation for building more advanced websites.

---

## How to Run

1. Clone the repository: `git clone <your-repository-url>`
2. Open the project folder.
3. Open `index.html` in any web browser.

## Author

_Your Name_
