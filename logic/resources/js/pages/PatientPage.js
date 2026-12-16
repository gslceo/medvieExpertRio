import React, {useState, useEffect} from "react";
import {Skeleton, message, Drawer, Descriptions, Button, Divider, Space} from 'antd';
import Common from "../components/includes/Common";
import {Container, Row, Col} from 'react-bootstrap'; 
import {GenderMale, GenderFemale, CardChecklist, HospitalFill, ArrowLeftCircleFill, PencilFill, UiChecksGrid, PrinterFill} from 'react-bootstrap-icons';
import { useParams } from "react-router-dom";
import NewConsultation from "../components/forms/NewConsultation";
import NewPrescription from "../components/forms/NewPrescription";
import EditConsultation from "../components/forms/EditConsultation";
import CrDisplay from "../components/CrDisplay";

const PatientPage = () => {
    const [patient, setPatient] = useState(null);
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [isCheckDataLoading, setIsCheckDataLoading] = useState(true);
    const [isBilanLoading, setIsBilanLoading] = useState(true);
    const [isCrVivible, setIsCrVisible] = useState(false);
    const [isBilanVisible, setIsBilanVisible] = useState(false);
    const [isCrDisplayVisible, setIsCrDisplayVisible] = useState(false); 
    const [isEditCrVisible, setIsEditCrVIsible] = useState(false);
    const [isEmergencyVisible, setIsEmergencyVisible] = useState(false);
    const [queueData, setQueueData] = useState([]);
    const [currentCheck, setCurrentCheck] = useState(null);
    const [currentQueueItem, setCurrentQueueItem] = useState(null);
    const [dataChanged, setDataChanged] = useState(false);
    const [medicalCheckHistory, setMedicalCheckHistory] = useState([]);

    const {pid} = useParams(); 

    const handleNc = () => { 
        if(currentQueueItem == null || currentQueueItem.status == 1) {
            message.warning({content: "Ce patient n'est pas en attente de consultation", delay: 4});
            return; 
        }
        setIsCrVisible(true); 
    } 
    const handlePrint = () => {

    } 
    const handleNp = (c) => {
        setCurrentCheck(c);
        setIsBilanVisible(true);
    }
    const handleEditCr = (c) => {
        setIsEditCrVIsible(true);
        setCurrentCheck(c);
    }
    const handleDisplayCr = (c) => {
        setCurrentCheck(c);
        console.log(JSON.stringify(c));
        setIsCrDisplayVisible(true);
    }
    const handleCrEdited = () => {
        setIsEditCrVIsible(false);
        setDataChanged(true); 
        message.success({content: "Le compte rendu medical à été modifié", delay: 4});
    }
    useEffect(() => {
        axios.get(Common.baseApiUrl+"getdepartments")  
            .then(response => {
                if(response.data.status==200){
                    let dep = response.data.departments.filter(d => d.label == 'CONSULTATIONS');
                    if(dep.length>0) 
                        axios.get(Common.baseApiUrl+"getdailyqueue/"+dep[0].id.toString())
                        .then(qresponse => {
                            setQueueData(qresponse.data.queueItems); 
                            setCurrentQueueItem(qresponse.data.queueItems.filter(q => q.customer.idnumber == pid)[0]);
                        }).catch(error => {    
                            message.error({content: "Une erreur est survenue", delay: 4});  
                        }).finally(() => { 
                            setIsDataLoading(false);
                        }); 
                }  
            }).catch(error => {
                message.error({content: 'Une erreur est survenue', delay: 4});
            }).finally(() => {

            });
    },[dataChanged]);
    useEffect(() => {   
        setDataChanged(false);
        axios.get(Common.baseApiUrl+"getcustomerbyid/"+pid.toString()+"/"+Common.currentUser.id)
            .then(response => { 
                if(response.data.status == 200){ 
                    setPatient(response.data.patient); 
                    document.title = response.data.patient.firstname + " " + response.data.patient.lastname;
                    axios.get(Common.baseApiUrl+"getmedicalchecks/"+response.data.patient.id.toString()+"/"+Common.currentUser.id)
                        .then(mcresponse => {
                            if(response.data.status == 200){
                                setMedicalCheckHistory(mcresponse.data.medicalChecks); 
                            } 
                        }).catch(error => {  
                            message.error({content: "Une erreur est survenue", delay: 4});
                        }).finally(() => {
                            setIsCheckDataLoading(false); 
                        }); 
                }else {
                    message.error({content: response.data.message, delay: 4});  
                }  
            }).catch(error => {  
                message.error({content: "Une erreur est survenue", delay: 4});
            }).finally(() => {
                setIsDataLoading(false); 
            });
    },[pid, dataChanged]); 
    return(
        <>
            {isDataLoading  && <Skeleton active={true}/>}
            {patient!=null &&  
                <>
                    <Container>
                        <Row>
                            <Col lg={2} md={2} sm={2} xs={1}>
                                {patient.gender=='F' && <GenderFemale size={115}/>}
                                {patient.gender=='H' && <GenderMale size={115}/>}
                            </Col>
                            <Col lg={10} md={10} sm={10} xs={11}>
                                <Row>
                                    <Col lg={3} md={3} sm={4}>
                                        <Button type="primary" onClick={() => {history.back()}} icon={<ArrowLeftCircleFill size={26}/>} size="middle"> <b> RETOUR</b></Button>    
                                    </Col>  
                                    <Col lg={3} md={3} sm={4}>
                                        <Button type="primary" onClick={handleNc} icon={<CardChecklist size={26}/>} size="middle"> <b> COMPTE RENDU</b></Button>    
                                    </Col>  
                                    <Col lg={3} md={3} sm={4}>
                                        <Button type="primary" onClick={handleNp} icon={<UiChecksGrid size={26}/>} size="middle"> <b> PRESCRIRE BILAN</b></Button>
                                    </Col>
                                    <Col lg={3} md={3} sm={4}>
                                        <Button type="primary" onClick={null} icon={<HospitalFill size={26}/>} size="middle"> <b> HOSPITALISER</b></Button>
                                    </Col>  
                                </Row>
                                <br/>
                                <div className="user-info">  
                                    <div className="user-personal-info cool-radius">
                                        <Descriptions column={2}>
                                            <Descriptions.Item labelStyle={{fontWeight: 'Bold'}} span={2} contentStyle={{fontWeight: 'Bold'}} label="ID PATIENT">{patient.idnumber}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Prénom</b>}>{patient.firstname}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Nom</b>}>{patient.lastname}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Tel.</b>}>{patient.mobile.slice(3)}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Genre</b>}>{patient.gender == 'F' ? "Femme" : "Homme"}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Date de naissance</b>}>{patient.birthdate}</Descriptions.Item>
                                            <Descriptions.Item label={<b>Profession</b>}>{patient.job}</Descriptions.Item>
                                        </Descriptions> 
                                        {patient.category==0 ?  
                                            <div>
                                                <h6><b>PRISE EN CHARGE</b></h6>
                                                <span>Aucune prise en charge</span>     
                                            </div> : 
                                            <div>
                                                <Descriptions column={3} title={<b>PRISE EN CHARGE</b>}>
                                                    <Descriptions.Item label={<b>Société</b>}>{patient.company && patient.company.label}</Descriptions.Item>
                                                    <Descriptions.Item label={<b>Assurance</b>}>{(patient.company!=null && patient.company.insurance_company_id) ? <span>{patient.company.insurance_company.label}</span> : <span>--</span> }</Descriptions.Item>
                                                    <Descriptions.Item label={<b>Taux</b>}>{patient.company && patient.company.rate+ "%"}</Descriptions.Item>
                                                </Descriptions>
                                            </div>
                                            }
                                    </div>   
                                </div>
                                <br/> 
                                <Row> 
                                    <Col lg={8} md={8}> 
                                            <h6><b>HISTORIQUE CONSULTATIONS</b></h6>
                                            <Divider/>
                                            {medicalCheckHistory.map(m => 
                                                <div key={m.id}>
                                                    <Descriptions bordered column={1} title={<b>Date : {new Date(m.created_at).toLocaleDateString("Fr")}</b>}>
                                                        <Descriptions.Item label={<b>Plaintes</b>}>{m.plaintes.substring(0, 255)} ...</Descriptions.Item>                                                
                                                        <Descriptions.Item>
                                                            <Space direction="horizontal" wrap>
                                                                <Button type="default" onClick={() => {handleNp(m)}} icon={<UiChecksGrid size={26}/>} size="middle"> <b> PRESCRIRE BILAN</b></Button>
                                                                <Button type="default" onClick={() => {handleEditCr(m)}} icon={<PencilFill size={26}/>} size="middle"> <b> EDIT</b></Button>
                                                                <Button type="default" onClick={() => {handleDisplayCr(m) }} icon={<PrinterFill size={26}/>} size="middle"> <b> IMPRIMER LE CR</b></Button>
                                                            </Space>
                                                        </Descriptions.Item>
                                                    </Descriptions>
                                                    <Divider/>
                                                </div>
                                                )}
                                    </Col> 
                                    <Col lg={4} md={4}>
                                        <div className="white-bg"> 
                                            <Descriptions title={<b>HISTORIQUE BILANS</b>}>
                                                
                                            </Descriptions>
                                        </div>
                                    </Col>
                                </Row>
                            </Col>  
                        </Row> 
                    </Container>
                    <Drawer 
                        title={<b style={{color: '#EEE'}}>Fiche de compte rendu</b>} 
                        width="97%"
                        headerStyle={{background: '#2658A4', borderRadius: '0px', color: '#EEE'}} 
                        open={isCrVivible}    
                        onClose={() => {setIsCrVisible(false)}}> 
                            {currentQueueItem && <NewConsultation handler={() => {setDataChanged(true); setIsCrVisible(false); message.success({content: "Opération reussie", delay: ''})}} patient={patient} queueData={queueData} queueId={currentQueueItem.id}/>}
                    </Drawer>  
                    <Drawer  
                        title={<b style={{color: '#EEE'}}>Prescrire un bilan</b>} 
                        width="98%"
                        headerStyle={{background: '#2658A4', borderRadius: '0px', color: '#EEE'}} 
                        open={isBilanVisible}  
                        destroyOnClose={true}   
                        onClose={() => {setIsBilanVisible(false)}}>  
                            {patient && <NewPrescription patient={patient} check={currentCheck}/>}
                    </Drawer> 
                    <Drawer  
                        title={<b style={{color: '#EEE'}}>Modifier le compte rendu</b>} 
                        width="98%"
                        destroyOnClose={true}
                        headerStyle={{background: '#2658A4', borderRadius: '0px', color: '#EEE'}} 
                        open={isEditCrVisible}     
                        onClose={() => {setIsEditCrVIsible(false)}}>  
                            {currentCheck && <EditConsultation handler={handleCrEdited} check={currentCheck}/>}
                    </Drawer> 
                    <Drawer  
                        title={<b style={{color: '#EEE'}}>Compte rendu médical</b>} 
                        width="98%"
                        destroyOnClose={true}
                        headerStyle={{background: '#2658A4', borderRadius: '0px', color: '#EEE'}} 
                        open={isCrDisplayVisible}     
                        onClose={() => {setIsCrDisplayVisible(false)}}>     
                            <br/>
                            <Button type="primary" size="large" icon={<PrinterFill size={26}/>}> Imprimer</Button>
                            <br/>
                            {currentCheck && <CrDisplay check={currentCheck}/>}
                    </Drawer>
                </>
            }  
        </>
    );
}
export default PatientPage; 