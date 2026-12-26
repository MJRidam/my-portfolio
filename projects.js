
const filterButtons = document.querySelectorAll(".project-filter");

const projectCards = document.querySelectorAll(".project-card");

const noProjects = document.getElementById("no-projects");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const selectedCategory = this.dataset.filter;

        // Update active filter button
        filterButtons.forEach(btn => {

            btn.setAttribute("aria-pressed", "false");

        });

        this.setAttribute("aria-pressed", "true");

        let visibleProjects = 0;

        // Filter project cards
        projectCards.forEach(card => {

            const category = card.dataset.category;

            const shouldShow =
                selectedCategory === "all" ||
                category === selectedCategory;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleProjects++;
            }

        });

        // Show message if there are no projects
        noProjects.hidden = visibleProjects !== 0;

    });

});
