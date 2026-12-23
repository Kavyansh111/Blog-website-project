const searchInput = document.getElementById("searchInput");
const blogCards = document.querySelectorAll(".blog-card[data-title");

const AUTH_KEY = "pb_user";
const BLOGS_KEY = "pb_blogs";
const disp = document.querySelector(".show");
const disp2 = document.querySelector(".login");
const disp3 = document.querySelector(".Sw");
const logoutBtn = document.getElementById("lB");
const loginForm = document.getElementById("loginForm");

function getUser() {
  return JSON.parse(localStorage.getItem(AUTH_KEY));
}
function getBlogs() {
  return JSON.parse(localStorage.getItem(BLOGS_KEY)) || [];
}
function saveBlogs(b) {
  localStorage.setItem(BLOGS_KEY, JSON.stringify(b));
}

function requireAuth(redirectTo = "dashboard.html") {
  if (!getUser()) {
    window.location.href = redirectTo;
  }
}

function redirectIfAuth(to = "create-blog.html") {
  if (getUser()) window.location.href = to;
}

if (loginForm) {
  const DEMO_USERS = [
    { username: "admin", password: "admin123", name: "Admin User" },
    { username: "author", password: "author123", name: "Blog Author" },
  ];

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const errorEl = document.getElementById("loginError");

    const user = DEMO_USERS.find(
      (u) => u.username === username && u.password === password,
    );

    if (user) {
      localStorage.setItem(
        AUTH_KEY,
        JSON.stringify({ username: user.username, name: user.name }),
      );
      closeLoginModal();
      loginMode();
    } else {
      errorEl.textContent =
        "Invalid username or password. Try admin / admin123";
      errorEl.style.display = "flex";
      loginForm.reset();
    }
  });
}

if (searchInput && blogCards.length) {
  searchInput.addEventListener("input", () => {
    const q = searchInput.value.toLowerCase();
    blogCards.forEach((card) => {
      const title = card.dataset.title.toLowerCase();
      card.style.display = title.includes(q) ? "" : "none";
    });
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem(AUTH_KEY);
    window.location.href = "index.html";
  });
}

function openLoginModal() {
  document.getElementById("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLoginModal() {
  document.getElementById("modalOverlay").classList.remove("open");
  document.body.style.overflow = "";
}

function check() {
  const user = JSON.parse(localStorage.getItem("pb_user"));
  if (user) {
    loginMode();
  }
}

function loginMode() {
  disp.classList.remove("display");
  disp2.classList.add("display");
  disp3?.classList.remove("display");
  logoutBtn.classList.remove("display");
}

const dashboardPage = document.getElementById("dashboardPage");
if (dashboardPage) {
  const user = getUser();
  const blogs = getBlogs();
  const totalEl = document.getElementById("totalBlogs");
  const nameEl = document.getElementById("welcomeName");
  if (totalEl) totalEl.textContent = blogs.length;
  if (nameEl && user) nameEl.textContent = user.name;

  const tbody = document.getElementById("blogTableBody");
  if (tbody) {
    if (blogs.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:32px">No blogs yet. <a href="create-blog.html">Create one!</a></td></tr>`;
    } else {
      tbody.innerHTML = blogs
        .map(
          (b, i) => `
        <tr>
          <td><strong>${b.title}</strong></td>
          <td><span class="tag">${b.category}</span></td>
          <td>${b.date}</td>
          <td>
            <button class="btn btn-outline" style="padding:5px 12px;font-size:0.78rem" onclick="deleteBlog(${i})">Delete</button>
          </td>
        </tr>
      `,
        )
        .join("");
    }
  }
}

function deleteBlog(index) {
  if (!confirm("Delete this blog post?")) return;
  const blogs = getBlogs();
  blogs.splice(index, 1);
  saveBlogs(blogs);
  location.reload();
}

const createBlogForm = document.getElementById("createBlogForm");
if (createBlogForm) {
  requireAuth("dashboard.html");

  const user = getUser();
  const userEl = document.getElementById("authorName");
  if (userEl && user) userEl.textContent = user.name;

  createBlogForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("blogTitle").value.trim();
    const category = document.getElementById("blogCategory").value;
    const excerpt = document.getElementById("blogExcerpt").value.trim();
    const content = document.getElementById("blogContent").value.trim();

    if (!title || !content) {
      alert("Title and content are required!");
      return;
    }

    const blogs = getBlogs();
    blogs.unshift({
      title,
      category,
      excerpt,
      content,
      author: user.name,
      date: new Date().toLocaleDateString("en-IN", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    });
    saveBlogs(blogs);

    document.getElementById("successMsg").style.display = "flex";
    createBlogForm.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const toggle = document.querySelector("#theme-toggle");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

if (toggle) {
  toggle.addEventListener("click", (e) => {
    e.preventDefault();
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}
