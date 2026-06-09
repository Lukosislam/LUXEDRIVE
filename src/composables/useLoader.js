import { ref } from 'vue';

const isLoading = ref(false);
let timerId = null;

export function useLoader() {
  const showLoader = () => {
    clearTimeout(timerId);
    isLoading.value = true;
  };

  const hideLoader = () => {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      isLoading.value = false;
    }, 350);
  };

  return {
    isLoading,
    showLoader,
    hideLoader,
  };
}
