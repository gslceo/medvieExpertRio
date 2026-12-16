import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons'; 
import {Row, Col, Container} from "react-bootstrap"; 

const SetUrine = ({candidat, handler , update=false}) => {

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

    const onFinish = (values) => {
        setErrorMessage('');
        setIsFormProcessing(true);
        let formData = new FormData();  
        formData.append("user_id", Common.currentUser.id);
        formData.append("customer_id", candidat.id);
        formData.append("sang", values.sang);
        formData.append("sucre", values.sucre);
        formData.append("albumine", values.albumine); 
        formData.append("cetonique", values.cetonique);
        formData.append("bilirubine", values.bilirubine);
        formData.append("urobilinogene", values.urobilinogene); 
        formData.append("nitrites", values.nitrites); 
        formData.append("leucocytes", values.leucocytes);
        formData.append("densite", values.densite);
        formData.append("ph", values.ph);

        axios.post(Common.baseApiUrl+"seturine", formData)       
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
            if(update==true) {
                form.setFieldsValue({
                    sang : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.sang : "",
                    sucre : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.sucre : "",
                    albumine : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.albumine : "",

                    cetonique : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.cetonique : "",
                    bilirubine : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.bilirubine : "",
                    urobilinogene : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.urobilinogene : "",
                    nitrites : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.nitrites : "",
                    leucocytes : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.leucocytes : "",
                    densite : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.densite : "",
                    ph : candidat.laboratory_result.urine != null ? candidat.laboratory_result.urine.ph : "",
                });
            }
            form.setFieldsValue({comment: ""});   
    },[])  
    return(
        <>    
            <Form form={form} layout='vertical' onFinish={onFinish}> 
            {errorMessage.length>0 &&
                        <Form.Item>
                            <Alert type="error" message={errorMessage} banner/>
                        </Form.Item>   
                    } 
            <Row>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="Sang" name='sang'> 
                        <Input/>     
                    </Form.Item>
                </Col>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="Glucose" name='sucre'> 
                        <Input/>    
                    </Form.Item>
                </Col>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="Protéine" name='albumine'> 
                        <Input/>        
                    </Form.Item>
                </Col>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="Corp cétonique" name='cetonique'> 
                        <Input/>      
                    </Form.Item>
                </Col>
            </Row>
            <Row>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="Bilirubine" name='bilirubine'> 
                        <Input/>      
                    </Form.Item>
                </Col>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="Urobilinogène" name='urobilinogene'> 
                        <Input/>      
                    </Form.Item>
                </Col>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="Nitrites" name='nitrites'> 
                        <Input/>      
                    </Form.Item>
                </Col>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="Leucocytes" name='leucocytes'> 
                        <Input/>      
                    </Form.Item>
                </Col>
            </Row>
            <Row>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="Densité" name='densite'> 
                        <Input/>      
                    </Form.Item>
                </Col>
                <Col lg={3} md={3} sm={2}>
                    <Form.Item label="PH" name='ph'> 
                        <Input/>      
                    </Form.Item>
                </Col>
                <Col lg={3} md={3} sm={2}>

                </Col>
                <Col lg={3} md={3} sm={2}>  

                </Col>
            </Row>       
            <Form.Item>  
                <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
            </Form.Item>
        </Form>  
        </> 
    );
}
export default SetUrine;  