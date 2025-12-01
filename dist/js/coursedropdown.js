// course.js

// Fetch and populate the course dropdown based on college ID
async function populateCourses(dropdownId, collegeId) {
    if (!collegeId) {
      console.error("College ID is required to fetch courses.");
      return;
    }
  
    const apiUrl = `http://44.210.211.161:8000/api/courses/college/${collegeId}/`;
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error(`Error: ${response.status}`);
  
      const data = await response.json();
      const dropdown = document.getElementById(dropdownId);
  
      if (!dropdown) {
        console.error(`Dropdown with ID "${dropdownId}" not found.`);
        return;
      }
  
      // Clear existing options
      dropdown.innerHTML = '<option value="">Select Course</option>';
  
      // Populate dropdown
      data.forEach(course => {
        const option = document.createElement("option");
        option.value = course.id;
        option.textContent = course.name;
        dropdown.appendChild(option);
      });
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  }
  
  // Export function
  export { populateCourses };
  