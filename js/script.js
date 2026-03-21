const projects = [
  //  PROJECT DATA Details
  {
    title: "Movie Recommender System",
    description: " Developed an end-to-end Content-Based Movie Recommendation System that suggests personalized movies based on user preferences. I utilized Count Vectorization to process metadata from a Kaggle dataset and applied Cosine Similarity to calculate the likeness between films. The model was deployed as an interactive web application using Streamlit, enabling real-time suggestions with an intuitive user interface.",
    imageUrl: "Images/movie-project.png",
    liveUrl: "",
    codeUrl: "https://github.com/VaishnaviKumariGupta/movie-recommender-system"
  },

  {
    title: "Static Recipe Collection",
    description: "A fully static recipe collection website built from scratch using semantic HTML and CSS. The site features a clean, browsable layout organized across multiple pages — including categorized sections for Appetizers, Main Courses, and Desserts. It showcases skills in multi-page site structure, responsive design, image handling, and consistent UI styling without any frameworks or JavaScript.",
    imageUrl: "Images/recipe-project.png",
    liveUrl: "https://static-recipecollection.netlify.app/",
    codeUrl: "https://github.com/VaishnaviKumariGupta/personal-portfolio-website"
  },

  {
    title: "To-Do List Application",
    description: "Designed and built a responsive task management application to help users organize their daily activities efficiently. This project utilizes HTML for structure, CSS for a clean, modern interface, and JavaScript for dynamic functionality. Key features include adding new tasks, marking items as completed, and deleting tasks dynamically without reloading the page.",
    imageUrl: "Images/to-do-project.png",
    liveUrl: "https://to-do-app-xhdk.onrender.com/",
    codeUrl: "https://github.com/VaishnaviKumariGupta/static-recipe-collection"
  }
];

const themeToggle = document.querySelector('#theme-toggle');
// console.log(themeToggle);
const htmlElement = document.documentElement;

const projectsContainer = document.querySelector('.projects-container');

const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');

// This function is responsible for rendering the project cards to the DOM.
const renderProjects = () => {

  let allProjectsHTML = '';

  projects.forEach(project => {
    // We use a template literal (backticks ``) to create a multi-line HTML string.
    // This string represents the complete structure of a single project card.
    const projectCardHTML = `
          <div class="project-card">
        <div class="project-image-container">
            <img 
              src="${project.imageUrl}"
              alt="Screenshot of the ${project.title} project" 
              class="project-image"
            >
        </div>
        <div class="project-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="project-links">
            <a 
              href="${project.liveUrl}" 
              class="btn" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              Live Demo
            </a>
            <a 
              href="${project.codeUrl}" 
              class="btn btn-secondary" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              View Code
            </a>
          </div>
        </div>
      </div>
    `;

    // Instead of logging, we append the card's HTML to our 'allProjectsHTML' string.
    allProjectsHTML += projectCardHTML;
  });

  // After the loop has finished, we perform ONE update to the DOM.
  projectsContainer.innerHTML = allProjectsHTML;
};


// add a "click" EVENT LISTENER
themeToggle.addEventListener('click', () => {
  // console.log('Theme toggle switch was clicked');

  const newTheme = themeToggle.checked ? 'dark' : 'light';
  htmlElement.setAttribute('data-theme', newTheme);

  // 3. Save the user's choice to localStorage.
  localStorage.setItem('theme', newTheme);
});

// APPLY THE SAVED THEME ON PAGE LOAD
// We use an Immediately Invoked Function Expression (IIFE) to run this code once on script load.
(() => {
  const savedTheme = localStorage.getItem('theme');

  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);

    if (savedTheme === 'dark') {
      themeToggle.checked = true;
    }
  }
})();

// When the DOM is ready, we call our function to render the projects.
document.addEventListener('DOMContentLoaded', () => {
  renderProjects();

  // Check if the contact form exists on the page before adding the listener.
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      // event stops the page from reload
      event.preventDefault();

      //  Collect the form data to get all form fields.
      const formData = new FormData(contactForm);
      const submitButton = contactForm.querySelector('button[type="submit"]');

      formStatus.innerHTML = 'Sending...';
      formStatus.className = 'info';
      formStatus.style.display = 'block';
      submitButton.disabled = true;

      // Use the fetch API to send the data.
      fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }

      }).then(response => {
        //  Handle the response from the server.
        if (response.ok) {

          formStatus.innerHTML = "Thank you! Your message has been sent.";
          formStatus.className = 'success';

          contactForm.reset();
        } else {
          // The server responded with an error. Try to parse the error message.
          response.json().then(data => {
            if (Object.hasOwn(data, 'errors')) {

              // This is a validation error from Formspree.
              formStatus.innerHTML = data["errors"].map(error => error["message"]).join(", ");

            } else {
              // This is a generic server error.
              formStatus.innerHTML = "Oops! Something went wrong. Please try again later.";

            }
            formStatus.className = 'error';
          })
        }
      }).catch(error => {
        //  Handle network errors (e.g., user is offline).
        console.error("Form Submission Error:", error);
        formStatus.innerHTML = "Oops! A network error occured. Please check your connection and try again.";
        formStatus.className = 'error';

      }).finally(() => {
        // Re-enable the submit button regardless of success or failure.
        submitButton.disabled = false;
      });
    });
  }
});