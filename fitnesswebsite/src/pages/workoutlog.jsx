import React, { useEffect, useState } from "react";
import Table from "react-bootstrap/Table";
import Container from "react-bootstrap/Container";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";

const WorkoutLogPage = () => {
    const [exercises, setExercises] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Fetch exercises from FastAPI
    useEffect(() => {
        const fetchExercises = async () => {
            try {
                const response = await fetch("http://127.0.0.1:8000/exercises");
                if (!response.ok) {
                    throw new Error(`Server error: ${response.status}`);
                }

                const data = await response.json();
                setExercises(data);
            } catch (err) {
                console.error("Error fetching exercises:", err);
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchExercises();
    }, []);

    if (loading) {
        return (
            <Container className="mt-5 text-center">
                <Spinner animation="border" role="status" />
                <p className="mt-3">Loading exercises...</p>
            </Container>
        );
    }

    if (error) {
        return (
            <Container className="mt-5">
                <Alert variant="danger" className="text-center">
                    Failed to load exercises: {error}
                </Alert>
            </Container>
        );
    }

    return (
        <Container className="mt-5">
            <h2 className="mb-4 text-center">Workout Exercises</h2>

            {exercises.length > 0 ? (
                <Table striped bordered hover responsive="md" className="shadow-sm">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Muscle Group</th>
                            <th>Equipment</th>
                            <th>Difficulty</th>
                        </tr>
                    </thead>
                    <tbody>
                        {exercises.map((ex) => (
                            <tr key={ex.id}>
                                <td>{ex.id}</td>
                                <td>{ex.name}</td>
                                <td>{ex.muscle_group}</td>
                                <td>{ex.equipment || "Bodyweight"}</td>
                                <td>{ex.difficulty}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            ) : (
                <p className="text-center text-muted">No exercises found.</p>
            )}
        </Container>
    );
};

export default WorkoutLogPage;
