function fetchApi(slug: string) {
  try {
    const response = fetch(`http://localhost:4000/${slug}`).then((res) =>
      res.json(),
    );
    return response;
  } catch (error) {
    return "Algo salió mal";
  }
}

export default fetchApi;
