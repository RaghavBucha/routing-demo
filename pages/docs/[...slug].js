import Link from "next/link";
import { useRouter } from "next/router";

export default function Docs() {
    const router = useRouter();
    const { slug = [] } = router.query;

    return(
        <div style={{ padding: '20px' }}>
            <h1>Docs Page</h1>
            <p>Current Path Segments: </p>
            <ul>
                {slug.map((segment, index) => (
                    <li key={index}>{segment}</li>
                ))}
            </ul>
            <Link href="/">Go Home</Link>
        </div>
    )
}