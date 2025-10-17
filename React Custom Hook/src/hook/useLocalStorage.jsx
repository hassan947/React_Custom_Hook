import React, { useState } from "react";

function useLocalStorage(key, defaultValue) {
  const [localStorageValue, setLocalStorageValue] = useState(() => {
    try {
      const val = localStorage.getItem(key);
      if (val) {
        return JSON.parse(val);
      } else {
        localStorage.setItem(key, JSON.stringify(defaultValue));
        return defaultValue;
      }
    } catch (error) {
      console.log("error: ", error);
      localStorage.setItem(key, JSON.stringify(defaultValue));
      return defaultValue;
    }
  });

  const setLocalStorage = (valueOrFunc) => {
    let newValue;
    if (typeof valueOrFunc === "function") {
        newValue = valueOrFunc(localStorageValue)
        
        
    } else {
      newValue = valueOrFunc;
    }
    localStorage.setItem(key, JSON.stringify(newValue));
    setLocalStorageValue(newValue);
  };

  return [localStorageValue, setLocalStorage];
}

export default useLocalStorage;
