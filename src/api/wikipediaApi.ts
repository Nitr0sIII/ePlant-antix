// export default async function getPlantArticle(
//   title: string,
// ): Promise<{ title: string; text: string; image: string }> {
//   const baseUrl = `https://fr.wikipedia.org/api/rest_v1/page/summary/${title}`;

//   const response = await fetch(baseUrl, {
//     method: "GET",
//     headers: {
//       "User-Agent": "ePlant'antix/1.0 (https://eplant.fr; contact@eplant.fr)",
//       Accept: "application/json",
//     },
//   });
//   const data = await response.json();

//   const rawUrl = data.thumbnail?.source || data.originalimage?.source || "";

//   console.log(data);

//   return {
//     title: data.title,
//     text: data.extract,
//     image: rawUrl,
//   };
// }

export default async function getPlantArticle(
  title: string,
): Promise<{ title: string; text: string; image: string }> {
  const baseUrl = `https://fr.wikipedia.org/api/rest_v1/page/summary/${title}`;

  const response = await fetch(baseUrl, {
    method: "GET",
    headers: {
      "User-Agent": "ePlant'antix/1.0 (https://eplant.fr; contact@eplant.fr)",
      Accept: "application/json",
    },
  });
  const data = await response.json();

  const iamgeUrl = data.thumbnail?.source || data.originalimage?.source || "";
  let base64Image = "";

  if (iamgeUrl) {
    try {
      const imgResponse = await fetch(
        iamgeUrl.replace(/^http:\/\//i, "https://"),
        {
          headers: {
            "User-Agent":
              "ePlant'antix/1.0 (https://eplant.fr; contact@eplant.fr)",
          },
        },
      );
      const blob = await imgResponse.blob();

      base64Image = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    } catch (error) {
      console.error("error b64 poto", error);
    }
  }

  return {
    title: data.title,
    text: data.extract,
    image: base64Image || iamgeUrl,
  };
}
