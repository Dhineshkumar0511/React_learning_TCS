import { FaUserCircle } from "react-icons/fa";

export default function Nav({ title }) {
    const data = {
        name: "Dhineshkumar",
        clg: "Smvec"
    }
    return (
        <div>
            {title === 'head' ? (
                <h1 className="nav">{data.clg} <p className="icon"><FaUserCircle /></p><p>{data.name}</p></h1>

            ) : (
                <h1 style={{position:'fixed',bottom:'0',width:'97%'}} className="nav">&copy; 2025 <p className="icon"><FaUserCircle /></p><p>{data.name}</p></h1>
            )}
        </div>
    )
}