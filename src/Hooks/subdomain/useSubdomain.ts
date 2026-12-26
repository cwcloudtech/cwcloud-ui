import { useState } from "react";

function useTableArgs(args: any[], setArgs: React.Dispatch<React.SetStateAction<any[]>>) {
  const [showArgsModalForm, setShowArgsModalForm] = useState(false);
  const [selectedArg, setSelectedArg] = useState<any>(null);

  const handleChangeArgs = (index: any, value: any) => {
    const updatedArgs = [...args];
    updatedArgs[index] = value;
    setArgs(updatedArgs);
  };

  const handleAddNewArgs = () => {
    setSelectedArg(null);
    setArgs([...args, ""]);
    setShowArgsModalForm(true);
  };

  const handleEditArgs = (index: any) => {
    var selectedArg = args[index];
    setSelectedArg({ index: index, value: selectedArg });
    setShowArgsModalForm(true);
  };

  const handleDeleteArgs = (index: any) => {
    const updatedArgs = [...args];
    updatedArgs.splice(index, 1);
    setArgs(updatedArgs);
  };

  return {
    showArgsModalForm,
    setShowArgsModalForm,
    selectedArg,
    setSelectedArg,
    handleChangeArgs,
    handleAddNewArgs,
    handleEditArgs,
    handleDeleteArgs,
  };
}

export default useTableArgs;
