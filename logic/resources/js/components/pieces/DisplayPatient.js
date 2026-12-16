import React, {useState, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Descriptions, Skeleton, Divider} from 'antd';
import Common from "../includes/Common";

const DisplayPatient = ({patient=null}) => {

    const [consultationList, setConsultationList] = useState([]);
    const [dataLoading, setDataLoading] = useState(false);

    useEffect(() => {
        setDataLoading(true);
        axios.get(Common.baseApiUrl+'getconsultations/'+patient.id.toString()+'/'+Common.currentUser.id)
        .then(response => {
            setDataLoading(false);
            if(response.data.status == 200){
                setConsultationList(response.data.consultations);
            }
        }).catch(error => {
            setDataLoading(false);
        }) 
    },[patient])
    return(
        <>
            {patient!=null ?
                <div className="white-bg" style={{padding: '10px', borderRadius: '0px 14px 14px 14px', marginTop: '10px'}}> 
                <Container>  
                    <h3>DOSSIER MEDICAL DU PATIENT PAT02{patient.id}</h3>
                    <Divider/>
                    <Row>   
                        <Col lg={3} md={3}>
                            <img src={patient.photo} style={{width: '100%'}}/>
                        </Col>    
                        <Col>
                        <Descriptions title="Information Personnelles">
                            <Descriptions.Item label="Nom">{patient.nom}</Descriptions.Item>
                            <Descriptions.Item label="Prénom">{patient.prenom}</Descriptions.Item>
                            <Descriptions.Item label="Profession">{patient.profession}</Descriptions.Item>
                            <Descriptions.Item label="Age">{patient.age} ans</Descriptions.Item>
                            <Descriptions.Item label="Taille (m)">{patient.taille}</Descriptions.Item>
                            <Descriptions.Item label="Téléphone">{patient.mobile}</Descriptions.Item>
                        </Descriptions>
                        <Descriptions title='Hemato'>
                            <Descriptions.Item label='Groupe sanguin'>{patient.groupe}</Descriptions.Item>
                        </Descriptions>
                        <Descriptions title='Etat'>
                            <Descriptions.Item label='Antécedants (s)'>{patient.antecedants}</Descriptions.Item>
                        </Descriptions>
                        <Divider/>
                        <fieldset>
                            <legend>Historique des consultations</legend>
                        </fieldset> 
                            {consultationList.map(c => 
                            <Descriptions bordered layout='vertical' key={c.id} title={new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric',})}>
                                <Descriptions.Item label='Plainte (s)'>{c.plainte}</Descriptions.Item> 
                                <Descriptions.Item label='Observation (s)'>{c.observation}</Descriptions.Item>
                            </Descriptions>      
                            )}   
                            {dataLoading && <Skeleton active={true}/>}
                        </Col>
                    </Row> 
                </Container>
                </div>
            :
            <p>Un erreur est survenue</p>}
        </>
    );
}
export default DisplayPatient;