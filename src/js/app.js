document.addEventListener('DOMContentLoaded', () => {
    // 1. Grab all our buttons and all our projects from the DOM
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-item');

    // 2. Loop through each button and listen for a click
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault(); // Stops the page from jumping to the top
            
            // Find out which category was clicked
            const filterValue = btn.getAttribute('data-filter');

            // 3. UI Update: Reset all buttons to gray, then make the clicked one white
            filterBtns.forEach(b => {
                b.classList.remove('text-white', 'fw-medium');
                b.classList.add('text-body-secondary');
            });
            btn.classList.remove('text-body-secondary');
            btn.classList.add('text-white', 'fw-medium');

            // 4. Filtering Logic: Show/Hide projects based on the category
            projects.forEach(project => {
                const projectCategory = project.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === projectCategory) {
                    project.classList.remove('d-none'); // Show it
                } else {
                    project.classList.add('d-none');    // Hide it
                }
            });
        });
    });
});