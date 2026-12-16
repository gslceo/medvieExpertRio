import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import {Row, Col, Container} from "react-bootstrap";

const SetHemato = ({candidat, handler , update=false}) => {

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

        formData.append("gb", values.gb);   
        formData.append("granulocytes", values.granulocytes); 
        formData.append("monocytes", values.monocytes); 
        formData.append("lymphocytes", values.lymphocytes);  

        formData.append("gr", values.gr); 
        formData.append("vgm", values.vgm);  
        formData.append("tcmh", values.tcmh); 
        formData.append("ccmh", values.ccmh); 

        formData.append("hemoglobine", values.hemoglobine);
        formData.append("hematocrite", values.hematocrite);
        formData.append("plaquette", values.plaquette); 
        formData.append("groupe", values.groupe); 
        formData.append("rhesus", values.rhesus);

        formData.append("hba1c", values.hba1c);    

        axios.post(Common.baseApiUrl+"sethemato", formData)     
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
            if(update==true){
                form.setFieldsValue({
                    gb : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.gb : "",
                    granulocytes : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.granulocytes : "",
                    monocytes : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.monocytes : "",
                    lymphocytes : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.lymphocytes : "",
                    gr : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.gr : "",
                    hba1c : candidat.laboratory_result.hemato.hba1c != null ? candidat.laboratory_result.hemato.hba1c : "",   
                    vgm : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.vgm : "",
                    tcmh : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.tcmh : "",
                    ccmh : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.ccmh : "",
                    hemoglobine : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.hemoglobine : "",
                    hematocrite : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.hematocrite : "",
                    plaquette : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.plaquette : "",
                    groupe : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.groupe : "",
                    rhesus : candidat.laboratory_result.hemato != null ? candidat.laboratory_result.hemato.rhesus : "",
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
                <Container>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="Leucocytes" name='gb'>
                                <Input/>     
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Granulocytes" name='granulocytes'> 
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Monocytes" name='monocytes'> 
                                <Input/>     
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>     
                            <Form.Item label="Lymphocytes" name='lymphocytes'>  
                                <Input/>    
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="Hematies" name='gr'>
                                <Input/>     
                            </Form.Item> 
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="VGM" name='vgm'>
                                <Input/>     
                            </Form.Item>
                        </Col> 
                        <Col lg={3} md={3}>
                            <Form.Item label="TCMH" name='tcmh'>
                                <Input/>     
                            </Form.Item> 
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="CCMH" name='ccmh'>
                                <Input/>     
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="Taux Hemoglobines" name='hemoglobine'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Taux Hematocrite" name='hematocrite'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Plaquette" name='plaquette'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Groupe Sanguin" name='groupe'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="Facteur Rhesus" name='rhesus'>
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="HbA1c" name='hba1c'>
                                <Input/>     
                            </Form.Item>  
                        </Col>
                        <Col lg={3} md={3}>
                            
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
export default SetHemato;  