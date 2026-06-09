const ITEMS_KEY = 'luxedrive_items';
const SETTINGS_KEY = 'luxedrive_settings';

const defaultItems = [
  {
    id: 'seed-1',
    title: 'Toyota Camry',
    description: 'Комфортный седан для города и междугородних поездок. Автомат, 2022 год, расход 7.5 л/100 км.',
    category: 'Комфорт',
    createdAt: Date.now() - 86400000 * 4,
    isDone: false,
    deletedAt: null,
  },
  {
    id: 'seed-2',
    title: 'BMW 5 Series',
    description: 'Бизнес-класс с кожаным салоном, климат-контролем и расширенной страховкой.',
    category: 'Бизнес',
    createdAt: Date.now() - 86400000 * 3,
    isDone: true,
    deletedAt: null,
  },
  {
    id: 'seed-3',
    title: 'Kia Sportage',
    description: 'Универсальный кроссовер для семьи, багажа и выездов за город.',
    category: 'Кроссовер',
    createdAt: Date.now() - 86400000,
    isDone: false,
    deletedAt: null,
  },
];

const defaultSettings = {
  theme: 'dark',
  colorScheme: 'orange',
  viewMode: 'cards',
  confirmDelete: true,
};

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn(`Cannot read ${key} from localStorage`, error);
    return fallback;
  }
}

export function getItems() {
  return readJson(ITEMS_KEY, []);
}

export function saveItems(items) {
  // Сохранение централизовано, чтобы UI не работал с localStorage напрямую.
  localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
}

export function getSettings() {
  return { ...defaultSettings, ...readJson(SETTINGS_KEY, defaultSettings) };
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function initDataIfEmpty() {
  const items = getItems();
  if (items.length === 0) {
    saveItems(defaultItems);
    return defaultItems;
  }
  return items;
}
