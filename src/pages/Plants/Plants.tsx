import React, { FC, useState, useEffect } from 'react';
import { PlantCard } from '../../components/plants/PlantCard/PlantCard';
import { Plant, PlantType, PlantStatus } from '../../types';
import { Notification } from '../../components/common/Notification/Notification';
import { Button } from '../../components/common/Button/Button';
import { AddPlantModal } from '../../components/plants/AddPlantModal/AddPlantModal';
import { PlantDetailsModal } from '../../components/plants/PlantDetailsModal/PlantDetailsModal';
import { useUser } from '../../contexts/UserContext';
import './Plants.css';

type SortBy = 'name' | 'date' | 'health';

export const Plants: FC = () => {
    const { plants, loading, error, addPlant, updatePlant, deletePlant, user } = useUser();
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
    const [filters, setFilters] = useState({
        search: '',
        type: undefined as Plant['type'] | undefined,
        sortBy: 'name' as SortBy
    });

    const handleAddPlant = async (plantData: FormData) => {
        try {
            await addPlant(plantData);
            setIsAddModalOpen(false);
        } catch (err) {
            console.error('Error adding plant:', err);
        }
    };

    const handleUpdatePlant = async (updatedPlant: Plant) => {
        try {
            const formData = new FormData();
            for (const key in updatedPlant) {
                if (updatedPlant.hasOwnProperty(key)) {
                    const value = (updatedPlant as any)[key];
                    if (value instanceof Date) {
                        formData.append(key, value.toISOString());
                    } else {
                        formData.append(key, value);
                    }
                }
            }
            await updatePlant(updatedPlant.id, formData);
            setIsDetailsModalOpen(false);
            setSelectedPlant(null);
        } catch (err) {
            console.error('Error updating plant:', err);
        }
    };

    const handleDeletePlant = async (id: string) => {
        try {
            await deletePlant(id);
            setIsDetailsModalOpen(false);
            setSelectedPlant(null);
        } catch (err) {
            console.error('Error deleting plant:', err);
        }
    };

    const handlePlantClick = (plant: Plant) => {
        setSelectedPlant(plant);
        setIsDetailsModalOpen(true);
    };

    const filteredPlants = plants.filter(plant => {
        const matchesSearch = plant.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                            plant.latinName.toLowerCase().includes(filters.search.toLowerCase());
        const matchesType = !filters.type || plant.type === filters.type;
        return matchesSearch && matchesType;
    }).sort((a, b) => {
        switch (filters.sortBy) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'date':
                const dateA = a.createdAt instanceof Date ? a.createdAt.getTime() : new Date(a.createdAt).getTime();
                const dateB = b.createdAt instanceof Date ? b.createdAt.getTime() : new Date(b.createdAt).getTime();
                return dateB - dateA;
            case 'health':
                return a.status.localeCompare(b.status);
            default:
                return 0;
        }
    });

    if (loading) {
        return <div className="loading">Загрузка...</div>;
    }

    return (
        <div className="plants-page">
            <div className="plants-header">
                <h1>Мои растения</h1>
            </div>
            <div className="plants-controls-container">
                <div className="plants-controls">
                    <div className="search-box">
                    <input
                        type="text"
                        placeholder="Поиск растений..."
                        value={filters.search}
                        onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                    />
                        <i className="ri-search-line"></i>
                    </div>
                    <div className="filters">
                    <select
                        value={filters.type || ''}
                        onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value as Plant['type'] || undefined }))}
                    >
                        <option value="">Все типы</option>
                        <option value="indoor">Комнатные</option>
                        <option value="outdoor">Уличные</option>
                        <option value="succulent">Суккуленты</option>
                    </select>
                    <select
                        value={filters.sortBy}
                        onChange={(e) => setFilters(prev => ({ ...prev, sortBy: e.target.value as SortBy }))}
                    >
                            <option value="name">По названию</option>
                        <option value="date">По дате добавления</option>
                        <option value="health">По состоянию</option>
                    </select>
                    </div>
                </div>
                <Button
                    variant="primary"
                    className="add-plant-button"
                    onClick={() => setIsAddModalOpen(true)}
                >
                    <i className="ri-add-line"></i>
                    Добавить растение
                </Button>
            </div>

            {error && (
                <Notification
                    type="error"
                    message={error}
                    onClose={() => {}}
                />
            )}

            <div className="plants-grid">
                {filteredPlants.length === 0 && !loading && !error ? (
                    <p>У вас пока нет растений. Добавьте первое!</p>
                ) : (
                     filteredPlants.map(plant => (
                    <PlantCard
                        key={plant.id}
                        plant={plant}
                            onClick={() => handlePlantClick(plant)}
                    />
                    ))
                )}
            </div>

            <AddPlantModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSave={handleAddPlant}
            />

            {selectedPlant && (
                <PlantDetailsModal
                    isOpen={isDetailsModalOpen}
                    onClose={() => {
                        setIsDetailsModalOpen(false);
                        setSelectedPlant(null);
                    }}
                    plant={selectedPlant}
                    onSave={handleUpdatePlant}
                    onDelete={handleDeletePlant}
                />
            )}
        </div>
    );
};
