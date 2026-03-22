(function () {
	const app = document.getElementById("resume-app");
	if (!app) {
		return;
	}

	const endpoint = app.dataset.endpoint || "/api/resume";
	loadResume(endpoint);

	async function loadResume(url) {
		try {
			const response = await fetch(url, {
				headers: {
					Accept: "application/json"
				}
			});

			if (!response.ok) {
				throw new Error("Failed to fetch resume data");
			}

			const data = await response.json();
			renderResume(data);
		} catch (error) {
			console.error(error);
			renderError();
		}
	}

	function renderResume(data) {
		const resumeShell = el("div", "resume-shell");
		resumeShell.append(buildHero(data), buildBody(data));
		app.replaceChildren(resumeShell);
	}

	function buildHero(data) {
		const hero = el("section", "resume-hero");
		const heroMain = el("div", "hero-main");
		const heroSide = el("aside", "hero-side");

		heroMain.append(
			el("span", "hero-kicker", "API-driven profile"),
			el("h2", "hero-name", data.siteName),
			el("p", "hero-role", data.role),
			el("p", "hero-summary", data.summary),
			buildMetaGrid(data)
		);

		heroSide.append(
			el("h3", "hero-side-title", "Current Focus"),
			el("p", "hero-side-text", data.headline),
			buildContactList(data)
		);

		hero.append(heroMain, heroSide);
		return hero;
	}

	function buildMetaGrid(data) {
		const grid = el("div", "hero-meta-grid");
		grid.append(
			buildMetaCard("Location", data.location),
			buildMetaCard("Version", data.version),
			buildMetaCard("Role", data.role),
			buildMetaCard("Contract", "GET /api/resume")
		);
		return grid;
	}

	function buildMetaCard(label, value) {
		const card = el("div", "hero-meta-card");
		card.append(
			el("span", "meta-label", label),
			el("span", "meta-value", value)
		);
		return card;
	}

	function buildContactList(data) {
		const list = el("div", "contact-list");
		list.append(
			buildContactItem("Email", data.contactEmail),
			buildContactItem("Location", data.location),
			buildContactItem("Platform", "Spring Boot + Vanilla JS")
		);
		return list;
	}

	function buildContactItem(label, value) {
		const item = el("div", "contact-item");
		const title = el("strong", "", label);
		const text = el("span", "", value);
		item.append(title, text);
		return item;
	}

	function buildBody(data) {
		const body = el("div", "resume-body");
		const primary = el("main", "resume-primary");
		const secondary = el("aside", "resume-secondary");

		primary.append(
			buildExperienceSection(safeArray(data.experience)),
			buildProjectSection(safeArray(data.projects))
		);

		secondary.append(
			buildSkillSection(safeArray(data.skillGroups)),
			buildStrengthSection(safeArray(data.strengths))
		);

		body.append(primary, secondary);
		return body;
	}

	function buildExperienceSection(items) {
		const section = el("section", "section");
		const timeline = el("div", "timeline");
		section.append(el("h3", "section-title", "Experience"), timeline);

		items.forEach((item) => {
			const article = el("article", "timeline-item");
			article.append(
				el("div", "item-period", item.period),
				el("h4", "item-title", item.title),
				el("p", "item-company", item.company),
				el("p", "item-description", item.description),
				buildList("item-points", safeArray(item.highlights))
			);
			timeline.append(article);
		});

		return section;
	}

	function buildProjectSection(items) {
		const section = el("section", "section");
		const grid = el("div", "project-grid");
		section.append(el("h3", "section-title", "Projects"), grid);

		items.forEach((project) => {
			const article = el("article", "project-card");
			const stackWrap = el("div", "stack-pills");
			safeArray(project.stack).forEach((stackItem) => {
				stackWrap.append(el("span", "stack-pill", stackItem));
			});

			article.append(
				el("div", "project-tag", project.tag),
				el("h4", "project-title", project.name),
				el("p", "project-description", project.description),
				stackWrap
			);
			grid.append(article);
		});

		return section;
	}

	function buildSkillSection(groups) {
		const section = el("section", "section");
		const grid = el("div", "skills-grid");
		section.append(el("h3", "section-title", "Skills"), grid);

		groups.forEach((group) => {
			const card = el("article", "skill-card");
			const pillWrap = el("div", "skill-pills");

			safeArray(group.items).forEach((skill) => {
				pillWrap.append(el("span", "skill-pill", skill));
			});

			card.append(el("h4", "skill-title", group.title), pillWrap);
			grid.append(card);
		});

		return section;
	}

	function buildStrengthSection(strengths) {
		const section = el("section", "section");
		const card = el("article", "strength-card");
		card.append(buildList("strength-list", strengths));
		section.append(el("h3", "section-title", "Working Style"), card);
		return section;
	}

	function buildList(className, items) {
		const list = el("ul", className);
		items.forEach((item) => list.append(el("li", "", item)));
		return list;
	}

	function renderError() {
		const card = el("div", "error-card");
		card.append(
			el("h2", "", "Unable to load resume data"),
			el("p", "", "Check backend status and retry. The page expects /api/resume to return JSON.")
		);
		app.replaceChildren(card);
	}

	function el(tagName, className, text) {
		const node = document.createElement(tagName);
		if (className) {
			node.className = className;
		}
		if (typeof text === "string") {
			node.textContent = text;
		}
		return node;
	}

	function safeArray(value) {
		return Array.isArray(value) ? value : [];
	}
})();
