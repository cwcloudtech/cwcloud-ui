import React, { createContext, useState } from "react";

const SecretsFormContext = createContext<any>(undefined);
const secretData = {
  key: "",
  value: "",
};
interface SecretsFormProviderProps {
  children: React.ReactNode;
  update: (data: any, type: any) => void;
}

export function SecretsFormProvider({ children, update }: SecretsFormProviderProps) {
  const [secrets, setSecrets] = useState([{ id: 1, ...secretData }]);

  const updateSecrets = (data: { key: string; value: string; id: number; }[]) => {
    setSecrets(data);
    update(data,"data");
  };

  const addSecretData = () => {
    updateSecrets([...secrets, { id: secrets.length + 1, ...secretData }]);
  };

  const removeSecretData = (id: any) => {
    const newSecrets = secrets.filter((secret) => secret.id !== id);
    updateSecrets(newSecrets);
  };

  const updateSecretData = (id: any, data: any) => {
    const newSecrets = secrets.map((secret) => {
      if (secret.id === id) {
        return { ...secret, ...data };
      }
      return secret;
    });
    updateSecrets(newSecrets);
  };

  return (
    <SecretsFormContext.Provider
      value={{
        secrets,
        updateSecretData,
        addSecretData,
        removeSecretData,
      }}
    >
      {children}
    </SecretsFormContext.Provider>
  );
}

export default SecretsFormContext;
