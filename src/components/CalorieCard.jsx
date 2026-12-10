import ProgressBar from "./ProgressBar";

function CalorieCard({ title, value, unit, goal }) {
    return (
        <div className="calorie-card">
            <h3>{title}</h3>
            <p className="calorie-value">
                {value.toFixed(1)} <span>{unit}</span>
            </p>
            <ProgressBar value={value} goal={goal} />
        </div>
    );
}

export default CalorieCard;