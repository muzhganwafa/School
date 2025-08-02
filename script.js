

document.addEventListener("DOMContentLoaded", () => {
 
  const greetingEl = document.getElementById("greeting");
  if (greetingEl) {
    greetingEl.textContent = "Welcome, Muzhgan";
  }

 
  const showEmailBtn = document.getElementById("showEmail");
  const showPhoneBtn = document.getElementById("showPhone");
  const hideContactBtn = document.getElementById("hideContact");
  const contactInfo = document.getElementById("contactInfo");
  const updateStatusBtn = document.getElementById("updateStatusBtn");

  if (showEmailBtn && showPhoneBtn && hideContactBtn && contactInfo && updateStatusBtn) {
    const email = "muzhgan@gmail.com";
    const phone = "0794356789";

    showEmailBtn.addEventListener("click", () => {
      contactInfo.textContent = `Email: ${email}`;
    });

    showPhoneBtn.addEventListener("click", () => {
      contactInfo.textContent = `Phone: ${phone}`;
    });

    hideContactBtn.addEventListener("click", () => {
      contactInfo.textContent = "";
    });

    updateStatusBtn.addEventListener("click", () => {
      const statusInput = document.getElementById("statusInput").value.trim();
      if (statusInput) {
        document.getElementById("status").innerHTML = `Status: ${statusInput}`;
      }
    });
  }

  
  const courseList = document.getElementById("courseList");
  const addCourseBtn = document.getElementById("addCourseBtn");
  const newCourseInput = document.getElementById("newCourse");
  const filterBtns = document.querySelectorAll(".filter");

  const courses = [
    { name: "Math", grade: "10", details: "Algebra and Geometry" },
    { name: "Biology", grade: "11", details: "Human Anatomy" },
  ];

  function renderCourses(filtered = courses) {
    if (!courseList) return;
    courseList.innerHTML = "";

    for (const course of filtered) {
      const li = document.createElement("li");
      li.textContent = course.name;

      const btn = document.createElement("button");
      btn.textContent = "Show Course Details";
      btn.dataset.details = course.details;

      btn.addEventListener("click", (e) => {
        alert(e.target.dataset.details);
      });

      li.appendChild(btn);
      courseList.appendChild(li);
    }
  }

  if (courseList && addCourseBtn && newCourseInput) {
    renderCourses();

    addCourseBtn.addEventListener("click", () => {
      const name = newCourseInput.value.trim();
      if (name) {
        const grade = prompt("Enter course grade (e.g., 10 or 11):");
        courses.push({ name, grade, details: "Details not provided" });
        renderCourses();
        newCourseInput.value = "";
      }
    });

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const grade = btn.dataset.grade;
        if (grade === "all") {
          renderCourses();
        } else {
          const filtered = courses.filter((c) => c.grade === grade);
          renderCourses(filtered);
        }
      });
    });
  }

  
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (name && email && message) {
        alert("Message sent successfully!");
        contactForm.reset();
      } else {
        alert("Please fill in all fields.");
      }
    });
  }
});
