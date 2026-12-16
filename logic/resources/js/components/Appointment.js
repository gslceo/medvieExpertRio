import React, {useState, useEffect} from "react";
import {Container, Row, Col} from "react-bootstrap";
import {message, Descriptions} from "antd";
import NewAppointment from "./forms/NewAppointment";
import Common from "./includes/Common";
import {PhoneFill} from 'react-bootstrap-icons';

const Appointment = () => {
    const [appointments, setAppiontments] = useState([]);
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [dataChanged, setDataChanged] = useState(false);

    useEffect(() => {
        setIsDataLoading(true);
        axios.get(Common.baseApiUrl+"getappointments/"+Common.currentUser.id)
        .then(response => {
            if(response.data.status == 200) { 
                setAppiontments(response.data.appointments);
            }else{
                message.error({content: response.data.message, delay: 4}); 
            }
        }).catch(error => {
            message.error({content: "Une erreur est survenue", delay: 4});
        }).finally(() => {
            setIsDataLoading(false);
        });
    }, [dataChanged]);
    return (
        <>
            <div className="white-bg cool-radius"> 
                <Container>
                    <Row>
                        <Col lg={7} md={8}>
                            <h4>MES RENDEZ-VOUS</h4>
                            {appointments.map(a =>
                                <Descriptions style={{marginBottom: '10px'}} size="small" bordered column={1} key={a.id}>
                                    <Descriptions.Item label={<b>Patient</b>}>{a.customer.firstname+" "+a.customer.lastname+" ("+a.customer.idnumber+")"}</Descriptions.Item>
                                    <Descriptions.Item label="Raison">{a.reason}</Descriptions.Item>
                                    <Descriptions.Item label="Date">{a.date}</Descriptions.Item>
                                    <Descriptions.Item label={<PhoneFill size={20}/>}>{a.customer.mobile.slice(3)}</Descriptions.Item>
                                </Descriptions>   
                                )}
                            {(isDataLoading && appointments.length==0) && <div>Vous n'avez aucun rendez-vous</div>}
                        </Col>
                        <Col lg={5} md={4}>
                            <div className="cool-radius r-bg"> 
                                <NewAppointment handler={() => {setDataChanged(true)}}/>
                            </div>  
                        </Col>  
                    </Row>
                </Container>
            </div>
        </>
    )
}
export default Appointment; 