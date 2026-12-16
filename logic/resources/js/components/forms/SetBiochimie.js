import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import {Row, Col, Container} from "react-bootstrap";

const SetBiochimie = ({candidat, handler , update=false}) => {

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
        formData.append("glycemie", values.glycemie);
        formData.append("uree", values.uree); 
        formData.append("creatinemie", values.creatinemie);
        formData.append("cholesterol_t", values.cholesterol_t);
        formData.append("cholesterol_hdl", values.cholesterol_hdl);
        formData.append("cholesterol_ldl", values.cholesterol_ldl); 
        formData.append("triglyceride", values.triglyceride);
        formData.append("gamma_gt", values.gamma_gt);
        formData.append("au", values.au);  
        formData.append("got", values.got);
        formData.append("gpt", values.gpt);

        axios.post(Common.baseApiUrl+"setbiochimie", formData)    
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
            if(update==true)
                form.setFieldsValue({ 
                    glycemie : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.glycemie : "",
                    uree : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.uree : "",
                    creatinemie : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.creatinemie : "",
                    cholesterol_t : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.cholesterol_t : "",
                    cholesterol_hdl : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.cholesterol_hdl : "",
                    cholesterol_ldl : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.cholesterol_ldl : "",
                    triglyceride : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.triglyceride : "",
                    gamma_gt : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.gamma_gt : "",
                    got : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.got : "",
                    gpt : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.gpt : "",
                    au : candidat.laboratory_result.biochimie != null ? candidat.laboratory_result.biochimie.au : "",
            }); 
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
                <Container>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="glycemie" name='glycemie'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Uree" name='uree'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Creatinemie" name='creatinemie'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Cholesterol Total" name='cholesterol_t'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="Cholesterol hdl" name='cholesterol_hdl'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Cholesterol ldl" name='cholesterol_ldl'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Triglyceride" name='triglyceride'>
                                <Input/>     
                            </Form.Item> 
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Gamma gt" name='gamma_gt'>
                                <Input/>    
                            </Form.Item> 
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="GOT" name='got'>
                                <Input/>    
                            </Form.Item> 
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="GPT" name='gpt'> 
                                <Input/>     
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}> 
                            <Form.Item label="Acide Urique" name='au'> 
                                <Input/>     
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                        </Col>
                    </Row> 
                </Container>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SetBiochimie; 