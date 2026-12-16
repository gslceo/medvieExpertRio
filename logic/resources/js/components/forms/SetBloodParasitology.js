import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Radio, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import {Row, Col, Container} from "react-bootstrap";

const SetBloodParasitology = ({candidat, handler , update=false}) => {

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

        formData.append("ge", values.ge);
        formData.append("dp", values.dp);
        formData.append("tdr", values.tdr); 

        axios.post(Common.baseApiUrl+"setbloodparasitology", formData)     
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
                    ge : candidat.laboratory_result.blood_parasitology != null ? candidat.laboratory_result.blood_parasitology.ge : "",
                    dp : candidat.laboratory_result.blood_parasitology != null ? candidat.laboratory_result.blood_parasitology.dp : "",
                    tdr : candidat.laboratory_result.blood_parasitology != null ? candidat.laboratory_result.blood_parasitology.tdr : "",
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
                            <Form.Item label="Goutte épaisse" name='ge'>
                                <Radio.Group  buttonStyle="solid">
                                    <Radio.Button value={0}>Négative</Radio.Button> 
                                    <Radio.Button value={1}>Positive</Radio.Button>
                                </Radio.Group>     
                            </Form.Item> 
                        </Col>
                    </Row>
                    <Row> 
                        <Col lg={6} md={6}>
                            <Form.Item label="Densité parasitaire" name='dp'> 
                                <InputNumber style={{width: "100%"}} suffix="Trophozoïtes/µL"/>     
                            </Form.Item>
                        </Col>
                        <Col lg={6} md={6}>     
                            <Form.Item label="TDR" name='tdr'>   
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
export default SetBloodParasitology;  