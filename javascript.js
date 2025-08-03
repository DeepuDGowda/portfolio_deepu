
      function toggleDarkMode() {
        const currentTheme =
          document.documentElement.getAttribute("data-theme");
        document.documentElement.setAttribute(
          "data-theme",
          currentTheme === "dark" ? "light" : "dark"
        );
      }

      function toggleSidebar() {
        const sidebar = document.getElementById("sidebar");
        sidebar.classList.toggle("open");
      }

      // Home Button
      function reloadPage() {
        // Reload the page and scroll to the top
        window.location.reload();
        window.scrollTo(0, 0); // Scroll to the top of the page
      }
      // Add event listener to the home button
      document
        .querySelector(".home-button")
        .addEventListener("click", reloadPage);

    <script
      src="https://kit.fontawesome.com/a076d05399.js"
      crossorigin="anonymous"
    ></script>

    // <!-- smooth scrolling -->
    // <script>
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute("href"));
          target.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      });