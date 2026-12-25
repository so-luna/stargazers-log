const repositoryList = document.querySelector("#repository-list");
const statusMessage = document.querySelector("#status");

function createRepositoryCard(repository) {
  const item = document.createElement("li");
  item.className = "repository-card";

  const link = document.createElement("a");
  link.href = repository.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = repository.name;

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = repository.description;

  const metadata = document.createElement("div");
  metadata.className = "repository-meta";

  const language = document.createElement("span");
  language.textContent = repository.language;

  const starredDate = document.createElement("time");
  starredDate.dateTime = repository.starredAt;
  starredDate.textContent = `Starred ${new Date(`${repository.starredAt}T00:00:00`).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  })}`;

  metadata.append(language, starredDate);
  item.append(link, description, metadata);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status}).`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    repositoryList.replaceChildren(...repositories.map(createRepositoryCard));
    statusMessage.textContent = repositories.length
      ? ""
      : "No starred repositories to show yet.";
  } catch (error) {
    console.error("Unable to display starred repositories:", error);
    statusMessage.dataset.state = "error";
    statusMessage.textContent = "Could not load starred repositories. Please try again later.";
  }
}

loadRepositories();
