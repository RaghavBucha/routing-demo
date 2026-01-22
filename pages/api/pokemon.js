export default async function handler(req, res) {
  const response = await fetch('https://api.vercel.app/pokemon');
  const data = await response.json();

  res.status(200).json(data);
}