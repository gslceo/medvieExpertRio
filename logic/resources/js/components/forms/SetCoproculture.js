import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import {Row, Col, Container} from "react-bootstrap";

const SetCoproculture = ({candidat, handler , update=false}) => {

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

        formData.append("aspect", values.aspect);   
        formData.append("leucocytes", values.leucocytes);   
        formData.append("hematies", values.hematies);   
        formData.append("levures", values.levures);   
        formData.append("parasites", values.parasites);   
        formData.append("others", values.others);   
        formData.append("culture", values.culture);   
        formData.append("conclusion", values.conclusion);   
        

        axios.post(Common.baseApiUrl+"setcopro", formData)     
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
                    aspect : candidat.laboratory_result.coproculture != null ? candidat.laboratory_result.coproculture.aspect : "",
                    leucocytes : candidat.laboratory_result.coproculture != null ? candidat.laboratory_result.coproculture.leucocytes : "",
                    hematies : candidat.laboratory_result.coproculture != null ? candidat.laboratory_result.coproculture.hematies : "",
                    levures : candidat.laboratory_result.coproculture != null ? candidat.laboratory_result.coproculture.levures : "",
                    parasites : candidat.laboratory_result.coproculture != null ? candidat.laboratory_result.coproculture.parasites : "",
                    others : candidat.laboratory_result.coproculture != null ? candidat.laboratory_result.coproculture.others : "",
                    culture : candidat.laboratory_result.coproculture != null ? candidat.laboratory_result.coproculture.culture : "",
                    conclusion : candidat.laboratory_result.coproculture != null ? candidat.laboratory_result.coproculture.conclusion : "",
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
                <h4><b>Etat Frais</b></h4>
                <Container>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="Aspect" name='aspect'>
                                <Input/>     
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Leucocytes" name='leucocytes'> 
                                <Input/>    
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Hematies" name='hematies'> 
                                <Input/>     
                            </Form.Item>
                        </Col>
                        <Col lg={3} md={3}>     
                            <Form.Item label="Levuress" name='levures'>  
                                <Input/>    
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="Hematies" name='hematies'>
                                <Input/>     
                            </Form.Item> 
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Parasites" name='parasites'>
                                <Input/>     
                            </Form.Item>
                        </Col> 
                        <Col lg={3} md={3}>
                            <Form.Item label="Autres" name='others'>
                                <Input/>     
                            </Form.Item> 
                        </Col>
                        <Col lg={3} md={3}>
                            <Form.Item label="Culture" name='culture'>
                                <Input/>     
                            </Form.Item>
                        </Col>
                    </Row>
                    <Row>
                        <Col lg={3} md={3}>
                            <Form.Item label="Conclusion" name='conclusion'>
                                <Input/>    
                            </Form.Item>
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
export default SetCoproculture;  