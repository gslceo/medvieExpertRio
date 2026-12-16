import React, {useState, useEffect, useRef} from "react";
import {Col, Row, Container} from "react-bootstrap";
import {Drawer, Divider, Button, List, notification, Tag, Space, QRCode} from "antd";
import Common from "../components/includes/Common";
import AddEmployee from "../components/forms/AddEmployee";
import {PersonFillAdd, BoxFill, PersonFill, PersonVcardFill, TelephoneFill, PrinterFill, PencilSquare, QrCodeScan} from "react-bootstrap-icons";       
import ReactToPrint, { PrintContextConsumer} from 'react-to-print'; 
import EditEmployee from "../components/forms/EditEmployee";
import Card from "../components/Card";
 
const Hr = () => {
    const [depList, setDepList] = useState([]);  
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [isDataChanged, setIsDataChanged] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [showNewEmployee, setShowNewEmployee] = useState(false);  
    const [employees, setEmployees] = useState([]);
    const [showPrint, setShowPrint] = useState(false);
    const [showEdit, setShowEdit] = useState(false);   
    const [selectedItem ,setSelectedItem] = useState(false); 
    const [showQrCode, setShowQrCode] = useState(false);

    const ref = useRef();  
    const ref2 = useRef(); 

    useEffect(() => {
        setDepList([]);
        axios.get(`${Common.baseApiUrl}getdepartments`)   
            .then(response => {  
                if(response.data.status == 200) { 
                    setDepList(response.data.departments);
                }else{
                    setErrorMessage(response.data.message);
                }
            }).catch(error => {
                setErrorMessage("Une erreur est survenue. code: "+error.toString())
            }).finally(() => {
                setIsDataChanged(false);
            });
    },[]);
    useEffect(() => { 
        axios.get(`${Common.baseApiUrl}getemployees/${Common.currentUser.id}`)
            .then(response => {
                setEmployees([]);
                if(response.data.status == 200) {
                    setEmployees(response.data.employees); 
                }else{
                    setErrorMessage(response.data.message);
                }
            }).catch(error => {
                setErrorMessage("Une erreur est survenue. code: "+error.toString())
            }).finally(() => {
                setIsDataChanged(false);
            });
    },[isDataChanged]);
    return(
        <>
            <Container>
                <Row>
                    <Col lg={4} md={4}>  
                        <Button type="link" onClick={() => {setShowNewEmployee(true)}}><b><PersonFillAdd size={20}/> AJOUTER UN(E) EMPLOYE(E)</b></Button>
                        <Divider/>  
                        <Row> 
                        {depList.length>0 &&    
                            depList.map(d =>    
                                <Col key={d.id} lg={12} md={12}>
                                    <div style={{border: "2px solid #F3F2EE", padding: "15px", borderRadius: "9px", textAlign: "center", background:"#FFFFFF"}}>
                                        <h6>
                                            <b>{d.label}</b>  
                                        </h6> 
                                        <span>{d.employees.length} employé(e)s</span>     
                                    </div>   
                                </Col>      
                            )}
                        </Row>
                    </Col>
                    <Col lg={{span: 7, offset: 1}} md={{span: 7, offset: 1}}> 
                        <List 
                            dataSource={employees}
                            itemLayout="horizontal" 
                            renderItem={(item, index) => (
                                <List.Item
                                    actions={[
                                    <Button type="link" onClick={() => {setSelectedItem(item); setShowEdit(true)}}><b><PencilSquare size={20}/></b></Button>, 
                                    <Button type="link" onClick={() => {setSelectedItem(item); setShowPrint(true)}}><b><PersonVcardFill size={20}/></b></Button>,
                                    <Button type="link" onClick={() => {setSelectedItem(item); setShowQrCode(true)}}><b><QrCodeScan size={20}/></b></Button> 
                                ]}
                                >
                                <List.Item.Meta 
                                    avatar={<PersonFill size={24}/>}    
                                    title={ <b>{item.firstname} {item.lastname}</b>}  
                                    description={<Space><span><b><TelephoneFill size={20}/> </b>{item.mobile}</span> <Tag color="#f50">{item.department.label}</Tag></Space>}
                                />
                                </List.Item> 
                            )}
                            />
                    </Col>   
                </Row>
            </Container>
            {showNewEmployee &&
                <>
                    <Drawer
                        title={<b>AJOUTER UN(E) EMPLOYE(E)</b>} 
                        width="370px" 
                        destroyOnClose 
                        open={showNewEmployee}
                        onClose={() => {setShowNewEmployee(true)}}> 
                            <AddEmployee handler={() => {setIsDataChanged(true); setShowNewEmployee(false); notification.success({message: 'Ok', description: "Opération enregistrée"})}}/>
                        </Drawer>   
                </> 
            }
            {selectedItem!=null &&
                <>
                    <Drawer
                        title={<b>MODIFIER UN(E) EMPLOYE(E)</b>} 
                        width="370px" 
                        destroyOnClose  
                        open={showEdit}
                        onClose={() => {setShowEdit(true)}}> 
                            <EditEmployee employee={selectedItem} handler={() => {setIsDataChanged(true); setShowEdit(false); notification.success({message: 'Ok', description: "Opération enregistrée"})}}/>
                        </Drawer>  
                        <Drawer
                            title={<b>CARTE VITALE</b>}   
                            width="60%"
                            open={showPrint} 
                            extra={
                                <Space>
                                <ReactToPrint content={() => ref.current}> 
                                    <PrintContextConsumer> 
                                        {({ handlePrint }) => (    
                                            <Button size='large' type='primary' onClick={handlePrint}><b><PrinterFill size={22}/> IMPRIMER</b></Button>
                                        )}  
                                    </PrintContextConsumer> 
                                </ReactToPrint>  
                                </Space> 
                            }
                            onClose={() => {setShowPrint(false)}}
                            destroyOnClose> 
                            <Card ref={ref} candidat={selectedItem}/>    
                        </Drawer>
                        <Drawer
                            title={<b>ID</b>}   
                            width="290px"
                            open={showQrCode} 
                            extra={
                                <Space>
                                <ReactToPrint content={() => ref2.current}> 
                                    <PrintContextConsumer> 
                                        {({ handlePrint }) => (    
                                            <Button size='large' type='primary' onClick={handlePrint}><b><PrinterFill size={22}/> IMPRIMER</b></Button>
                                        )}  
                                    </PrintContextConsumer> 
                                </ReactToPrint>  
                                </Space> 
                            }
                            onClose={() => {setShowQrCode(false)}}
                            destroyOnClose> 
                            <div ref={ref2}>  
                                <QRCode color="#2A7780" value={Common.baseUrl+"#/employeeinfo/"+selectedItem.id} size={190}/>     
                            </div>
                        </Drawer> 
                </>
            }
        </>
    ); 
}
export default Hr;