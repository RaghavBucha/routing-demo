export default async function handler(req, res) {
  const { id } = req.query;
  const response = await fetch('https://api.vercel.app/pokemon');
  const data = await response.json();

  const pokemon = data.find(p => String(p.id) === id);
  
  if (!pokemon) {
    return res.status(404).json({ error: 'Pokemon not found' });
  }

  res.status(200).json(pokemon);
}
