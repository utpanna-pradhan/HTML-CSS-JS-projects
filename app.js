const projects = [
   {
    title: "Admin dashboard",
    description: "user management, search, sorting, pagination, and mobile-friendly sidebar",
    live: "https://utpanna-pradhan.github.io/Admin-Dashboard/",
    github: "https://github.com/utpanna-pradhan/Admin-Dashboard",
  },
   {
    title: "Flexiweb",
    description: "It includes Home, About, Services, and Contact pages",
    live: "https://utpanna-pradhan.github.io/FlexiWeb/",
    github: "https://github.com/utpanna-pradhan/FlexiWeb",
  },
   {
    title: "Calculator",
    description: "Basic Calculator",
    live: "https://utpanna-pradhan.github.io/Calculator/",
    github: "https://github.com/utpanna-pradhan/Calculator",
  },
   {
    title: "Todo_list",
    description: "Simple Todo List",
    live: "https://utpanna-pradhan.github.io/JS_todo_list/",
    github: "https://github.com/utpanna-pradhan/JS_todo_list",
  },
   {
    title: "CashInvoice",
    description: "responsive cashinvoice page",
    live: "https://utpanna-pradhan.github.io/cashInvoice/",
    github: "https://github.com/utpanna-pradhan/cashInvoice",
  },
   {
    title: "Menu page",
    description: "Single Menu Page",
    live: "https://utpanna-pradhan.github.io/JS_meals/",
    github: "https://github.com/utpanna-pradhan/JS_meals",
  },

];

const container = document.getElementById("projects");

projects.forEach((project, index) => {
  const card = document.createElement("div");

  card.className = `
    bg-slate-800/70 backdrop-blur
    rounded-xl p-6 shadow-lg
    hover:shadow-2xl hover:-translate-y-2
    transition-all duration-300
    opacity-0 animate-fadeUp
  `;

  card.style.animationDelay = `${index * 150}ms`;

  card.innerHTML = `
    <h2 class="text-xl font-semibold mb-2">${project.title}</h2>
    <p class="text-gray-400 text-sm mb-4">${project.description}</p>

    <div class="flex gap-3">
      <a href="${project.live}" target="_blank"
        class="flex-1 text-center bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-sm font-medium">
        Live Demo
      </a>
      <a href="${project.github}" target="_blank"
        class="flex-1 text-center border border-gray-600 hover:border-white py-2 rounded-lg text-sm font-medium">
        GitHub
      </a>
    </div>
  `;

  container.appendChild(card);
});
