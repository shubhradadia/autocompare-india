import React, { createContext, useContext, useState } from 'react';

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [selectedCars, setSelectedCars] = useState([]);
  const [comparisons, setComparisons] = useState([]);

  const addCar = (car) => {
    if (!selectedCars.find((c) => c._id === car._id)) {
      if (selectedCars.length < 3) {
        setSelectedCars([...selectedCars, car]);
        return true;
      }
      return false;
    }
    return true;
  };

  const removeCar = (carId) => {
    setSelectedCars(selectedCars.filter((c) => c._id !== carId));
  };

  const clearSelection = () => {
    setSelectedCars([]);
  };

  const saveComparison = (comparison) => {
    setComparisons([...comparisons, comparison]);
  };

  const value = {
    selectedCars,
    comparisons,
    addCar,
    removeCar,
    clearSelection,
    saveComparison,
    canCompare: selectedCars.length >= 2,
    isMaxCapacity: selectedCars.length >= 3,
  };

  return (
    <CompareContext.Provider value={value}>{children}</CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error('useCompare must be used within CompareProvider');
  }
  return context;
};
