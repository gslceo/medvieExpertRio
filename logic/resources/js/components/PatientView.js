import React, {useState, useEffect} from "react";
import {Skeleton, message, Descriptions, Button} from 'antd';
import Common from "./includes/Common";
import {Container, Row, Col} from 'react-bootstrap'; 
import {GenderMale, GenderFemale, CardChecklist, HospitalFill} from 'react-bootstrap-icons';

const PatientView = ({pid}) => {
    const [patient, setPatient] = useState(null);
    const [isDataLoading, setIsDataLoading] = useState(true);

    useEffect(() => {  
        axios.get(Common.baseApiUrl+"getcustomerbyid/"+pid.toString()+"/"+Common.currentUser.id)
            .then(response => {
                if(response.data.status == 200){ 
                    setPatient(response.data.patient);
                }else {
                    message.error({content: response.data.message, delay: 4});
                }
            }).catch(error => { 
                message.error({content: "Une erreur est survenue", delay: 4});
            }).finally(() => {
                setIsDataLoading(false); 
            });
    },[pid]);
    return(
        <>
            {isDataLoading  && <Skeleton active={true}/>}
            {patient!=null &&
                <>
                    <Container>
                        <Row>
                            <Col lg={3} md={3} sm={2} xs={2}>
                                {patient.gender=='F' && <GenderFemale size={35}/>}
                                {patient.gender=='H' && <GenderMale size={35}/>}
                            </Col>
                            <Col lg={9} md={9} sm={10} xs={10}>
                                <Descriptions column={2} title="Informations personelles">
                                    <Descriptions.Item labelStyle={{fontWeight: 'Bold'}} span={2} contentStyle={{fontWeight: 'Bold'}} label="ID PATIENT">{patient.idnumber}</Descriptions.Item>
                                    <Descriptions.Item label="Prénom">{patient.firstname}</Descriptions.Item>
                                    <Descriptions.Item label="Nom">{patient.lastname}</Descriptions.Item>
                                    <Descriptions.Item label="Tel.">{patient.mobile}</Descriptions.Item>
                                    <Descriptions.Item label="Genre">{patient.gender}</Descriptions.Item>
                                </Descriptions>
                                <br/>
                                <Button type="primary" style={{margin: '5px'}} onClick={null} icon={<CardChecklist size={26}/>} size="middle">Prescrire un bilan</Button>
                                <Button type="primary" onClick={null} icon={<HospitalFill size={26}/>} size="middle">Hospitaliser</Button>
                            </Col>
                        </Row>
                    </Container>
                </>
            }
        </>
    );
}
export default PatientView;