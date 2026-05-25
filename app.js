/**
 * The State Matrix - Frontend Code Challenge
 * Starter Boilerplate for Students
 * 
 * Follow the TODO comments below to complete the assignment.
 * Remember to maintain Separation of Concerns, secure DOM manipulation, and immutability!
 */

// 1. Static array of user objects (IMMUTABLE - DO NOT MODIFY DIRECTLY)
const users = [
  { id: 1, name: "ალექსანდრე", status: "active" },
  { id: 2, name: "მარიამი", status: "inactive" },
  { id: 3, name: "გიორგი", status: "active" },
  { id: 4, name: "ნინო", status: "inactive" },
  { id: 5, name: "დავითი", status: "active" }
];

// TODO: 2. Get DOM references to the list container and filter buttons
// Hint: Use document.getElementById() or document.querySelector()
const userList = null; // Target: <ul id="user-list">
const filterBtnAll = null; // Target button for "All"
const filterBtnActive = null; // Target button for "Active"
const filterBtnInactive = null; // Target button for "Inactive"

/**
 * TODO: 3. Implement the rendering function
 * This function is responsible ONLY for drawing the user list on the screen.
 * 
 * Rules:
 * - It must clear the previous list contents entirely before rendering.
 * - It must loop through the provided dataset.
 * - It must use secure DOM methods (like document.createElement and textContent) to prevent XSS.
 * - Each user item should display the name and a visual status indicator ("active" or "inactive").
 * 
 * @param {Array} data - The array of users to render
 */
function renderUsers(data) {
  // Write your rendering logic here
}

/**
 * TODO: 4. Implement the filtering logic
 * 
 * Rules:
 * - Do not mutate the original `users` array.
 * - Create a shallow copy/new array using modern array methods (like .filter()).
 * - Manage active button styles to show which filter is currently selected.
 * - Call `renderUsers()` with the filtered data.
 * 
 * @param {string} filter - The filter type ('all', 'active', 'inactive')
 */
function handleFilterChange(filter) {
  // Write your filtering and active button state logic here
}

// TODO: 5. Attach click event listeners to each filter button
// Hint: Call handleFilterChange with the appropriate filter string on click

// TODO: 6. Run the initial render to display all users when the page loads
