const filteredListWithoutRemovedElement = (id: any[], list: any[]) => {
    const index = list.findIndex(elem => elem.id === id)
    const _list = [...list]
    _list.splice(index, 1)
    return _list
}

// The rows whose name contains the search term (case-insensitive): the search
// filter of the datatables.
export const filterByName = (list: any[], search: string) => {
    const term = String(search || "").trim().toLowerCase()
    const rows = Array.isArray(list) ? list : []
    return term ? rows.filter(row => String(row?.name || "").toLowerCase().includes(term)) : rows
}

export default filteredListWithoutRemovedElement;
