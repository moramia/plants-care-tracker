// Типы для растений
export enum PlantType {
    INDOOR = 'indoor',
    OUTDOOR = 'outdoor',
    SUCCULENT = 'succulent'
}

export enum LightRequirement {
    HIGH = 'high',
    MEDIUM = 'medium',
    LOW = 'low'
}

export enum WateringFrequency {
    DAILY = 'daily',
    WEEKLY = 'weekly',
    BIWEEKLY = 'biweekly',
    MONTHLY = 'monthly'
}

export enum PlantStatus {
    HEALTHY = 'healthy',
    NEEDS_ATTENTION = 'needs_attention',
    PROBLEMS = 'problems'
}

export interface Plant {
    id: string;
    name: string;
    latinName: string;
    type: PlantType;
    lightRequirement: LightRequirement;
    wateringFrequency: WateringFrequency;
    image?: string;
    notes?: string;
    status: PlantStatus;
    lastWatered: Date;
    nextWatering: Date;
    createdAt: Date;
}

// Типы для задач
export interface Task {
    id: string;
    plantId: string;
    plantName: string;
    type: 'watering' | 'fertilizing' | 'spraying' | 'pruning' | 'repotting';
    date: Date;
    time: string;
    isCompleted: boolean;
    repeat: 'none' | 'daily' | 'weekly' | 'monthly';
    notes?: string;
}

// Типы для статистики
export interface PlantStats {
    totalPlants: number;
    healthyPlants: number;
    needsAttention: number;
    completedTasks: number;
    upcomingTasks: number;
    wateringSchedule: {
        today: number;
        tomorrow: number;
        thisWeek: number;
    };
}

// Типы для аутентификации
export interface LoginData {
    email: string;
    password: string;
}

export interface RegisterData extends LoginData {
    firstName: string;
    lastName: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface ResetPasswordData {
    email: string;
}

export interface NewPasswordData {
    password: string;
    token: string;
}

// Типы для пользователя
export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    location?: string;
    stats?: PlantStats;
    plants?: Plant[];
    tasks?: Task[];
}

// Типы для фильтрации и сортировки
export interface PlantFilters {
    search?: string;
    type?: Plant['type'];
    sortBy?: 'name' | 'date' | 'health';
}

// Типы для уведомлений
export interface Notification {
    id: string;
    type: 'info' | 'success' | 'warning' | 'error';
    message: string;
    duration?: number;
}

// Типы для статистики
export interface HealthStats {
    healthy: number;
    needsAttention: number;
    problems: number;
}

export interface TypeDistribution {
    indoor: number;
    outdoor: number;
    succulent: number;
}

export interface ActivityRecord {
    label: string; // Например, 'Пн', 'Вт'
    watering: number;
    fertilizing: number;
}

export interface ActivityStats {
    daily: ActivityRecord[];
    weekly: ActivityRecord[];
    monthly: ActivityRecord[];
    yearly: ActivityRecord[];
}

export interface StatsResponse {
    healthStats: HealthStats;
    typeDistribution: TypeDistribution;
    activityStats: ActivityStats;
}
