import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, Tabs, Alert, Tag, Upload, notification} from 'antd';
import {Container, Col, Row} from "react-bootstrap";
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import SetBiochimie from "./SetBiochimie";
import SetHemato from "./SetHemato";
import SetUrine from "./SetUrine";
import SetIonogramme from "./SetIonogramme"; 
import SetSerologie from "./SetSerologie";
import SaveDrugData from "./SaveDrugData";
import SaveParasitologie from "./SaveParasitologie";
import SaveHemostase from "./SaveHemostase";
import SaveEcbu from "./SaveEcbu";
import SetCoproculture from "./SetCoproculture";
import SetBloodParasitology from "./SetBloodParasitology";

const SaveLaboData = ({candidat, handler}) => {

    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [file, setFile] = useState(null); 
    const [form] = Form.useForm(); 

    const props = {
        onRemove: file => {         
          setFile(null);  
        }, 
        beforeUpload: file => {  
          setFile(file);  
          return false; 
        },
        accept: ".pdf",
        maxCount : 1,
      };

      const tabsItem = [
        {
            key: 1, 
            label: <b>BIOCHIMIE</b>,
            children: <Container>
                        <Row>
                            <Col lg={12}>
                            <SetBiochimie candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.biochimie!=null} handler={() => {handler();  notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/>
                            </Col>   
                        </Row>
                        </Container>  
        },
        {
            key: 10, 
            label: <b>COPROCULTURE</b>,
            children: <Container>
                        <Row>
                            <Col lg={12}>
                            <SetCoproculture candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.coproculture!=null} handler={() => {handler();  notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/>
                            </Col>   
                        </Row>
                        </Container>
        },  
        {
            key: 2, 
            label: <b>HEMATO</b>,
            children: 
                <Container>
                    <Row>
                        <Col lg={12}>  
                            <SetHemato candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.hemato!=null} handler={() => {handler(); notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/>
                        </Col>
                    </Row>
                </Container>
            
        },
        {
            key: 3,
            label: <b>CHIMIE URINAIRE</b>,
            children: 
                <Container>
                    <Row>
                        <Col lg={12}>
                            <SetUrine candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.urine!=null} handler={() => {handler(); notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/>
                        </Col>
                    </Row>
                </Container>  
        }, 
        {
            key: 4,
            label: <b>IONOGRAMME</b>,
            children: 
                <Container>
                <Row>
                    <Col lg={12}>
                        <SetIonogramme candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.ionogramme!=null} handler={() => {handler(); notification.success({message: "Ok!", description: "Données sauvegardées !"}); }}/>
                    </Col>
                </Row>
            </Container> 
        },
        {
            key: 5,
            label: <b>ADDICTOLOGIE</b>,
            children: 
                <Container>
                <Row>
                    <Col lg={12}>  
                        <SaveDrugData candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.drug_test!=null} handler={() => { handler(); notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/>
                    </Col>
                </Row>
            </Container> 
        },
        {
            key: 6,
            label: <b>SEROLOGIE</b>,
            children: 
                <Container>
                <Row>
                    <Col lg={12}>
                        <SetSerologie candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.serologie!=null} handler={() => { handler(); notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/> 
                    </Col>
                </Row>
                </Container> 
        }, 
        {
            key: 7,
            label: <b>PARASITOLOGIE</b>,
            children: 
                <Container>
                <Row>
                    <Col lg={12}> 
                        <SaveParasitologie candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.parasitologie!=null} handler={() => {handler();  notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/> 
                    </Col>
                </Row>  
                </Container> 
        } ,
        {
            key:11, 
            label: <b>PARASITOLOGIE DU SANG</b>,
            children:  
                <Container>
                <Row>
                    <Col lg={12}>  
                        <SetBloodParasitology candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.blood_parasitology!=null} handler={() => {handler();  notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/> 
                    </Col>
                </Row>  
                </Container>  
        } 
        ,
        {
            key: 8,
            label: <b>HEMOSTASE</b>,
            children: 
                <Container>
                <Row>
                    <Col lg={12}> 
                        <SaveHemostase candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.hemostase!=null} handler={() => {handler();  notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/> 
                    </Col>
                </Row>  
                </Container>  
        } ,
        {
            key: 9,
            label: <b>ECBU</b>,  
            children:  
                <Container>
                <Row>
                    <Col lg={12}> 
                        <SaveEcbu candidat={candidat} update={candidat.laboratory_result!=null && candidat.laboratory_result.ecbu!=null} handler={() => {handler();  notification.success({message: "Ok!", description: "Données sauvegardées !"});}}/> 
                    </Col>
                </Row>    
                </Container> 
        } ,
      ]

    const onFinish = (values) => {
        setErrorMessage('');
        setIsFormProcessing(true);
        let formData = new FormData();  
        formData.append("user_id", Common.currentUser.id);
        formData.append("customer_id", candidat.id);
        formData.append("comment", values.comment);
        formData.append("attached_file", file);

        axios.post(Common.baseApiUrl+"setlabodata", formData)   
            .then(response => {
                if(response.data.status == 200) {     
                    handler();
                }else{
                    setErrorMessage(response.data.message); 
                }   
            }).catch(error => {  
                    setErrorMessage("Une erreur est survenue"); 
            }).finally(() => {  
                setIsFormProcessing(false);
            }); 
    }
    useEffect(() => {
            form.setFieldsValue({comment: ""}); 
    },[])   
    return(
        <>   
            <div style={{padding: "20px", background: "#E82E44", borderRadius: "0px 7px 7px 7px", color: "#FFFFFF"}}>
                Sauvegarder les donnés de laboratoire pour le candidat <b>{candidat.name}</b>
            </div>  
            <br/>  
            <Tabs items={tabsItem} animated/>       
        </> 
    );
}
export default SaveLaboData; 