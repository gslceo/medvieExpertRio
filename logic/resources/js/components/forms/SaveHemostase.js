import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import {Container, Row, Col} from "react-bootstrap";

const SaveHemostase = ({candidat, handler , update=false}) => {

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
        formData.append("prothrombine", values.prothrombine);
        formData.append("thromboplastine", values.thromboplastine);
        formData.append("inr", values.inr); 

        axios.post(Common.baseApiUrl+"sethemostase", formData)    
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
                prothrombine : candidat.laboratory_result.hemostase != null ? candidat.laboratory_result.hemostase.prothrombine : "",
                thromboplastine : candidat.laboratory_result.hemostase != null ? candidat.laboratory_result.hemostase.thromboplastine : "",
                inr : candidat.laboratory_result.hemostase != null ? candidat.laboratory_result.hemostase.inr : "",
                
            }) 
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
                <Form.Item label="Taux de Prothrombine" name='prothrombine'>
                    <Input/>    
                </Form.Item>
                <Form.Item label="Temps partiel de Thromboplastine active" name='thromboplastine'>
                    <Input/>    
                </Form.Item> 
                <Form.Item label="INR" name='inr'>
                    <Input/>    
                </Form.Item>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SaveHemostase;  