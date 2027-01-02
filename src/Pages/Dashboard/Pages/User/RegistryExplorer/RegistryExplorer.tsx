import { useContext, useEffect, useState } from 'react';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import type { GridColDef } from '@mui/x-data-grid';
import { toast } from 'react-toastify';
import '../../../../../common.css';
import axios from '../../../../../utils/axios';
import GlobalContext from '../../../../../Context/GlobalContext';
import colors from '../../../../../Context/Colors';
import CustomCopyIcon from '../../../../../Components/CustomIcon/CustomCopyIcon';
import Explorer from '../../../../../Components/Explorer/Explorer';
import usePages from '../../../../../Components/Explorer/usePages';
import { Image, ImageVersion, explorerApi, formatSize, shortDigest } from '../../../../../utils/explorer';

function RegistryExplorer() {
    const { mode: _mode, counterpart, selectedProvider, region } = useContext(GlobalContext)
    const { registryId = '' } = useParams()
    const isAdmin = useLocation().pathname.startsWith('/admin')
    const [search, setSearch] = useSearchParams()
    const [name, setName] = useState('')
    const image = search.get('image') || ''
    const api = explorerApi('registry', registryId, isAdmin, selectedProvider.name, region.name)
    const images = usePages<Image>(image ? null : `${api}/images`, {})
    const versions = usePages<ImageVersion>(image ? `${api}/images/versions` : null, { image })
    const { next, loading, more, reload } = image ? versions : images

    useEffect(() => {
        axios.get(api).then(res => setName(res.data.name)).catch(() => { }) //? the message is already displayed
    }, [api])

    const copy = (text: string) => navigator.clipboard.writeText(text).then(() => toast.success(counterpart('common.message.copied')))

    const updated: GridColDef = {
        field: 'updated_at', headerName: counterpart('dashboard.explorer.table.updated'), width: 200,
        renderCell: ({ row }) => row.updated_at ? new Date(row.updated_at).toLocaleString() : ''
    }

    const imageColumns: GridColDef[] = [
        {
            field: 'name', headerName: counterpart('dashboard.explorer.table.image'), flex: 1, minWidth: 250, renderCell: ({ row }) =>
                <button type="button" title={row.reference} onClick={() => setSearch({ image: row.name })} style={{ background: 'none', border: 'none', padding: 0, color: colors.blue[_mode] }}>{row.name}</button>
        },
        updated
    ]

    const versionColumns: GridColDef[] = [
        { field: 'digest', headerName: counterpart('dashboard.explorer.table.digest'), width: 210, renderCell: ({ row }) => <code title={row.digest} style={{ color: colors.smallTitle[_mode] }}>{shortDigest(row.digest)}</code> },
        {
            field: 'tags', headerName: counterpart('dashboard.explorer.table.tags'), flex: 1, minWidth: 200, valueGetter: ({ row }) => row.tags.join(', '),
            renderCell: ({ row }) => <span title={row.tags.join(', ')}>{row.tags.join(', ') || '-'}</span>
        },
        { field: 'size', headerName: counterpart('dashboard.explorer.table.size'), width: 120, renderCell: ({ row }) => formatSize(row.size) || '-' },
        updated,
        { field: 'action', headerName: counterpart('dashboard.explorer.table.actions'), width: 100, sortable: false, renderCell: ({ row }) => <CustomCopyIcon title={counterpart('dashboard.explorer.copyPull')} onClick={() => copy(`docker pull ${row.reference}`)} /> }
    ]

    return (
        <Explorer
            kind="registry"
            back={`${isAdmin ? '/admin' : ''}/registry/${registryId}`}
            crumbs={[{ name: name || registryId, onClick: () => setSearch({}) }, ...(image ? [{ name: image, onClick: () => { } }] : [])]}
            columns={image ? versionColumns : imageColumns}
            rows={image ? versions.items.map((item, i) => ({ ...item, id: `${i}-${item.digest}` })) : images.items.map(item => ({ ...item, id: item.name }))}
            next={next}
            loading={loading}
            onMore={more}
            onReload={reload} />
    )
}

export default RegistryExplorer
