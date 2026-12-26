const getSelectedProgrammingLanguage = (selectedLanguage: string) => {
    if (selectedLanguage === "blockly") {
        return "python"
    } else {
        return selectedLanguage
    }
}

export default getSelectedProgrammingLanguage;