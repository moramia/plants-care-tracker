import React, { FC, useEffect, useState } from 'react';
import './Stats.css';
import { Chart, registerables } from 'chart.js';
import { Doughnut, Pie, Line } from 'react-chartjs-2';
import { StatsResponse, PlantType, HealthStats, TypeDistribution, ActivityRecord } from '../../types';
import { statsApi } from '../../api/stats';

Chart.register(...registerables);

export const Stats: FC = () => {
    const [statsData, setStatsData] = useState<StatsResponse | null>(null);
    const [selectedPlantType, setSelectedPlantType] = useState<'all' | PlantType>('all');
    const [selectedActivityType, setSelectedActivityType] = useState<'all' | 'watering' | 'fertilizing'>('all');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await statsApi.getStats();
                setStatsData(response);
            } catch (error) {
                console.error("Ошибка при загрузке статистики:", error);
            }
        };
        fetchStats();
    }, []);

    // Данные для графика состояния растений
    const getHealthChartData = () => {
        if (!statsData) return { labels: [], datasets: [] };

        const data: HealthStats = statsData.healthStats;

        return {
            labels: ['Здоровые', 'Требуют внимания', 'Проблемные'],
            datasets: [
                {
                    data: [data.healthy, data.needsAttention, data.problems],
                    backgroundColor: ['#4CAF50', '#FFA726', '#EF5350'],
                    borderColor: '#fff',
                    borderWidth: 2,
                },
            ],
        };
    };

    // Данные для графика распределения по видам
    const getTypesChartData = () => {
        if (!statsData) return { labels: [], datasets: [] };

        const data: TypeDistribution = statsData.typeDistribution;

        return {
            labels: ['Комнатные', 'Уличные', 'Суккуленты'],
            datasets: [
                {
                    data: [data.indoor, data.outdoor, data.succulent],
                    backgroundColor: ['rgba(87, 181, 231, 1)', 'rgb(96, 215, 120, 1)', 'rgba(251, 191, 114, 1)'],
                    borderColor: '#fff',
                    borderWidth: 2,
                },
            ]
        };
    };

    // Данные для графика активности ухода
    const getActivityChartData = () => {
        if (!statsData) return { labels: [], datasets: [] };

        const dailyActivity: ActivityRecord[] = statsData.activityStats.daily;

        const labels = dailyActivity.map((item: ActivityRecord) => item.label);
        let datasets = [];

        if (selectedActivityType === 'all' || selectedActivityType === 'watering') {
            datasets.push({
                label: 'Полив',
                data: dailyActivity.map((item: ActivityRecord) => item.watering),
                fill: true,
                backgroundColor: 'rgba(87, 181, 231, 0.2)',
                borderColor: 'rgba(87, 181, 231, 1)',
                tension: 0.4,
            });
        }
        if (selectedActivityType === 'all' || selectedActivityType === 'fertilizing') {
            datasets.push({
                label: 'Удобрение',
                data: dailyActivity.map((item: ActivityRecord) => item.fertilizing),
                fill: true,
                backgroundColor: 'rgba(141, 211, 199, 0.2)',
                borderColor: 'rgba(141, 211, 199, 1)',
                tension: 0.4,
            });
        }

        return {
            labels,
            datasets,
        };
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom' as const,
                labels: {
                    color: '#1f2937',
                },
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderColor: '#eee',
                borderWidth: 1,
                titleColor: '#1f2937',
                bodyColor: '#1f2937',
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1,
                },
                display: false,
            },
        },
    };

    const chartOptionsLine = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom' as const,
                labels: {
                    color: '#1f2937',
                },
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                borderColor: '#eee',
                borderWidth: 1,
                titleColor: '#1f2937',
                bodyColor: '#1f2937',
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    stepSize: 1,
                },
            },
        },
    };

    const handlePlantTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedPlantType(event.target.value as 'all' | PlantType);
    };

    const handleActivityTypeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedActivityType(event.target.value as 'all' | 'watering' | 'fertilizing');
    };

    return (
        <div className="stats-page">
            <div className="stats-header">
                <h2 className="stats-header__title">Статистика и аналитика</h2>
            </div>

            <div className="stats-grid">
                <div className="stats-card">
                    <div className="stats-card__header">
                        <h3 className="stats-card__title">Состояние растений</h3>
                        <select className="stats-card__select" value={selectedPlantType} onChange={handlePlantTypeChange}>
                            <option value="all">Все растения</option>
                            <option value="indoor">Комнатные</option>
                            <option value="outdoor">Уличные</option>
                        </select>
                    </div>
                    <div className="stats-card__chart">
                        {statsData && <Doughnut data={getHealthChartData()} options={chartOptions} />}
                    </div>
                </div>

                <div className="stats-card">
                    <div className="stats-card__header">
                        <h3 className="stats-card__title">Распределение по видам</h3>
                    </div>
                    <div className="stats-card__chart">
                        {statsData && <Pie data={getTypesChartData()} options={chartOptions} />}
                    </div>
                </div>
            </div>

            <div className="stats-card stats-card--full-width">
                <div className="stats-card__header">
                    <h3 className="stats-card__title">Активность ухода</h3>
                    <select className="stats-card__select" value={selectedActivityType} onChange={handleActivityTypeChange}>
                        <option value="watering">Полив</option>
                        <option value="fertilizing">Удобрение</option>
                        <option value="all">Все действия</option>
                    </select>
                </div>
                <div className="stats-card__chart">
                        {statsData && <Line data={getActivityChartData()} options={chartOptionsLine} />}
                </div>
            </div>
        </div>
    );
}; 