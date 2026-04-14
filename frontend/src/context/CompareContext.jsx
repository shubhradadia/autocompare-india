import React, { createContext, useContext, useState } from 'react';

const CompareContext = createContext();

export const CompareProvider = ({ children }) => {
  const [selectedCars, setSelectedCars] = useState([]);
  const [comparisons, setComparisons] = useState([]);

  const addCar = (car) => {
    if (!selectedCars.find((c) => c._id === car._id)) {
      setSelectedCars([...selectedCars, car]);
    }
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
