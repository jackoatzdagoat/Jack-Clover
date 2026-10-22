
const categoryButtons = document.querySelectorAll(".category-card");
const archiveContent = document.getElementById("archive-content");

const categoryNames = {
    "characters": "Characters",
    "lands": "Lands",
    "events": "Events",
    "devils": "Devils",
    "devil-hosts": "Devil Hosts"
};

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        showGallery(button.dataset.category);
    });
});

function createButton(text, className, action) {
    const button = document.createElement("button");
    button.textContent = text;
    button.className = className;
    button.addEventListener("click", action);
    return button;
}

function showGallery(category) {
    archiveContent.replaceChildren();

    const heading = document.createElement("h2");
    heading.textContent = categoryNames[category] + " Archive";

    const gallery = document.createElement("div");
    gallery.className = "lore-gallery";

    // Display the interactive world map in the Lands archive
if (category === "lands") {
    // Load the precisely traced kingdom borders
fetch("images/Black Clover Kingdom Borders.svg")
    .then(response => {
        if (!response.ok) {
            throw new Error("Could not load kingdom borders");
        }
        return response.text();
    })
    .then(svgText => {
const svgDocument = new DOMParser().parseFromString(
    svgText,
    "image/svg+xml"
);

const tracedMap = document.importNode(
    svgDocument.documentElement,
    true
);

tracedMap.classList.add("traced-kingdom-map");
tracedMap.removeAttribute("width");
tracedMap.removeAttribute("height");

mapContainer.appendChild(tracedMap);    })
    .catch(error => {
        console.error("Kingdom borders error:", error);
    });
    const mapContainer = document.createElement("div");
    mapContainer.className = "kingdom-map-container";

    const mapImage = document.createElement("img");
    mapImage.src = "images/Black Clover Map.webp";
    mapImage.alt = "Map of the Four Kingdoms";
    mapImage.className = "kingdom-map";

    mapContainer.appendChild(mapImage);

    // SVG overlay for accurately tracing kingdom borders
const kingdomOverlay = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "svg"
);

kingdomOverlay.setAttribute("viewBox", "0 0 637 482");
kingdomOverlay.setAttribute("preserveAspectRatio", "none");
kingdomOverlay.classList.add("kingdom-overlay");

mapContainer.appendChild(kingdomOverlay);

// Heart Kingdom SVG territory
const heartPath = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
);

heartPath.setAttribute(
    "d",
    "M 88 200 L 93 205 L 105 207 L 116 211 L 126 212 L 136 208 L 144 214 L 147 227 L 144 242 L 147 259 L 156 276 L 170 290 L 184 299 L 198 309 L 208 325 L 220 341 L 225 358 L 222 375 L 215 392 L 201 405 L 180 418 L 155 428 L 130 427 L 105 420 L 84 408 L 65 390 L 53 369 L 46 345 L 40 320 L 39 296 L 43 272 L 49 252 L 58 235 L 70 220 L 80 207 Z"
);

heartPath.classList.add("kingdom-svg-region", "heart-svg-region");

heartPath.addEventListener("click", () => {
    showProfile("heart-kingdom");
});

kingdomOverlay.appendChild(heartPath);

// Show Heart Kingdom's description on hover
const heartTitle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "title"
);

heartTitle.textContent =
    "Heart Kingdom — A land rich in natural mana, protected by its queens and the Water Spirit.";

heartPath.appendChild(heartTitle);

// Diamond Kingdom SVG territory
const diamondPath = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "path"
);

diamondPath.setAttribute(
    "d",
    "M 530 132 L 551 130 L 570 139 L 580 160 L 578 185 L 566 202 L 574 224 L 588 241 L 595 263 L 592 289 L 581 314 L 565 341 L 548 369 L 522 385 L 495 390 L 472 378 L 457 358 L 452 334 L 459 311 L 476 291 L 485 267 L 483 245 L 470 224 L 482 207 L 501 211 L 517 198 L 525 177 Z"
);

diamondPath.classList.add("kingdom-svg-region", "diamond-svg-region");

diamondPath.addEventListener("click", () => {
    showProfile("diamond-kingdom");
});

const diamondTitle = document.createElementNS(
    "http://www.w3.org/2000/svg",
    "title"
);

diamondTitle.textContent =
    "Diamond Kingdom — An eastern kingdom known for military expansion and magical experimentation.";

diamondPath.appendChild(diamondTitle);

