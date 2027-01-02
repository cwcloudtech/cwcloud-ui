import React, { useContext, useState } from 'react';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Checkbox from '@mui/material/Checkbox';
import Divider from '@mui/material/Divider';
import MButton from '@mui/material/Button';
import classes from "./DragDropList.module.css"
import '../../common.css';
import GlobalContext from '../../Context/GlobalContext';
import colors from "../../Context/Colors";
import { IconButton, Tooltip } from '@mui/material';
import { Col, Row } from 'reactstrap';
import AddIcon from '@mui/icons-material/Add';
import Translate from '../Translate/Translate';

const not = (a: any[], b: any[]) => {
    return a.filter((value) => b.indexOf(value) === -1);
}

const intersection = (a: any[], b: any[]) => {
    return a.filter((value) => b.indexOf(value) !== -1);
}

const union = (a: any[], b: any) => {
    return [...a, ...not(b, a)];
}

interface DragDropListProps {
  unselectedRoles: any[];
  selectedRoles: any[];
  setSelectedRoles: React.Dispatch<React.SetStateAction<any[]>>;
  setUnselectedRoles: React.Dispatch<React.SetStateAction<any[]>>;
  externalRolesEnabled: boolean;
  externalRoles?: any[];
  removeExternalRole?: (roleName: any) => void;
  title: string;
  addExternalRole?: () => void;
  roles?: any[];
}

