const resetField = (id: string) => {
    (document.getElementById(id) as HTMLInputElement).value = ""
}

export default resetField;
