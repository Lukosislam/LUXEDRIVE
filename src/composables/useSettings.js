import { reactive, watch } from 'vue';
import { getSettings, saveSettings } from '../services/storage';

const settings = reactive(getSettings());

watch(
  settings,
  () => {
    saveSettings(settings);
  },
  { deep: true },
);

export function useSettings() {
  const setTheme = (theme) => {
    settings.theme = theme;
  };

  const setColorScheme = (colorScheme) => {
    settings.colorScheme = colorScheme;
  };

  const setViewMode = (viewMode) => {
    settings.viewMode = viewMode;
  };

  const setConfirmDelete = (confirmDelete) => {
    settings.confirmDelete = confirmDelete;
  };

  return {
    settings,
    setTheme,
    setColorScheme,
    setViewMode,
    setConfirmDelete,
  };
}
