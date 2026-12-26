import React, { createContext, useState } from "react";

const ConfigMapFormContext = createContext<any>(undefined);

const dataIntitalValue = { key: "", value: "" }

interface ConfigMapProviderProps {
  children: React.ReactNode;
  update: (data: any, type: any) => void;
}

export function ConfigMapProvider({ children, update }: ConfigMapProviderProps) {

    const [cmData, setCmData] = useState([{ id: 1, ...dataIntitalValue }]);
    const [binaryData, setBinaryData] = useState([{ id: 1, ...dataIntitalValue }]);

    // DATA

    const updateCmData = (data: { key: string; value: string; id: number; }[]) => {
        setCmData(data);
        update(data, "data");
    };

    const updateSingleCmData = (id: any, data: any) => {
        const toUpdate = cmData[id - 1];
        toUpdate.key = data.key;
        toUpdate.value = data.value;
        updateCmData([...cmData]);
    }

    const addSingleCmData = () => {
        const newSingleCmData = { id: cmData.length + 1, ...dataIntitalValue };
        updateCmData([...cmData, newSingleCmData]);
    };

    const removeSingleCmData = (id: any) => {
        const updatedCmData = cmData.filter((v) => v.id !== id);
        updateCmData(updatedCmData);
    };

    // BINARY DATA

    const updateBinaryData = (data: { key: string; value: string; id: number; }[]) => {
        setBinaryData(data);
        update(data, "binaryData");
    };

    const updateSingleBinaryData = (id: any, data: any) => {
        const toUpdate = binaryData[id - 1];
        toUpdate.key = data.key;
        toUpdate.value = data.value;
        updateBinaryData([...binaryData]);
    }

    const addSingleBinaryData = () => {
        const newSingleBinaryData = { id: binaryData.length + 1, ...dataIntitalValue };
        updateBinaryData([...binaryData, newSingleBinaryData]);
    };

    const removeSingleBinaryData = (id: any) => {
        const updatedBinaryData = binaryData.filter((v) => v.id !== id);
        updateBinaryData(updatedBinaryData);
    };

    return (
        <ConfigMapFormContext.Provider
            value={{
                cmData,
                addSingleCmData,
                updateSingleCmData,
                updateCmData,
                removeSingleCmData,
                binaryData,
                addSingleBinaryData,
                updateSingleBinaryData,
                updateBinaryData,
                removeSingleBinaryData
            }}
        >
            {children}
        </ConfigMapFormContext.Provider>
    );
}

export default ConfigMapFormContext;
