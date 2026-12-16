import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';

const SetIonogramme = ({candidat, handler , update=false}) => {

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
        formData.append("calcium", values.calcium);
        formData.append("magnesium", values.magnesium);
        formData.append("chlore", values.chlore);
        formData.append("potassium", values.potassium);
        formData.append("sodium", values.sodium);

        axios.post(Common.baseApiUrl+"setionogramme", formData)    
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
                    calcium : candidat.laboratory_result.ionogramme != null ? candidat.laboratory_result.ionogramme.calcium : "",
                    magnesium : candidat.laboratory_result.ionogramme != null ? candidat.laboratory_result.ionogramme.magnesium : "",
                    chlore : candidat.laboratory_result.ionogramme != null ? candidat.laboratory_result.ionogramme.chlore : "",
                    potassium : candidat.laboratory_result.ionogramme != null ? candidat.laboratory_result.ionogramme.potassium : "",
                    sodium : candidat.laboratory_result.ionogramme != null ? candidat.laboratory_result.ionogramme.sodium : "",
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
                <Form.Item label="Calcium" name='calcium'>
                    <Input/>    
                </Form.Item>
                <Form.Item label="Magnesium" name='magnesium'>
                    <Input/>    
                </Form.Item>
                <Form.Item label="Chlore" name='chlore'>
                    <Input/>    
                </Form.Item>
                <Form.Item label="Potassium" name='potassium'>
                    <Input/>     
                </Form.Item>
                <Form.Item label="Sodium" name='sodium'>
                    <Input/>     
                </Form.Item>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SetIonogramme;  