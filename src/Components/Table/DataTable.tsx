import React, { useContext, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { CheckBox } from '@mui/icons-material';
import classes from './Table.module.css';
import CustomDeleteIcon from '../CustomIcon/CustomDeleteIcon'
import { Stack, useMediaQuery } from '@mui/material';
import LoadingButton from '../LoadingButton/LoadingButton';
import GlobalContext from '../../Context/GlobalContext';
import colors from "../../Context/Colors";
import { useNavigate } from 'react-router-dom';

interface DataTableProps {
  pageSize?: number;
  page?: number;
  onPageChange?: (...args: any[]) => any;
  icon?: string;
  emptyMessage?: string;
  noCreate?: boolean;
  createMessage?: string;
  createUrl?: string;
  onCreate?: (...args: any[]) => any;
  paginationMode?: "client" | "server";
  rowCount?: number;
  rows: { id: any; card: string; brand: any; expiration: string; }[];
  onSelectionChange?: React.Dispatch<React.SetStateAction<any[]>>;
  columns: any;
  checkboxSelection?: boolean;
  getRowId?: (...args: any[]) => any;
  getRowHeight?: (params: any) => any;
  onDeleteSelection?: (...args: any[]) => any;
  setMultiSelection?: React.Dispatch<React.SetStateAction<boolean>>;
  onDeelte?: boolean;
  loading?: boolean;
}

//? on a phone the columns keep a width one can read, and the table scrolls
const MOBILE_COLUMN_WIDTH = 150;
const MOBILE_ID_WIDTH = 70;

const DataTable = (props: DataTableProps) => {
    const mobile = useMediaQuery('(max-width: 899.95px)', { noSsr: true });
    const columns = mobile
        ? props.columns.map((column: any) => {
            if (column.field === 'id' && column.width > MOBILE_ID_WIDTH && props.rows?.every((row: any) => String(row.id).length < 8))
                return { ...column, width: MOBILE_ID_WIDTH, minWidth: MOBILE_ID_WIDTH };
            return column.flex && !column.minWidth ? { ...column, minWidth: MOBILE_COLUMN_WIDTH } : column;
        })
        : props.columns;
    const { counterpart } = useContext(GlobalContext);
    const context = useContext(GlobalContext);
    const _mode = context.mode;
    const [selectedItems, setSelectedItems] = useState<any[]>([])
    const [pageSize, setPageSize] = useState(5);
    const navigate = useNavigate()
    return (
        <div style={{ height: 400, width: '100%', backgroundColor: colors.secondBackground[_mode], borderRadius: "5px", marginTop: "5px" }}>
            <DataGrid style={{ color: colors.secondText[_mode], borderColor: colors.gridBorder[_mode] }}
                components={{
                    NoRowsOverlay: () => (
                        <Stack height="100%" alignItems="center" justifyContent="center">
                            {props.icon && <i className={props.icon} style={{ fontSize: "45px", color: colors.blue[_mode] }}></i>}
                            <h5 style={{ textAlign: 'center', fontSize: '14px', marginTop: '10px', color: colors.mainText[_mode] }}>{
                                props.emptyMessage || counterpart('common.table.emptyRowsMessage')
                            }</h5>
                            {(!props.noCreate && props.createMessage) && <div style={{ zIndex: '999', marginTop: '10px' }}>
                                <LoadingButton icon="fa-solid fa-plus"
                                    onClick={() => props.createUrl ? navigate(props.createUrl) : props.onCreate?.()}
                                    style={{ fontSize: '13px', textTransform: 'none', whiteSpace: 'nowrap', width: 'auto' }}>
                                    {props.createMessage}
                                </LoadingButton>
                            </div>}
                        </Stack>
                    )
                }}
                pageSize={pageSize}
                onPageSizeChange={(newPageSize) => setPageSize(newPageSize)}
                pagination
                rowsPerPageOptions={[5, 10, 20, 50, 100]}
                onSelectionModelChange={(e) => { setSelectedItems(e) }}
                rows={props.rows}
                selectionModel={selectedItems}
                columns={columns}
                disableColumnSelector
                disableSelectionOnClick
                checkboxSelection={props.checkboxSelection}
                getRowId={props.getRowId}
                getRowHeight={props.getRowHeight}
            />
            {selectedItems.length > 0 && < div className={classes.selectionDeleteContainer}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <CheckBox color='primary' onClick={() => setSelectedItems([])} />
                    <h5 className={classes.selectionText}>
                        {`${selectedItems.length} item${selectedItems.length > 1 ? 's' : ''} selected`}
                    </h5>
                </div>
                <div>
                    <CustomDeleteIcon onClick={() => props.onDeleteSelection?.(selectedItems)} />
                </div>
            </div >
            }
        </div>
    );
}

export default DataTable