kingdomOverlay.appendChild(diamondPath);

    // Interactive territory: Spade Kingdom
const spadeRegion = document.createElement("button");

spadeRegion.className = "kingdom-region spade-region";
spadeRegion.type = "button";
spadeRegion.setAttribute("aria-label", "Spade Kingdom");

const spadeTooltip = document.createElement("span");
spadeTooltip.className = "kingdom-tooltip";

spadeTooltip.textContent =
    "Spade Kingdom — A northern realm whose history is intertwined with the Dark Triad.";

spadeRegion.appendChild(spadeTooltip);

// Open Spade Kingdom's historical record when clicked
spadeRegion.addEventListener("click", () => {
    showProfile("spade-kingdom");
});

mapContainer.appendChild(spadeRegion);



    archiveContent.append(heading, mapContainer);
    archiveContent.scrollIntoView({ behavior: "smooth" });

    return;
}

    const entries = Object.entries(loreDatabase)
        .filter(([id, entry]) => entry.category === category);

    if (entries.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No records have been published in this archive yet.";
        gallery.appendChild(message);
    }

    entries.forEach(([id, entry]) => {
        const card = createButton(
            entry.name,
            "lore-card",
            () => showProfile(id)
        );

        gallery.appendChild(card);
    });

    archiveContent.append(heading, gallery);
    archiveContent.scrollIntoView({ behavior: "smooth" });
}


function showProfile(id) {
    const entry = loreDatabase[id];

    if (!entry) {
        return;
    }
    // Identify the three Dark Triad members
    const darkTriad = [
        "dante-zogratis",
        "vanica-zogratis",
        "zenon-zogratis"
    ];

    const isDarkTriad = darkTriad.includes(id);

    // Alternate images for the Dark Triad glitch effect
    const glitchImages = {
    "dante-zogratis": "images/Dante Demon anime.jpeg"
};

    archiveContent.replaceChildren();

    const profile = document.createElement("article");
    profile.className = "lore-profile";

    const heading = document.createElement("h2");
    heading.textContent = entry.name;

    const subtitle = document.createElement("h3");
    subtitle.textContent = entry.subtitle || "";

    profile.append(heading, subtitle);

    // Display the character's profile image
    if (entry.image) {
        const image = document.createElement("img");

        image.src = entry.image;
        image.alt = entry.name + " Character Profile";
        image.className = "character-profile-image";
        if (isDarkTriad) {
    image.classList.add("dark-triad-reveal");
}

        profile.appendChild(image);
        // Create the alternate image for the glitch
if (glitchImages[id]) {
    const glitchImage = document.createElement("img");

    glitchImage.src = glitchImages[id];
    glitchImage.alt = entry.name + " Demonic Form";
    glitchImage.className = "glitch-image";

    profile.appendChild(glitchImage);
}
    }

    // Display magic information
    if (entry.magic) {
        const magic = document.createElement("p");
        magic.textContent = "Magic: " + entry.magic;
        profile.appendChild(magic);
    }

    // Display affiliation
    if (entry.affiliation) {
        const affiliation = document.createElement("p");
        affiliation.textContent = "Affiliation: " + entry.affiliation;
        profile.appendChild(affiliation);
    }

    // Display character biography
    const biographyHeading = document.createElement("h3");
biographyHeading.textContent = "Historical Record";
biographyHeading.className = "biography-heading";
profile.appendChild(biographyHeading);
    const description = document.createElement("p");
    description.textContent = entry.description;
    profile.appendChild(description);
    description.className = "record-biography";

    // Create connected records section
    const connections = document.createElement("div");
    connections.className = "connections";

    const connectionHeading = document.createElement("h3");
    connectionHeading.textContent = "Connected Records";
    connections.appendChild(connectionHeading);

    if (entry.connections.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No connected records available.";
        connections.appendChild(message);
    }

    entry.connections.forEach(connectedId => {
        const connectedEntry = loreDatabase[connectedId];

        if (!connectedEntry) {
            return;
        }

        const link = createButton(
            connectedEntry.name,
            "connection-button",
            () => showProfile(connectedId)
        );

        connections.appendChild(link);
    });

    profile.appendChild(connections);

    // Return to the character's archive
    const back = createButton(
        "Return to " + categoryNames[entry.category],
        "back-button",
        () => showGallery(entry.category)
    );

    profile.appendChild(back);

    archiveContent.appendChild(profile);

    archiveContent.scrollIntoView({
        behavior: "smooth"
    });
}