const DragDropList = (props: DragDropListProps) => {
    const context = useContext(GlobalContext);
    const _mode = context.mode;
    const backgroundColor = _mode === "dark" ? "#111a2b" : "#0a6eb4";
    const [checked, setChecked] = useState<any[]>([]);
    const leftChecked = intersection(checked, props.unselectedRoles);
    const rightChecked = intersection(checked, props.selectedRoles);
    const [dragStarted, setDragStarted] = useState(false);
    const handleToggle = (value: any) => () => {
        const currentIndex = checked.indexOf(value);
        const newChecked = [...checked];
        if (currentIndex === -1) {
            newChecked.push(value);
        } else {
            newChecked.splice(currentIndex, 1);
        }
        setChecked(newChecked);
    };

    const numberOfChecked = (items: any[]) =>
        intersection(checked, items).length;

    const handleToggleAll = (items: any[]) => () => {
        if (numberOfChecked(items) === items.length) {
            setChecked(not(checked, items));
        } else {
            setChecked(union(checked, items));
        }
    };

    const handleCheckedRight = () => {
        props.setSelectedRoles(props.selectedRoles.concat(leftChecked));
        props.setUnselectedRoles(not(props.unselectedRoles, leftChecked));
        setChecked(not(checked, leftChecked));
    };

    const handleCheckedLeft = () => {
        props.setUnselectedRoles(props.unselectedRoles.concat(rightChecked));
        props.setSelectedRoles(not(props.selectedRoles, rightChecked));
        setChecked(not(checked, rightChecked));
    };

    const handleOnDragEndSelectedRoles = (result: { source: { droppableId: any; index: any; } | null; destination: { droppableId: any; index: any; }; }) => {
        setDragStarted(false);
        if (!result.source || !result.destination) return;
        if (result.destination.droppableId === 'Chosen' && result.source.droppableId === "Chosen") {
            const item = Array.from(props.selectedRoles)
            const [reorderItem] = item.splice(result.source.index, 1)
            item.splice(result.destination.index, 0, reorderItem)
            props.setSelectedRoles(item)
        } else if (result.destination.droppableId === 'Choices' && result.source.droppableId === "Choices") {
            const item = Array.from(props.unselectedRoles)
            const [reorderItem] = item.splice(result.source.index, 1)
            item.splice(result.destination.index, 0, reorderItem)
            props.setUnselectedRoles(item)
        }
    }

    const isExternalRole = (roleName: any) => {
        if (props.externalRolesEnabled)
            return props.externalRoles!.find(role => role.name === roleName)
        return false;
    }

    const [dragSource, setDragSource] = useState<{ droppableId: any; index: any; } | null>(null);

    const handleDragStart = (droppableId: string, index: number) => (e: any) => {
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', String(index));
        setDragSource({ droppableId, index });
        setDragStarted(true);
    }

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    }

    const handleDrop = (droppableId: string, index: number) => (e: any) => {
        e.preventDefault();
        e.stopPropagation();
        handleOnDragEndSelectedRoles({
            source: dragSource,
            destination: { droppableId, index },
        });
        setDragSource(null);
    }

    const handleDragEnd = () => {
        setDragSource(null);
        setDragStarted(false);
    }

    const showDeleteButton = (value: any) => {
        if (!isExternalRole(value) || dragStarted)
            return null;

        const handleDelete = () => {
            props.removeExternalRole?.(value);
        }

        return (
            <Col className={classes.delExternalRole} xs={2} md={2} lg={1}>
                <IconButton onClick={handleDelete}>
                    <i className={`fa-solid fa-trash ${classes.trashIcon} ${classes.delButton}`}></i>
                </IconButton>
            </Col>
        );
    }

    const customList = (title: string, items: any[]) => (
        <Card>
            <CardHeader style={{ backgroundColor: colors.secondBackground[_mode] }}
                sx={{ px: 2, py: 1 }}
                avatar={
                    <Checkbox
                        onClick={handleToggleAll(items)}
                        checked={numberOfChecked(items) === items.length && items.length !== 0}
                        indeterminate={
                            numberOfChecked(items) !== items.length && numberOfChecked(items) !== 0
                        }
                        disabled={items.length === 0}
                        inputProps={{
                            'aria-label': 'all items selected',
                        }}
                    />
                }
                title={title}
                subheader={`${numberOfChecked(items)}/${items.length} selected`}
            />
            <Divider style={{ backgroundColor: colors.secondText[_mode] }} />
            <List
                        onDragOver={handleDragOver}
                        onDrop={handleDrop(title, Math.max(items.length - 1, 0))}
                        sx={{
                            width: "100%",
                            height: { xs: 240, md: 430 },
                            bgcolor: colors.secondBackground[_mode],
                            overflow: "auto",
                            overflowX: "hidden",
                        }}
                        dense
                        component="div"
                        role="list"
                    >
                        {items.map((value, index) => {
                            const labelId = `transfer-list-all-item-${value}-label`;
                            return (
                                <Row key={value}>
                                    <Col xs={10} md={9} lg={10}>
                                                <ListItem
                                                    draggable
                                                    onDragStart={handleDragStart(title, index)}
                                                    onDragOver={handleDragOver}
                                                    onDrop={handleDrop(title, index)}
                                                    onDragEnd={handleDragEnd}
                                                    style={{ cursor: 'grab', opacity: dragSource && dragSource.droppableId === title && dragSource.index === index ? 0.5 : 1 }}
                                                    role="listitem"
                                                    button
                                                    onClick={handleToggle(value)}
                                                >
                                                    <ListItemIcon>
                                                        <Checkbox
                                                            checked={checked.indexOf(value) !== -1}
                                                            tabIndex={-1}
                                                            disableRipple
                                                            inputProps={{
                                                                'aria-labelledby': labelId,
                                                            }}
                                                        />
                                                    </ListItemIcon>
                                                    <ListItemText id={labelId} primary={`${value}`}
                                                        primaryTypographyProps={{ fontWeight: "bold" }}
                                                        secondary={isExternalRole(value) ? "External" : null}
                                                        secondaryTypographyProps={{ fontStyle: "italic", color: colors.secondText[_mode], fontSize: "13px" }} />
                                                    {title === "Chosen" && value !== items[0] && value !== items[items.length - 1] ?
                                                        <ListItemIcon className={classes.listIconArrowUpDown}>
                                                            <i className={["fa-solid fa-caret-up", classes.arrowUpDown].join(' ')}></i>
                                                            <i className={["fa-solid fa-caret-down", classes.arrowUpDown].join(' ')}></i>
                                                        </ListItemIcon> : title === "Chosen" && value === items[0] ?
                                                            <ListItemIcon className={classes.listIconArrowUpDown}>
                                                                <i className={["fa-solid fa-caret-down", classes.arrowUpDown].join(' ')}></i>
                                                            </ListItemIcon> : title === "Chosen" && value === items[items.length - 1] ?
                                                                <ListItemIcon className={classes.listIconArrowUpDown}>
                                                                    <i className={["fa-solid fa-caret-up", classes.arrowUpDown].join(' ')} ></i>
                                                                </ListItemIcon>
                                                                : null
                                                    }
                                                </ListItem>
                                    </Col>
                                    {showDeleteButton(value)}
                                </Row>
                            );
                        })}
                    </List>
        </Card>
    );

    return (
        <Row className="d-flex align-items justify-content-center align-items-center">
            <Col className="col-md-12 col-lg-12 mb-2">
                <Grid container alignItems={"center"} justifyContent={"center"}
                    style={{
                        borderTop: `1px solid ${backgroundColor}`,
                        borderLeft: `1px solid ${backgroundColor}`,
                        borderRight: `1px solid ${backgroundColor}`,
                        borderTopLeftRadius: "14px",
                        borderTopRightRadius: "14px"
                    }}
                >
                    <Grid xs={12} item alignItems="center">
                        <div 
                            style={{ 
                                background:backgroundColor,
                                padding: "10px",
                                color: "#fff",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                width: "100%",
                                borderTopLeftRadius: "10px",
                                borderTopRightRadius: "10px"
                            }}
                        >
                            <Translate content={props.title} />
                            {
                                props.externalRolesEnabled
                                ? <Tooltip title={context.counterpart('common.button.add')}>
                                    <div onClick={props.addExternalRole}>
                                        <AddIcon className="whiteIcon" />
                                    </div>
                                </Tooltip>
                                : null
                            }
                        </div>
                    </Grid>
                    <Grid xs={12} md={5} item>{customList('Choices', props.unselectedRoles)}</Grid>
                    <Grid xs={12} md={2} item className={classes.moveButtons}>
                        <Grid container direction="column" alignItems="center">
                            <MButton
                                sx={{ my: 0.5 }}
                                variant="outlined"
                                className="blueBtn"
                                size="small"
                                onClick={handleCheckedRight}
                                disabled={leftChecked.length === 0}
                                aria-label="move selected right"
                            >
                                &gt;
                            </MButton>
                        </Grid>
                        <Grid container direction="column" alignItems="center">
                            <MButton
                                sx={{ my: 0.5 }}
                                variant="outlined"
                                className="blueBtn"
                                size="small"
                                onClick={handleCheckedLeft}
                                disabled={rightChecked.length === 0}
                                aria-label="move selected left"
                            >
                                &lt;
                            </MButton>
                        </Grid>
                    </Grid>
                    <Grid xs={12} md={5} item>{customList('Chosen', props.selectedRoles)}</Grid>
                </Grid>
            </Col>
        </Row>
    );
}

export default DragDropList