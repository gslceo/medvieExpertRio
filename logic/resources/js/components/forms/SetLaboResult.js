import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, Alert, Tag} from 'antd';
import Common from "../includes/Common";

const SetLaboResult = ({sample, handler, result}) => {

    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [resultString, setResultString] = useState('');
    const [form] = Form.useForm();

    const onFinish = (values) => {
        setErrorMessage('');
        setSuccessMessage('');
        setIsFormProcessing(true);
        let formData = new FormData(); 
        formData.append("user_id", Common.currentUser.id);
        formData.append("sample_id", sample.id); 
        formData.append("result_string", values.result_string);
        formData.append("customer_id", sample.customer_id);

        axios.post(Common.baseApiUrl+"setlaboresult", formData)  
            .then(response => {
                if(response.data.status == 200) {    
                    setSuccessMessage("Résultats saisis avec succès");
                    handler();
                }else{
                    setErrorMessage(response.data.message); 
                }   
                handler();
            }).catch(error => {  
                    setErrorMessage("Une erreur est survenue");
            }).finally(() => {  
                setIsFormProcessing(false);
            }); 
    }
    useEffect(() => {
         if(sample.laboratory_results.length > 0) {
            let rs = '';
            sample.laboratory_results.forEach(element => {
                rs += element.result_string; 
            });
            form.setFieldsValue({result_string: rs}); 
         }
    },[])

    return(
        <>   
             <Descriptions size="small" bordered column={1}>
                <Descriptions.Item label={<h3>N.ECHANT.</h3>}><h3>{sample.sampleid}</h3></Descriptions.Item>
                <Descriptions.Item label="Resultats attendus">
                {sample.queue_item.queue_item_elements.filter(item => item.medical_item.service.id == sample.service_id).map(e =>
                        <Tag key={e.id} color="red">{e.medical_item.label}</Tag> 
                    )}
                </Descriptions.Item>
             </Descriptions>
             <Divider/>
             {(successMessage.length>0 && sample!=null) && <h2>N.ECHANT. {sample.sampleid}</h2>}
             <Divider/>
              <Form form={form} layout='vertical' onFinish={onFinish}>
                <Form.Item name="result_string" label="Entrez le resultat">
                    <Input.TextArea autoSize/>
                </Form.Item> 
                <Form.Item>
                    {errorMessage.length!=0 && <Alert message={errorMessage} type='error' banner/>}
                    {successMessage.length!=0 && <Alert message={successMessage} type='success' banner/>}
                </Form.Item>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'>Valider le resultat</Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SetLaboResult; 