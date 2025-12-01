// yearsemester.js

// Fetch and populate the year-semester dropdown based on course ID
async function populateYearSemesters(dropdownId, courseId) {
  if (!courseId) {
    console.error("Course ID is required to fetch year-semesters.");
    return;
  }

  const apiUrl = `http://44.210.211.161:8000/api/yearsemesters/query/?course=${courseId}`;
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
    dropdown.innerHTML = '<option value="">Select Year-Semester</option>';

    // Populate dropdown
    data.forEach(ys => {
      const option = document.createElement("option");
      option.value = ys.id;
      option.textContent = `${ys.year} - Semester ${ys.semester}`;
      dropdown.appendChild(option);
    });
  } catch (error) {
    console.error("Error fetching year-semesters:", error);
  }
}

// Export function
export { populateYearSemesters };
