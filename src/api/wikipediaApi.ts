export default async function getPlantArticle(
  title: string,
): Promise<{ title: string; text: string }> {
  const baseUrl = "https://" + "fr.wikipedia.org/w/api.php";

  const params = new URLSearchParams({
    action: "query",
    prop: "extracts",
    exintro: "1",
    explaintext: "1",
    titles: title,
    format: "json",
    origin: "*",
  });

  const fullUrl = baseUrl + "?" + params.toString();

  const response = await fetch(fullUrl, {
    headers: {
      "User-Agent": "PlantixGame/1.0 (contact@tonsite.fr)",
    },  
  });

  const data = await response.json();
  const pages = data.query.pages;
  const pageId = Object.keys(pages)[0];

  return {
    title: pages[pageId].title,
    text: pages[pageId].extract,
  };
}
