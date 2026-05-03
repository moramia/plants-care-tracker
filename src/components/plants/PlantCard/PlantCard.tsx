import React from 'react';
import { Plant, PlantType, PlantStatus, LightRequirement } from '../../../types';
import './PlantCard.css';

interface PlantCardProps {
    plant: Plant;
    onClick?: (plant: Plant) => void;
}

export const PlantCard: React.FC<PlantCardProps> = ({ plant, onClick }) => {
    const getTypeLabel = (type: PlantType) => {
        switch (type) {
            case PlantType.INDOOR:
                return 'Комнатное';
            case PlantType.OUTDOOR:
                return 'Уличное';
            case PlantType.SUCCULENT:
                return 'Суккулент';
            default:
                return type;
        }
    };

    const getStatusLabel = (status: PlantStatus) => {
        switch (status) {
            case PlantStatus.HEALTHY:
                return 'Здоровое';
            case PlantStatus.NEEDS_ATTENTION:
                return 'Требует внимания';
            case PlantStatus.PROBLEMS:
                return 'Проблемы';
            default:
                return status;
        }
    };

    const getLightLabel = (light: LightRequirement) => {
        switch (light) {
            case LightRequirement.HIGH:
                return 'Яркий свет';
            case LightRequirement.MEDIUM:
                return 'Средний свет';
            case LightRequirement.LOW:
                return 'Тень';
            default:
                return light;
        }
    };

    const getStatusClass = (status: PlantStatus) => {
        switch (status) {
            case PlantStatus.HEALTHY:
                return 'status-healthy';
            case PlantStatus.NEEDS_ATTENTION:
                return 'status-needs-attention';
            case PlantStatus.PROBLEMS:
                return 'status-problems';
            default:
                return '';
        }
    };

    const getDaysUntilWatering = (nextWatering: Date | string) => {
        const nextWateringDate = typeof nextWatering === 'string' ? new Date(nextWatering) : nextWatering;
        const today = new Date();
        // Устанавливаем время в 00:00 для корректного сравнения дней
        today.setHours(0, 0, 0, 0);
        nextWateringDate.setHours(0, 0, 0, 0);

        const diffTime = nextWateringDate.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) return 'Сегодня';
        if (diffDays === 1) return 'Завтра';
        if (diffDays < 0) return `Просрочено (${Math.abs(diffDays)} дн.)`;
        return `Через ${diffDays} дней`;
    };

    return (
        <div
            className="plant-card"
            data-testid="plant-card"
            onClick={() => onClick && onClick(plant)}
        >
            <div className="plant-card-image">
                <img
                    src={plant.image ? `http://localhost:3001${plant.image}` : '/placeholder-plant.jpg'}
                    alt={plant.name}
                />
            </div>
            <div className="plant-card-content">
                <div className="plant-card-header">
                    <h3 className="plant-name">{plant.name}</h3>
                    <span className={`plant-status ${getStatusClass(plant.status)}`}>
                        {getStatusLabel(plant.status)}
                    </span>
                </div>
                <p className="plant-latin-name">{plant.latinName}</p>
                <div className="plant-details">
                    <div className="plant-detail-row">
                        <i className="ri-drop-line"></i>
                        <span>{getDaysUntilWatering(plant.nextWatering)}</span>
                    </div>
                    <div className="plant-detail-row">
                        <i className="ri-sun-line"></i>
                        <span>{getLightLabel(plant.lightRequirement)}</span>
                </div>
                </div>
            </div>
        </div>
    );
}; 