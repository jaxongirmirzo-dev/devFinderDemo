export async function getData(url: string) {
  try {
    const req = await fetch(url);
    if (!req.ok) {
      throw new Error("Error");
    }
    const data = await req.json();
    return data;
  } catch (error) {
    console.log(error);
  } finally {
  }
}
