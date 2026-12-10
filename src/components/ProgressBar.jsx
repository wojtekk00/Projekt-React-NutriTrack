function ProgressBar({ value, goal }) {
    const safeValue = Number.isFinite(value) ? Math.max(value, 0) : 0;
    const safeGoal = Number.isFinite(goal) && goal > 0 ? goal : 0;
    const percentage = safeGoal > 0
        ? Math.min((safeValue / safeGoal) * 100, 100)
        : 0;

    return (
        <div
            className="progress-container"
            role="progressbar"
            aria-label="Realizacja dziennego celu"
            aria-valuemin="0"
            aria-valuemax="100"
            aria-valuenow={Math.round(percentage)}
        >
            <div
                className="progress-fill"
                style={{ width: `${percentage}%` }}
            />
        </div>
    );
}

export default ProgressBar;
