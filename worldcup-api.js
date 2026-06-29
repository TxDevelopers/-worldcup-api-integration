// Example: Fetch World Cup Data
export default async function getWorldCupData(req, res) {
  const response = await fetch('YOUR_API_URL_HERE');
  const data = await response.json();
  res.status(200).json(data);
}
