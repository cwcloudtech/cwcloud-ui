import { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import GlobalContext from '../../Context/GlobalContext';
import colors from '../../Context/Colors';
import CardComponent from '../Cards/CardComponent/CardComponent';
import LoadingButton from '../LoadingButton/LoadingButton';
import DataTable from '../Table/DataTable';
import Translate from '../Translate/Translate';
import { Explorable } from '../../utils/explorer';

interface Crumb {
    name: string;
    onClick: () => void;
}

interface ExplorerProps {
    kind: Explorable;
    back: string;
    crumbs: Crumb[];
    columns: any[];
    rows: any[];
    next: string | null;
    loading: boolean;
    onMore: () => void;
    onReload: () => void;
}

//? where one is, then a list with its following pages
function Explorer(props: ExplorerProps) {
    const { mode: _mode, counterpart } = useContext(GlobalContext)
    const last = props.crumbs.length - 1

    return (
        <div>
            <div className="goBack">
                <NavLink to={props.back} className="link" style={{ color: colors.blue[_mode] }}>
                    <i className="fa-solid fa-arrow-left iconStyle" style={{ color: colors.blue[_mode] }}></i>
                    <Translate content={`dashboard.explorer.${props.kind}.back`} />
                </NavLink>
            </div>
            <CardComponent title={counterpart(`dashboard.explorer.${props.kind}.title`)} subtitle={counterpart(`dashboard.explorer.${props.kind}.description`)}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', paddingBottom: '10px' }}>
                    <nav aria-label="breadcrumb" style={{ overflowWrap: 'anywhere', color: colors.secondText[_mode] }}>
                        {props.crumbs.map((crumb, i) => (
                            <span key={i}>
                                {i > 0 && ' / '}
                                {i === last
                                    ? <strong>{crumb.name}</strong>
                                    : <button type="button" onClick={crumb.onClick} style={{ background: 'none', border: 'none', padding: 0, color: colors.blue[_mode] }}>{crumb.name}</button>}
                            </span>
                        ))}
                    </nav>
                    <LoadingButton icon="fa-solid fa-rotate" className="cw-toolbar-button" loading={props.loading} onClick={props.onReload}>
                        <Translate content="dashboard.explorer.refresh" />
                    </LoadingButton>
                </div>
                <DataTable
                    noCreate
                    icon={props.kind === 'bucket' ? 'fa-solid fa-cube' : 'fa-brands fa-docker'}
                    emptyMessage={counterpart(props.loading ? 'dashboard.explorer.loading' : 'dashboard.explorer.empty')}
                    columns={props.columns}
                    rows={props.rows}
                    pageSize={100} />
                {props.next && <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '10px' }}>
                    <LoadingButton icon="fa-solid fa-chevron-down" className="cw-toolbar-button" loading={props.loading} onClick={props.onMore}>
                        <Translate content="dashboard.explorer.more" />
                    </LoadingButton>
                </div>}
            </CardComponent>
        </div>
    )
}

export default Explorer
