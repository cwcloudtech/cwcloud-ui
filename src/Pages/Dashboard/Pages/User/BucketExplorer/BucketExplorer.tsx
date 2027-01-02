import { useContext, useEffect, useState } from 'react';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import type { GridColDef } from '@mui/x-data-grid';
import '../../../../../common.css';
import axios from '../../../../../utils/axios';
import GlobalContext from '../../../../../Context/GlobalContext';
import colors from '../../../../../Context/Colors';
import CustomDownloadIcon from '../../../../../Components/CustomIcon/CustomDownloadIcon';
import Explorer from '../../../../../Components/Explorer/Explorer';
import usePages from '../../../../../Components/Explorer/usePages';
import { BucketObject, explorerApi, formatSize, parentFolders } from '../../../../../utils/explorer';

function BucketExplorer() {
    const { mode: _mode, counterpart, selectedProvider, region } = useContext(GlobalContext)
    const { bucketId = '' } = useParams()
    const isAdmin = useLocation().pathname.startsWith('/admin')
    const [search, setSearch] = useSearchParams()
    const [name, setName] = useState('')
    const path = search.get('path') || ''
    const api = explorerApi('bucket', bucketId, isAdmin, selectedProvider.name, region.name)
    const { items, next, loading, more, reload } = usePages<BucketObject>(`${api}/objects`, { path })

    useEffect(() => {
        axios.get(api).then(res => setName(res.data.name)).catch(() => { }) //? the message is already displayed
    }, [api])

    const open = (folder: string) => setSearch(folder ? { path: folder } : {})

    //? the address is the one of the provider, which sends the file as an attachment
    const download = (file: string) => {
        axios.get(`${api}/download`, { params: { path: file } })
            .then(res => window.location.assign(res.data.url))
            .catch(() => { }) //? the message is already displayed
    }

    const columns: GridColDef[] = [
        {
            field: 'name', headerName: counterpart('dashboard.explorer.table.name'), flex: 1, minWidth: 250, renderCell: ({ row }) => row.type === 'folder'
                ? <button type="button" title={row.name} onClick={() => open(row.path)} style={{ background: 'none', border: 'none', padding: 0, color: colors.blue[_mode] }}>
                    <i className="fa-solid fa-folder" /> {row.name}
                </button>
                : <span title={row.name}><i className="fa-regular fa-file" /> {row.name}</span>
        },
        { field: 'size', headerName: counterpart('dashboard.explorer.table.size'), width: 120, renderCell: ({ row }) => formatSize(row.size) },
        { field: 'updated_at', headerName: counterpart('dashboard.explorer.table.updated'), width: 200, renderCell: ({ row }) => row.updated_at ? new Date(row.updated_at).toLocaleString() : '' },
        { field: 'action', headerName: counterpart('dashboard.explorer.table.actions'), width: 100, sortable: false, renderCell: ({ row }) => row.type === 'file' && <CustomDownloadIcon onClick={() => download(row.path)} /> }
    ]

    return (
        <Explorer
            kind="bucket"
            back={`${isAdmin ? '/admin' : ''}/bucket/${bucketId}`}
            crumbs={[{ name: name || bucketId, onClick: () => open('') }, ...parentFolders(path).map(folder => ({ name: folder.name, onClick: () => open(folder.path) }))]}
            columns={columns}
            rows={items.map(item => ({ ...item, id: item.path }))}
            next={next}
            loading={loading}
            onMore={more}
            onReload={reload} />
    )
}

export default BucketExplorer
