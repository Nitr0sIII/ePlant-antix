export default async function getPlantArticle(
  title: string,
): Promise<{ title: string; text: string }> {
  const baseUrl = `https://fr.wikipedia.org/api/rest_v1/page/summary/${title}`;

  const response = await fetch(baseUrl, {
    method: "GET",
    headers: {
      "User-Agent": "ePlant'antix/1.0 (https://eplant.fr; contact@eplant.fr)",
      Accept: "application/json",
    },
  });
  const data = await response.json();

  console.log(data);

  return {
    title: data.title,
    text: data.extract,
  };
}
