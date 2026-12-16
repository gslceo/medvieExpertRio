import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, Alert, Radio, Tag, Upload} from 'antd';
import Common from "../includes/Common";
import {Upload as UploadIcon} from 'react-bootstrap-icons';

const SaveDrugData = ({candidat, handler, update=false}) => {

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
        formData.append("attached_file", file);
        formData.append("alcool", values.alcool);
        formData.append("amphetamine", values.amphetamine);
        formData.append("benzodiazepine", values.benzodiazepine);  
        formData.append("cannabinoide", values.cannabinoide);
        formData.append("opiace", values.opiace); 
        formData.append("cocaine", values.cocaine);
        formData.append("ketamine", values.ketamine);    

        formData.append("methamphetamine", values.methamphetamine);    
        formData.append("barbiluriques", values.barbiluriques);    
        formData.append("phenyclidine", values.phenyclidine);     
        formData.append("morphine", values.morphine);    

        axios.post(Common.baseApiUrl+"setdrugdata", formData)     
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
                    alcool : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.alcool) : "",
                    amphetamine : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.amphetamine) : "",
                    benzodiazepine : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.benzodiazepine) : "",
                    cannabinoide : candidat.laboratory_result.drug_test != null ?    parseInt(candidat.laboratory_result.drug_test.cannabinoide) : "",
                    cocaine : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.cocaine) : "",
                    opiace : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.opiace) : "",
                    ketamine : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.ketamine) : "",

                    methamphetamine : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.methamphetamine) : "",
                    barbiluriques : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.barbiluriques) : "",
                    phenyclidine : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.phenyclidine) : "",
                    morphine : candidat.laboratory_result.drug_test != null ? parseInt(candidat.laboratory_result.drug_test.morphine) : "",
                });
            }else{
                alert("new");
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
                <Form.Item label="Alcool" name='alcool'>
                    <Radio.Group buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button>
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group>
                </Form.Item>
                <Form.Item label="Amphetamines" name='amphetamine'> 
                <Radio.Group buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button>
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group>
                </Form.Item>
                <Form.Item label="Benzodiazepines" name='benzodiazepine'>
                <Radio.Group  buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button>
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group>
                </Form.Item>
                <Form.Item label="Cannabinoides" name='cannabinoide'>
                <Radio.Group buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button>
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group> 
                </Form.Item> 
                <Form.Item label="Opiaces" name='opiace'>
                <Radio.Group buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button>
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group>
                </Form.Item>
                <Form.Item label="Cocaine" name='cocaine'>
                <Radio.Group  buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button> 
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group>
                </Form.Item> 
                <Form.Item label="Ketamine" name='ketamine'> 
                <Radio.Group  buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button> 
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group>
                </Form.Item> 

                <Form.Item label="Methamphetamine" name='methamphetamine'>
                <Radio.Group  buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button> 
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group>
                </Form.Item> 
                <Form.Item label="Barbiluriques" name='barbiluriques'>
                <Radio.Group  buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button> 
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group>
                </Form.Item> 
                <Form.Item label="Phenyclidine" name='phenyclidine'>
                <Radio.Group  buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button> 
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group>
                </Form.Item> 
                <Form.Item label="Morphine" name='morphine'> 
                <Radio.Group  buttonStyle="solid">
                        <Radio.Button value={0}>Négatif</Radio.Button> 
                        <Radio.Button value={1}>Positif</Radio.Button>
                    </Radio.Group> 
                </Form.Item> 

                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'><b>VALIDER</b></Button>
                </Form.Item>
              </Form>  
        </> 
    );
}
export default SaveDrugData; 