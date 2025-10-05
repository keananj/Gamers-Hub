document.addEventListener('DOMContentLoaded', () => {

    // --- Modern Gaming Resource Database ---
    const resources = [
        {
            id: 1,
            title: "Complete Guide to Valorant Aim & Crosshair Placement",
            category: "Valorant",
            type: "Video",
            description: "In-depth video covering aiming techniques, crosshair placement on all maps, and drills to improve accuracy.",
            link: "https://www.youtube.com/watch?v=WO6sCwhcolU",
            imageUrl: "https://i.ytimg.com/vi/WO6sCwhcolU/maxresdefault.jpg"
        },
        {
            id: 2,
            title: "Latest META and Effective Rotations in Mobile Legends",
            category: "Mobile Legends",
            type: "Article",
            description: "Analysis of trending heroes in the latest patch and macro rotation guides for mid-laners and roamers.",
            link: "https://youtu.be/fYuEPmfhb9c?si=7vQaEkYF7R4YZNSG",
            imageUrl: "https://i.ytimg.com/vi/fYuEPmfhb9c/maxresdefault.jpg"
        },
        {
            id: 3,
            title: "Zone Analysis and Movement Prediction in PUBG",
            category: "PUBG",
            type: "Guide",
            description: "How to read zone movements, predict final locations, and position yourself for a 'Chicken Dinner'.",
            link: "https://youtu.be/EgSOTVZ6ahw?si=Dro4cc1xigrZt_za",
            imageUrl: "https://i.ytimg.com/vi/EgSOTVZ6ahw/maxresdefault.jpg"
        },
        {
            id: 4,
            title: "Aim Lab: Routine Drills for FPS",
            category: "Tool",
            type: "Tool",
            description: "Daily training playlist in Aim Lab designed to improve reaction speed, tracking, and flicking.",
            link: "https://aimlabs.com/",
            imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEw02_fBjfUUQvICQ3CS1I0Y9ISUu0LYVk1g&s"
        },
        {
            id: 5,
            title: "Best Sova Smoke & Lineup Setup on Ascent Map",
            category: "Valorant",
            type: "Video",
            description: "Video compilation of Sova Recon Bolt and Omen/Brimstone smoke lineups to take over sites A and B on Ascent.",
            link: "https://youtu.be/Av-b456IsBM?si=99dqD39WE346v767",
            imageUrl: "https://i.ytimg.com/vi/Av-b456IsBM/maxresdefault.jpg"
        },
        {
            id: 6,
            title: "Marksman Item Build Guide for Mobile Legends",
            category: "Mobile Legends",
            type: "Article",
            description: "Recommendations for item builds, emblems, and battle spells for popular marksman heroes like Beatrix and Wanwan.",
            link: "https://youtu.be/Ho3whPf-FiQ?si=zyrlosXfbxjGI0aX",
            imageUrl: "https://i.ytimg.com/vi/Ho3whPf-FiQ/maxresdefault.jpg"
        },
        {
            id: 7,
            title: "Mobalytics: Performance Analysis and Self-Improvement",
            category: "Tool",
            type: "Tool",
            description: "How to use Mobalytics to analyze your game statistics in League of Legends or Valorant and identify areas of weakness.",
            link: "https://mobalytics.gg/",
            imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAnmqoE52PkzoNhV9apQ10bgF9Nk0Hce3u7g&s"
        },
        {
            id: 8,
            title: "Tips for Controlling Weapon Recoil in PUBG PC",
            category: "PUBG",
            type: "Video",
            description: "Training ground drills to master the recoil patterns of popular weapons like Beryl M762 and AKM.",
            link: "https://www.youtube.com/watch?v=boVJIYNZWmQ",
            imageUrl: "https://i.ytimg.com/vi/boVJIYNZWmQ/maxresdefault.jpg"
        },
    ];

    // --- DOM Element Selection ---
    const resourceGrid = document.getElementById('resource-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('search-input');

    // --- Core Functions ---

    /**
     * Renders an array of resource objects to the DOM.
     * @param {Array<Object>} resourcesToRender - The array of resources to display.
     */
    function renderResources(resourcesToRender) {
        resourceGrid.innerHTML = ''; // Clear existing content

        if (resourcesToRender.length === 0) {
            resourceGrid.innerHTML = `<p class="no-results" style="color: var(--text-color); text-align: center;">No resources found. Try a different filter or search term!</p>`;
            return;
        }

        resourcesToRender.forEach(resource => {
            const card = document.createElement('div');
            card.className = 'resource-card';
            card.innerHTML = `
                <div class="card-image">
                    <img src="${resource.imageUrl}" alt="${resource.title}">
                </div>
                <div class="card-content">
                    <span class="card-category">${resource.category}</span>
                    <h3>${resource.title}</h3>
                    <p>${resource.description}</p>
                    <a href="${resource.link}" target="_blank">View Details &rarr;</a>
                </div>
            `;
            resourceGrid.appendChild(card);
        });
    }

    /**
     * Filters and searches resources based on current control states.
     */
    function filterAndSearch() {
        const activeCategory = document.querySelector('.filter-btn.active').dataset.category;
        const searchTerm = searchInput.value.toLowerCase();

        let filteredResources = resources;

        // Apply category filter
        if (activeCategory !== 'all') {
            filteredResources = filteredResources.filter(resource => resource.category === activeCategory);
        }

        // Apply search filter
        if (searchTerm) {
            filteredResources = filteredResources.filter(resource =>
                resource.title.toLowerCase().includes(searchTerm) ||
                resource.description.toLowerCase().includes(searchTerm)
            );
        }

        renderResources(filteredResources);
    }

    // --- Event Listeners ---

    // Filter button clicks
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            filterAndSearch();
        });
    });

    // Search input typing
    searchInput.addEventListener('input', filterAndSearch);

    // --- Initial Render ---
    // Display all resources when the page first loads
    renderResources(resources);

});

