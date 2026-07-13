
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./App.css";

function Dashboard() {
    const [personalities, setPersonalities] = useState([]);
    const [search, setSearch] = useState("");
    const [temperament, setTemperament] = useState("All");

    // MBTI Temperament Groups
    const temperamentMap = {
        INTJ: "Analyst",
        INTP: "Analyst",
        ENTJ: "Analyst",
        ENTP: "Analyst",

        INFJ: "Diplomat",
        INFP: "Diplomat",
        ENFJ: "Diplomat",
        ENFP: "Diplomat",

        ISTJ: "Sentinel",
        ISFJ: "Sentinel",
        ESTJ: "Sentinel",
        ESFJ: "Sentinel",

        ISTP: "Explorer",
        ISFP: "Explorer",
        ESTP: "Explorer",
        ESFP: "Explorer",
    };

    // Fetch
    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch("https://personality.fyi/api/v1/types");
            const data = await response.json();

            setPersonalities(data.types);
        };

        fetchData();
    }, []);

    // Search/Filter
    const filteredPersonalities = personalities.filter((person) => {
        const matchesSearch =
            person.code.toLowerCase().includes(search.toLowerCase()) ||
            person.name.toLowerCase().includes(search.toLowerCase());

        const matchesTemperament =
            temperament === "All" ||
            temperamentMap[person.code] === temperament;

        return matchesSearch && matchesTemperament;
    });

    // Summary
    const totalTypes = personalities.length;

    const introverts = personalities.filter((person) =>
        person.code.startsWith("I")
    ).length;

    const extroverts = personalities.filter((person) =>
        person.code.startsWith("E")
    ).length;

    return (
        <div className="App">

            <div className="header"><h1> Personality Dashboard</h1></div>


            <div className="summary-container">

                <div className="card">
                    <h2>{totalTypes}</h2>
                    <p>Total Types</p>
                </div>

                <div className="card">
                    <h2>{introverts}</h2>
                    <p>Introverts</p>
                </div>

                <div className="card">
                    <h2>{extroverts}</h2>
                    <p>Extroverts</p>
                </div>

            </div>


            <div className="controls">

                <input
                    type="text"
                    placeholder="Search by code or name..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    value={temperament}
                    onChange={(e) => setTemperament(e.target.value)}
                >
                    <option value="All">All Temperaments</option>
                    <option value="Analyst">Analyst</option>
                    <option value="Diplomat">Diplomat</option>
                    <option value="Sentinel">Sentinel</option>
                    <option value="Explorer">Explorer</option>
                </select>

            </div>


            <table>

                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Name</th>
                        <th>Title</th>
                        <th>Temperament</th>
                    </tr>
                </thead>

                <tbody>

                    {filteredPersonalities.map((person) => (

                        <tr key={person.code}>
                            <td>
                                <Link to={`/type/${person.code}`}>
                                    {person.code}
                                </Link>
                            </td>
                            <td>{person.name}</td>
                            <td>{person.title}</td>
                            <td>{temperamentMap[person.code]}</td>
                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default Dashboard;