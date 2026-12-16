import React, {useState, useEffect} from "react";
import {Container, Row, Col} from "react-bootstrap";
import {Button, Drawer, Statistic, List, Modal, notification, Alert, Tag, Space} from "antd";
import Calendar from 'react-calendar';
import {PlusSquareFill, BuildingFill, PeopleFill, BoxFill, TrashFill, PencilSquare} from "react-bootstrap-icons";
import AddAppointment from "../components/forms/AddAppointment"; 
import Common from "../components/includes/Common";
import EditAppointment from "../components/forms/EditAppointment";
import Moment from "react-moment";
import moment from "moment";

const {confirm} = Modal;
const Appointments = () => {
    const [monthlyAppointments, setMonthlyAppointments] = useState([]); 
    const [upcommingAppointments, setUpcommingAppointments] = useState([]);
    const [monthlyAppointmentsDate, setMonthlyAppointmentsDate] = useState([]); 
    const [upcomingAppointmentsDate, setUpcomingAppointmentsDate] = useState([]);
    const [showAdd, setShowAdd] = useState(false);
    const [showEdit, setShowEdit] = useState(false); 
    const [selectedAp, setSelectedAp] = useState(null);
    const [dataChanged, setDataChanged] = useState(false);
    const [totalMonth, setTotalMonth] = useState(0); 
    const [totalUpcoming, setTotalUpComing] = useState(0);  
    const [errorMessage, setErrorMessage] = useState("");

    const handleDelete = (a) => {
        setSelectedAp(a);
        confirm({
            title: <b>Confirmez-vous ?</b>,
            content: <p>La suppresion du planning de {a.reason==0 && "visite annuelle"} {a.reason==1 && "preambauche"} {a.reason==2 && "permis de travail"} {a.reason==3 && "travailleur journalier"} pour la société {a.company.label} ?</p>,
            onOk() {
                axios.post(Common.baseApiUrl+"deleteap", {user_id: Common.currentUser.id, id: a.id.toString()})
                    .then(response => {
                        if(response.data.status == 200) { 
                            notification.success({message: "Ok!", description: response.data.message});
                        }else{
                            notification.error({message: "Erreur!", description: response.data.message});
                        }
                    }).catch(error => {
                        notification.error({message: "Erreur!", description: "Une erreur est survenue "+error.toString()});
                    }).finally(() => { 
                    });
            }
        })
    }
    useEffect(() => {
        setDataChanged(false);
        axios.get(Common.baseApiUrl+"getappointments/"+Common.currentUser.id)
            .then(response => {
                setMonthlyAppointments([]);
                setUpcommingAppointments([]);
                setMonthlyAppointmentsDate([]);
                setUpcomingAppointmentsDate([]);
                if(response.data.status == 200) {
                    setMonthlyAppointments(response.data.map);
                    setUpcommingAppointments(response.data.uap);
                    response.data.mapd.forEach(e => { 
                        setMonthlyAppointmentsDate(prev => [...prev, moment(e).format("DD-MM-YYYY")]);
                    }); 
                    response.data.uapd.forEach(e => {
                        setUpcomingAppointmentsDate(prev => [...prev, moment(e).format("DD-MM-YYYY")]);
                    });
                    setTotalMonth(response.data.totalMonth);
                    setTotalUpComing(response.data.totalUpcoming);
                }else{
                    setErrorMessage(response.data.message);
                }
            }).catch(error => {
                setErrorMessage("Une erreur est survenue");
            }).finally(() => {

            })
    },[dataChanged])
    return(
        <>
            <Container>
                <Row>
                    <Col lg={11} md={11} sm={11} xs={10}>
                        <Calendar
                            style={{ height: 900, width: "100%"}}
                            onChange={null}
                            locale="fr-FR"
                            value={null}
                            tileClassName={({ date, view }) => {
                                    if(monthlyAppointmentsDate.find(x=>x===moment(date).format("DD-MM-YYYY")) || upcomingAppointmentsDate.find(x=>x===moment(date).format("DD-MM-YYYY"))){
                                        return  'highlight'
                                    }else{
                                        return 'reg_calendar_item';  
                                    } 
                                }
                            }
                            tileDisabled={({ date }) => date.getDay() === 0}> 
                        </Calendar>
                    </Col>
                    <Col lg={1} md={1} sm={1} xs={2}>
                        <Button type="link" onClick={() => {setShowAdd(true)}}><b> <PlusSquareFill size={23}/></b></Button>
                    </Col>
                </Row>
                <br/>
                <Row>
                    <Col lg={11} md={11} sm={11} xs={9}>
                        <Row>
                            <Col lg={6} md={6} sm={6}> 
                                <div className="infoBox" style={{background: "#E1E1CD"}}>
                                    <Statistic title="TOTAL MOIS" value={totalMonth}/>
                                </div>
                                <br/><br/>  
                                <List
                                    itemLayout="horizontal"
                                    dataSource={monthlyAppointments}
                                    renderItem={(item, index) => (
                                    <List.Item>
                                        <List.Item.Meta
                                        avatar={<BoxFill size={28}/>}
                                        title={<b><Moment date={item.date} format="DD/MM/YYYY"/></b>}
                                        description={
                                            <Space wrap direction="horizontal">
                                                    <BuildingFill size={22}/>
                                                    <span>{item.company.label}</span>
                                                    <Tag color="#f50">{item.reason==0 && "VA"} {item.reason==1 && "PE"} {item.reason==2 && "PT"} {item.reason==3 && "TJ"}</Tag>
                                                    <PeopleFill size={22}/>
                                                    <Statistic value={item.candidates_count}/>
                                                    <Tag color="#f50">P. {item.priority==0 && "Faible"} {item.priority==1 && "Normal"} {item.priority==2 && "Elévée"}</Tag>
                                                    <Button type="link" onClick={() => {setSelectedAp(item); setShowEdit(true)}}><b><PencilSquare size={22}/></b></Button>
                                                    <Button type="link" onClick={() => {handleDelete(item)}}><b><TrashFill size={22}/></b></Button>
                                            </Space> 
                                        }
                                        />
                                    </List.Item>
                                    )}
                                />
                            </Col>    
                            <Col lg={6} md={6} sm={6}>
                                <div className="infoBox" style={{background: "#E1CECC"}}>
                                    <Statistic title={<b>TOTAL A VENIR</b>} value={totalUpcoming}/>
                                </div>
                                <br/><br/>
                                <List
                                    itemLayout="horizontal"
                                    dataSource={upcommingAppointments}
                                    renderItem={(item, index) => (
                                    <List.Item>
                                        <List.Item.Meta
                                        avatar={<BoxFill size={28}/>}
                                        title={<b><Moment date={item.date} format="DD/MM/YYYY"/></b>}
                                        description={
                                            <Space wrap direction="horizontal">
                                                    <BuildingFill size={22}/>
                                                    <span>{item.company.label}</span>
                                                    <Tag color="#f50">{item.reason==0 && "VA"} {item.reason==1 && "PE"} {item.reason==2 && "PT"} {item.reason==3 && "TJ"}</Tag>
                                                    <PeopleFill size={22}/>
                                                    <Statistic value={item.candidates_count}/>
                                                    <Tag color="#f50">P. {item.priority==0 && "Faible"} {item.priority==1 && "Normal"} {item.priority==2 && "Elévée"}</Tag>
                                                    <Button type="link" onClick={() => {setSelectedAp(item); setShowEdit(true)}}><b><PencilSquare size={22}/></b></Button>
                                                    <Button type="link" onClick={() => {handleDelete(item)}}><b><TrashFill size={22}/></b></Button>
                                            </Space>
                                        } 
                                        />
                                    </List.Item>
                                    )}
                                />
                            </Col>
                        </Row> 
                    </Col>
                </Row>
            </Container>
            <Drawer
                title={<b>NOUVEAU PLANNING</b>}
                width="360px"
                open={showAdd} 
                destroyOnClose
                onClose={() => {setShowAdd(false)}}>
                    <AddAppointment handler={() => {setDataChanged(true); setShowAdd(false)}}/>
                </Drawer>
            {selectedAp &&
                <Drawer
                title={<b>MODIFIER LE PLANNING</b>}
                width="360px"
                open={showEdit}
                destroyOnClose
                onClose={() => {setShowEdit(false)}}>
                    <EditAppointment appointment={selectedAp} handler={() => {setDataChanged(true); setShowEdit(false)}}/>
                </Drawer>
            }
        </> 
    );
}
export default Appointments;