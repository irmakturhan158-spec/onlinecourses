function filterCourses(type) {
    const courseElements = document.querySelectorAll('.course');
    courseElements.forEach(element => {
        if (type === 'all') {
            element.style.display = 'block';
        } else {
            element.style.display = element.classList.contains(type) ? 'block' : 'none';
        }
    });
}