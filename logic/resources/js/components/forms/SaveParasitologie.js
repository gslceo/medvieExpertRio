import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';

const SaveParasitologie = ({candidat, handler, update=false}) => { 

    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [file, setFile] = useState(null); 
    const [form] = Form.useForm(); 

    const onFinish = (values) => {
        setErrorMessage('');
        setIsFormProcessing(true);
        let formData = new FormData();  
        formData.append("user_id", Common.currentUser.id);
        formData.append("customer_id", candidat.id);
        formData.append("aspect", values.aspect);
        formData.append("color", values.color);
        formData.append("result", values.result);

        axios.post(Common.baseApiUrl+"setparasitologie", formData)    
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
                aspect : candidat.laboratory_result.parasitologie != null ? candidat.laboratory_result.parasitologie.aspect : "",
                color : candidat.laboratory_result.parasitologie != null ? candidat.laboratory_result.parasitologie.color : "",
                result : candidat.laboratory_result.parasitologie != null ? candidat.laboratory_result.parasitologie.result : "",
            }) 
        }
    },[])  
    return(  
        <>    
              <Form form={form} layout='vertical' onFinish={onFinish}> 
                {errorMessage.length>0 && 
                    <Form.Item>
                        <Alert type="error" message={errorMessage} banner/>
                    </Form.Item>   
                }    
                <Form.Item label="Aspect" name='aspect' rules={[{required: true, message: "Cec champ est obligatoire"}]}>
                    <Input/>    
                </Form.Item> 
                <Form.Item label="Couleur" name='color' rules={[{required: true, message: "Cec champ est obligatoire"}]}> 
                    <Input/>
                </Form.Item>
                <Form.Item label="Resultat" name='result' rules={[{required: true, message: "Cec champ est obligatoire"}]}> 
                    <Input/>
                </Form.Item>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </>  
    );
}
export default SaveParasitologie; 