import React, {useState, useEffect} from "react";
import {Form, Input, Select, Button, Descriptions, Divider, Alert} from 'antd';
import {Eyedropper} from "react-bootstrap-icons";
import Common from "../includes/Common";

const NewSample = ({customer, items, queueId, handler}) => {

    const [form] = Form.useForm();
    const [itemsOptions, setItemsOptions] = useState([]);
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [sample, setSample] = useState('');

    const onFinish = (values) => {
        setErrorMessage('');
        setSuccessMessage('');
        setIsFormProcessing(true);
        let formData = new FormData();
        formData.append('service_id', values.service_id);
        formData.append("user_id", Common.currentUser.id);
        formData.append("customer_id", customer.id);
        formData.append("queue_id", queueId); 
        
        axios.post(Common.baseApiUrl+"setsampleid", formData)  
            .then(response => {
                if(response.data.status == 200) {   
                    setSample(response.data.sample);  
                    setSuccessMessage("Echantillon créé avec succès");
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
        let tar = Array();
        items.forEach(e => {
            if(!tar.includes(e.medical_item.service.id)) {
                setItemsOptions(prev => [...prev, {label: e.medical_item.service.label, value: e.medical_item.service.id}]);
                tar.push(e.medical_item.service.id);
            }
        });
    },[])

    return(
        <>   
             <Descriptions size="small" bordered column={1}>
                <Descriptions.Item label="Prénom">{customer.firstname}</Descriptions.Item>
                <Descriptions.Item label="Nom">{customer.lastname}</Descriptions.Item>
                <Descriptions.Item label="Téléphone">{customer.mobile.slice(3)}</Descriptions.Item>
             </Descriptions>
             <Divider/>
             {(successMessage.length>0 && sample!=null) && <h2>N.ECHANT. {sample.sampleid}</h2>}
             <Divider/>
              <Form form={form} layout='vertical' onFinish={onFinish}>
                <Form.Item name="service_id" label="Choisir une catégorie">
                    <Select showSearch options={itemsOptions}/>
                </Form.Item> 
                <Form.Item>
                    {errorMessage.length!=0 && <Alert message={errorMessage} type='error' banner/>}
                    {successMessage.length!=0 && <Alert message={successMessage} type='success' banner/>}
                </Form.Item>
                <Form.Item>  
                    <Button loading={isFormProcessing} htmlType='submit' type='primary'>Valider l'échantillon</Button>
                </Form.Item>
              </Form> 
        </> 
    );
}
export default NewSample; 