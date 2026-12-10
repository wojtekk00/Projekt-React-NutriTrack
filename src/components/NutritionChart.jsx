
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from "recharts";

function NutritionChart({ nutrition }) {
    const data = [
        {
            name: "Białko",
            ilość: Number(nutrition.protein.toFixed(1)),
        },
        {
            name: "Węglowodany",
            ilość: Number(nutrition.carbohydrates.toFixed(1)),
        },
        {
            name: "Tłuszcze",
            ilość: Number(nutrition.fat.toFixed(1)),
        },
    ];

    return (
        <section className="nutrition-chart">
            <h2>Dzisiejsze makroskładniki</h2>

            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="ilość" fill="#4b8b68" />
                </BarChart>
            </ResponsiveContainer>
        </section>
    );
}

export default NutritionChart;
