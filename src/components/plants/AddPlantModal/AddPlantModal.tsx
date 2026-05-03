import React, { FC, useState } from 'react';
import { Modal } from '../../common/Modal/Modal';
import { Plant, PlantType, LightRequirement, WateringFrequency, PlantStatus } from '../../../types';
import { useUser } from '../../../contexts/UserContext';
import './AddPlantModal.css';

interface AddPlantModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (plantData: FormData) => void;
}

export const AddPlantModal: FC<AddPlantModalProps> = ({
    isOpen,
    onClose,
    onSave
}) => {
    const { user } = useUser();
    const [newPlant, setNewPlant] = useState<Omit<Plant, 'id' | 'image'>>({
        name: '',
        latinName: '',
        type: PlantType.INDOOR,
        lightRequirement: LightRequirement.MEDIUM,
        wateringFrequency: WateringFrequency.WEEKLY,
        lastWatered: new Date(),
        nextWatering: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        notes: '',
        status: PlantStatus.HEALTHY,
        createdAt: new Date()
    });
    const [imageFile, setImageFile] = useState<File | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setNewPlant(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData();

        for (const key in newPlant) {
            if (newPlant.hasOwnProperty(key)) {
                const value = (newPlant as any)[key];
                if (value instanceof Date) {
                    formData.append(key, value.toISOString());
                } else {
                    formData.append(key, value);
                }
            }
        }
        if (imageFile) {
            formData.append('image', imageFile);
        }

        onSave(formData);
        onClose();
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Новое растение">
            <form onSubmit={handleSubmit} className="add-plant-form">
                <div className="form-group">
                    <label htmlFor="name">Название растения</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={newPlant.name}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="latinName">Латинское название</label>
                    <input
                        type="text"
                        id="latinName"
                        name="latinName"
                        value={newPlant.latinName}
                        onChange={handleInputChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="type">Тип растения</label>
                    <select
                        id="type"
                        name="type"
                        value={newPlant.type}
                        onChange={handleInputChange}
                        required
                    >
                        <option value={PlantType.INDOOR}>Комнатное</option>
                        <option value={PlantType.OUTDOOR}>Уличное</option>
                        <option value={PlantType.SUCCULENT}>Суккулент</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="lightRequirement">Требования к освещению</label>
                    <select
                        id="lightRequirement"
                        name="lightRequirement"
                        value={newPlant.lightRequirement}
                        onChange={handleInputChange}
                        required
                    >
                        <option value={LightRequirement.HIGH}>Яркий свет</option>
                        <option value={LightRequirement.MEDIUM}>Средний свет</option>
                        <option value={LightRequirement.LOW}>Тень</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="wateringFrequency">Частота полива</label>
                    <select
                        id="wateringFrequency"
                        name="wateringFrequency"
                        value={newPlant.wateringFrequency}
                        onChange={handleInputChange}
                        required
                    >
                        <option value={WateringFrequency.DAILY}>Ежедневно</option>
                        <option value={WateringFrequency.WEEKLY}>Еженедельно</option>
                        <option value={WateringFrequency.BIWEEKLY}>Раз в две недели</option>
                        <option value={WateringFrequency.MONTHLY}>Ежемесячно</option>
                    </select>
                </div>

                <div className="form-group">
                    <label htmlFor="image">Фото растения</label>
                    <input
                        type="file"
                        id="image"
                        name="image"
                        accept="image/*"
                        onChange={handleImageChange}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="notes">Дополнительные заметки</label>
                    <textarea
                        id="notes"
                        name="notes"
                        value={newPlant.notes}
                        onChange={handleInputChange}
                        rows={3}
                    />
                </div>

                <div className="modal-actions">
                    <button type="button" className="button button--secondary" onClick={onClose}>
                        Отмена
                    </button>
                    <button type="submit" className="button button--primary">
                        Добавить
                    </button>
                </div>
            </form>
        </Modal>
    );
}; 