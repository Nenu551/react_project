import { Link, useParams } from "react-router-dom";

export default function DetailsPage() {
    const { id } = useParams();

    useEffect(() => {
        async function fetchData() {
            const response = await axios.get("https://69f9ba30c509a40d3aa32d0f.mockapi.io/jobsData/id");
            setJobsData(response.data);
            setLoading(false)
        };
        fetchData();
    }, [])

    if (!job) {
        return (
            <div className="details-page">
                <h2>Job not found</h2>
                <Link to="/">Back to jobs</Link>
            </div>
        );
    }

    return (
        <div className="details-page">
            <div className="details-card">
                <div className="top">
                    <img src={job.logo} alt={job.companyName} />
                    <button>Save</button>
                </div>
                <div className="details-content">
                    <h2>{job.companyName} <span>{job.postedDays}</span></h2>
                    <h1>{job.jobRole}</h1>
                    <div className="button-row">
                        <button>{job.roleType}</button>
                        <button>{job.level}</button>
                    </div>
                    <div className="location-row">
                        <p><strong>Pay:</strong> {job.payPerHour}</p>
                        <p><strong>Location:</strong> {job.location}</p>
                    </div>
                    <p className="description">
                        Join {job.companyName} as a {job.level.toLowerCase()} {job.jobRole}. This position is {job.roleType.toLowerCase()} and is based in {job.location}. Apply now to grow your career with a top-tier company.
                    </p>
                    <div className="details-actions">
                        <button>Apply now</button>
                        <Link to="/">Back to jobs</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
