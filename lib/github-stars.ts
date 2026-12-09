/** Star count of the dataviz-skills repo at build time, so the GitHub pill shows a number before the browser refreshes it. */
export async function getSkillsRepoStars(): Promise<number | null> {
  try {
    const res = await fetch("https://api.github.com/repos/holtzy/dataviz-skills");
    const repo = await res.json();
    return typeof repo.stargazers_count === "number" ? repo.stargazers_count : null;
  } catch {
    return null;
  }
}
