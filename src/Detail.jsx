import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function Detail() {
    const { code } = useParams();
    const [personality, setPersonality] = useState(null);

    useEffect(() => {
        const fetchPersonality = async () => {
            const response = await fetch(
                `https://personality.fyi/api/v1/types/${code}`
            );
            const data = await response.json();
            setPersonality(data);
        };

        fetchPersonality();
    }, [code]);

    if (!personality) {
        return <h2>Loading...</h2>;
    }

    return (
        <div className="App">
            <Link to="/">← Back to Dashboard</Link>

            <h1>{personality.name}</h1>
            <h2>{personality.title}</h2>

            <h3>Cognitive Style</h3>
            <p>{personality.cognitive}</p>

            <h3>Strengths</h3>
            <ul>
                {personality.strengths.map((strength) => (
                    <li key={strength}>{strength}</li>
                ))}
            </ul>

            <h3>Shadow Traits</h3>
            <ul>
                {personality.shadow.map((trait) => (
                    <li key={trait}>{trait}</li>
                ))}
            </ul>

            <h3>Energy Drains</h3>
            <ul>
                {personality.drains.map((drain) => (
                    <li key={drain}>{drain}</li>
                ))}
            </ul>

            <a
                href={personality.url}
                target="_blank"
                rel="noreferrer"
            >
                Learn More
            </a>
        </div>
    );
}

export default Detail;