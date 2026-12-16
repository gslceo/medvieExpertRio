import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, InputNumber, Alert, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
import {Container, Row, Col} from "react-bootstrap";

const SaveEcbu = ({candidat, handler , update=false}) => {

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
        formData.append("couleur", values.couleur);
        formData.append("leucocytes", values.leucocytes); 
        formData.append("hematies", values.hematies); 
        formData.append("epitheliales", values.epitheliales); 
        formData.append("parasites", values.parasites);  
        formData.append("levure", values.levure);  
        formData.append("autres", values.autres); 
        formData.append("gram", values.gram); 
        formData.append("user_id", Common.currentUser.id);  

        axios.post(Common.baseApiUrl+"setecbu", formData)    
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
                aspect : candidat.laboratory_result.ecbu != null ? candidat.laboratory_result.ecbu.aspect : "",
                couleur : candidat.laboratory_result.ecbu != null ? candidat.laboratory_result.ecbu.couleur : "",
                leucocytes : candidat.laboratory_result.ecbu != null ? candidat.laboratory_result.ecbu.leucocytes : "",
                hematies : candidat.laboratory_result.ecbu != null ? candidat.laboratory_result.ecbu.hematies : "",
                epitheliales : candidat.laboratory_result.ecbu != null ? candidat.laboratory_result.ecbu.epitheliales : "",
                parasites : candidat.laboratory_result.ecbu != null ? candidat.laboratory_result.ecbu.parasites : "",
                levure : candidat.laboratory_result.ecbu != null ? candidat.laboratory_result.ecbu.levure : "",
                autres : candidat.laboratory_result.ecbu != null ? candidat.laboratory_result.ecbu.autres : "",
                gram : candidat.laboratory_result.ecbu != null ? candidat.laboratory_result.ecbu.gram : "",   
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
                <fieldset>
                    <legend>EXAMEN MACROSCOPIQUE</legend>
                        <Form.Item label="Aspect" name='aspect'> 
                            <Input/>     
                        </Form.Item>
                        <Form.Item label="Couleur" name='couleur'>
                            <Input/>     
                        </Form.Item> 
                </fieldset> 
                <fieldset>
                    <legend>EXAMEN MICROSCOPIQUE - CYTOLOGIE</legend>
                        <Form.Item label="Leucocytes" name='leucocytes'> 
                            <Input/>       
                        </Form.Item>
                        <Form.Item label="Hematies" name='hematies'> 
                            <Input/>      
                        </Form.Item>
                        <Form.Item label="Cellules Epitheliales" name='epitheliales'> 
                            <Input/>      
                        </Form.Item> 
                        <Form.Item label="Parasites" name='parasites'> 
                            <Input/>      
                        </Form.Item>
                        <Form.Item label="Levure" name='levure'> 
                            <Input/>      
                        </Form.Item>
                        <Form.Item label="Autres" name='autres'> 
                            <Input/>      
                        </Form.Item>
                </fieldset>
                <fieldset>
                    <legend>COLORATION DE GRAM</legend>
                        <Form.Item label="" name='gram'> 
                            <Input/>      
                        </Form.Item>
                </fieldset>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SaveEcbu;  