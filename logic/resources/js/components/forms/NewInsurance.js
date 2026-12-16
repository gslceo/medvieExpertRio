import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert} from "antd"; 
import Common from "../includes/Common";

const NewInsurance = ({handler}) => {
    const [isFormLoading, setIsFormLoading] = useState(false);
    const [formError, setFormError] = useState('');
    const [formSuccess, setFormSuccess] = useState(''); 

    const onFinish = (values) => {
        setIsFormLoading(true);
        setFormError('');
        setFormSuccess('');
        let formData = new FormData();
        formData.append('label', values.label);
        formData.append('address', values.address);
        formData.append('telephone', values.telephone);
        axios.post(Common.baseApiUrl+'addicompany', formData)
            .then(response => { 
                if(response.data.status == 200){
                    setFormSuccess('Opération réussie');
                    handler(); 
                }else {
                    setFormError(response.data.message);
                }
            }).catch(error => {
                setFormError('Une erreur est survenue');
            }).finally(() => {
                setIsFormLoading(false);
            });
    }
    return(
        <> 
            {formError.length>0 && <Alert type='error' message={formError} showIcon/>}
            {formSuccess.length>0 && <Alert type='success' message={formSuccess} showIcon/>}
            <Form layout='vertical' onFinish={onFinish}>
                <Form.Item name='label' label='Nom' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name='address' label='Adresse'>
                    <Input/>
                </Form.Item>
                <Form.Item name='telephone' label='Téléphone'>
                    <Input/>
                </Form.Item>     
                <Form.Item>
                    <Button htmlType="submit" loading={isFormLoading} type="primary">Créer</Button>
                </Form.Item>
            </Form> 
        </>
    );
}
export default NewInsurance;