export async function getStaticPaths() {
    const res = await fetch('http://localhost:3000/api/pokemon');
    const data = await res.json();

    const paths = data?.map(p => ({ params: { id: String(p.id) }}));

    return {
        paths,
        fallback: false
    };
}

export async function getStaticProps({ params }) {
    const id = params.id;
    const res = await fetch(`http://localhost:3000/api/pokemon/${id}`);
    
    if (!res.ok) return { notFound: true };
    const pokemon = await res.json();

    console.log(pokemon);
    return { props: { pokemon } };
}

export default function Pokemon({ pokemon }) {
    return (
        <main style={{ display: "flex", justifyContent: "center" }}>
            <h1>{pokemon.name} (#{pokemon.id})</h1>
        </main>
    );
}