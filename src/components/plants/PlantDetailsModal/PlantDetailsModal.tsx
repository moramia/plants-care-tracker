import React, { FC, useState } from 'react';
import { Modal } from '../../common/Modal/Modal';
import { Plant } from '../../../types';
import './PlantDetailsModal.css';

interface PlantDetailsModalProps {
    isOpen: boolean;
    onClose: () => void;
    plant: Plant;
    onSave: (plant: Plant) => void;
    onDelete: (id: string) => void;
}

export const PlantDetailsModal: FC<PlantDetailsModalProps> = ({
    isOpen,
    onClose,
    plant,
    onSave,
    onDelete
}) => {
    const [editedPlant, setEditedPlant] = useState<Plant>(plant);
    const [isEditing, setIsEditing] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setEditedPlant(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(editedPlant);
        setIsEditing(false);
    };

    const handleDeleteClick = () => {
        if (window.confirm('Вы уверены, что хотите удалить это растение?')) {
            onDelete(plant.id);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Информация о растении">
            <form onSubmit={handleSubmit} className="plant-details-form">
                <div className="form-group">
                    <label htmlFor="name">Название растения</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={editedPlant.name}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="latinName">Латинское название</label>
                    <input
                        type="text"
                        id="latinName"
                        name="latinName"
                        value={editedPlant.latinName}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="type">Тип растения</label>
                    <select
                        id="type"
                        name="type"
                        value={editedPlant.type}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                    >
                        <option value="indoor">Комнатное</option>
                        <option value="outdoor">Уличное</option>
                        <option value="succulent">Суккулент</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="lightRequirement">Требования к освещению</label>
                    <select
                        id="lightRequirement"
                        name="lightRequirement"
                        value={editedPlant.lightRequirement}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                    >
                        <option value="high">Яркий свет</option>
                        <option value="medium">Средний свет</option>
                        <option value="low">Тень</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="wateringFrequency">Частота полива</label>
                    <select
                        id="wateringFrequency"
                        name="wateringFrequency"
                        value={editedPlant.wateringFrequency}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                    >
                        <option value="daily">Ежедневно</option>
                        <option value="weekly">Еженедельно</option>
                        <option value="biweekly">Раз в две недели</option>
                        <option value="monthly">Ежемесячно</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="notes">Дополнительные заметки</label>
                    <textarea
                        id="notes"
                        name="notes"
                        value={editedPlant.notes}
                        onChange={handleInputChange}
                        disabled={!isEditing}
                        rows={3}
                    />
                </div>

                <div className="modal-actions">
                     {!isEditing && (
                         <button type="button" className="button button--danger" onClick={handleDeleteClick}>
                             Удалить
                         </button>
                     )}
                    {isEditing ? (
                        <>
                            <button type="button" className="button button--secondary" onClick={() => setIsEditing(false)}>
                                Отмена
                            </button>
                            <button type="submit" className="button button--primary">
                                Сохранить
                            </button>
                        </>
                    ) : (
                        <>
                            <button type="button" className="button button--primary" onClick={() => setIsEditing(true)}>
                                Редактировать
                            </button>
                        </>
                    )}
                </div>
            </form>
        </Modal>
    );
}; 