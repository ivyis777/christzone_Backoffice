// college.js

// Fetch and populate the college dropdown
async function populateColleges(dropdownId) {
    const apiUrl = "http://44.210.211.161:8000/api/colleges/";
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
      dropdown.innerHTML = '<option value="">Select College</option>';
  
      // Populate dropdown
      data.forEach(college => {
        const option = document.createElement("option");
        option.value = college.id;
        option.textContent = college.name;
        dropdown.appendChild(option);
      });
    } catch (error) {
      console.error("Error fetching colleges:", error);
    }
  }
  
  // Export function
  export { populateColleges };
  