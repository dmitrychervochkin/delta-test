import { useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import "./dashboard.scss";

interface TableRow {
    name: string;
    today: number;
    yesterday: number;
    diff: number;
    week: number;
    chart: number[];
}

const tableData: TableRow[] = [
    {
        name: "Выручка, руб",
        today: 500521,
        yesterday: 480521,
        diff: 4,
        week: 4805121,
        chart: [300000, 400000, 450000, 420000, 390000, 410000, 500521],
    },
    {
        name: "Наличные",
        today: 300000,
        yesterday: 300000,
        diff: 0,
        week: 300000,
        chart: [250000, 280000, 300000, 300000, 290000, 300000, 300000],
    },
    {
        name: "Безналичный расчет",
        today: 100000,
        yesterday: 100000,
        diff: 0,
        week: 100000,
        chart: [90000, 95000, 100000, 100000, 99000, 100000, 100000],
    },
    {
        name: "Кредитные карты",
        today: 100521,
        yesterday: 100521,
        diff: 0,
        week: 100521,
        chart: [95000, 97000, 100000, 100500, 99500, 100521, 100521],
    },
    {
        name: "Средний чек, руб",
        today: 1300,
        yesterday: 900,
        diff: 44,
        week: 1200,
        chart: [800, 900, 950, 1000, 1100, 1200, 1300],
    },
    {
        name: "Средний гость, руб",
        today: 1300,
        yesterday: 900,
        diff: 44,
        week: 1200,
        chart: [800, 900, 950, 1000, 1100, 1200, 1300],
    },
    {
        name: "Удаления из чека (после оплаты), руб",
        today: 1100,
        yesterday: 1200,
        diff: -9,
        week: 1000,
        chart: [1300, 1250, 1200, 1180, 1150, 1100, 1100],
    },
    {
        name: "Удаления из чека (до оплаты), руб",
        today: 1300,
        yesterday: 1300,
        diff: 0,
        week: 1200,
        chart: [1400, 1350, 1320, 1310, 1300, 1300, 1300],
    },
    {
        name: "Количество чеков",
        today: 34,
        yesterday: 36,
        diff: -6,
        week: 34,
        chart: [30, 32, 33, 35, 36, 34, 34],
    },
    {
        name: "Количество гостей",
        today: 34,
        yesterday: 36,
        diff: -6,
        week: 32,
        chart: [30, 32, 33, 35, 36, 34, 34],
    },
];

export const Dashboard = () => {
    const [selectedRow, setSelectedRow] = useState<TableRow | null>(null);

    const getChartOptions = (row: TableRow) => ({
        chart: { type: "line", height: 400 },
        title: { text: row.name },
        xAxis: { categories: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"] },
        yAxis: { title: { text: null } },
        series: [{ name: row.name, data: row.chart }],
    });

    return (
        <div className="dashboard">
            <table>
                <thead>
                    <tr>
                        <th className="name">Показатель</th>
                        <th className="today">Текущий день</th>
                        <th className="another">Вчера</th>
                        <th className="another">Этот день недели</th>
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((row) => (
                        <>
                            <tr
                                key={row.name}
                                onClick={() =>
                                    setSelectedRow(
                                        selectedRow?.name === row.name
                                            ? null
                                            : row
                                    )
                                }
                                className={
                                    selectedRow?.name === row.name
                                        ? "active"
                                        : ""
                                }
                            >
                                <td className="row-name name">{row.name}</td>
                                <td className="today">
                                    {row.today.toLocaleString("ru-RU")}
                                </td>
                                <td
                                    className="another"
                                    style={{
                                        backgroundColor:
                                            row.diff > 0
                                                ? "rgb(201, 240, 186)"
                                                : row.diff < 0
                                                ? "rgb(227, 168, 168)"
                                                : "",
                                    }}
                                >
                                    <div
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        {row.yesterday.toLocaleString("ru-RU")}
                                        <span
                                            className={
                                                row.diff > 0
                                                    ? "green"
                                                    : row.diff < 0
                                                    ? "red"
                                                    : ""
                                            }
                                        >
                                            {row.diff}%
                                        </span>
                                    </div>
                                </td>
                                <td className="another">
                                    {row.week.toLocaleString("ru-RU")}
                                </td>
                            </tr>
                            <tr>
                                <td
                                    colSpan={4}
                                    style={{ padding: 0, border: "none" }}
                                >
                                    <div
                                        className={`chart-wrapper ${
                                            selectedRow?.name === row.name
                                                ? "open"
                                                : "closed"
                                        }`}
                                    >
                                        {selectedRow?.name === row.name && (
                                            <div className="chart-inner">
                                                <HighchartsReact
                                                    highcharts={Highcharts}
                                                    options={getChartOptions(
                                                        row
                                                    )}
                                                />
                                            </div>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        </>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
