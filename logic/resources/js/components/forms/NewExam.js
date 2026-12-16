import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, Select, InputNumber} from "antd"; 
import Common from "../includes/Common";

const NewExam = ({handler}) => {
    const [isFormLoading, setIsFormLoading] = useState(false);
    const [formError, setFormError] = useState('');
    const [formSuccess, setFormSuccess] = useState(''); 
    const [serviceOptions, setServiceOptions ] = useState([]);
    const [form] = Form.useForm();

    const onFinish = (values) => {
        setIsFormLoading(true);
        setFormError('');
        setFormSuccess('');
        let formData = new FormData();
        formData.append('label', values.label);
        formData.append('service_id', values.service_id);
        formData.append('base_price', values.base_price);
        axios.post(Common.baseApiUrl+'addexam', formData)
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
    useEffect(() => {
        axios.get(Common.baseApiUrl+'getservices')
            .then(response => {
                if(response.data.status == 200){
                    response.data.departments.forEach(s => {
                        setServiceOptions(prev => [...prev, {value: s.id, label: s.label}]);
                    });
                    form.setFieldsValue({department_id : serviceOptions});
                }
            }).catch(error => {
                message.error({content: 'Une erreur est survenue', delay: 4});
            }).finally(() => { 

            });
    }, []);
    return( 
        <> 
            {formError.length>0 && <Alert type='error' message={formError} showIcon/>}
            {formSuccess.length>0 && <Alert type='success' message={formSuccess} showIcon/>}
            <Form layout='vertical' onFinish={onFinish}> 
                <Form.Item name='label' label="Nom de l'examen" rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Input/>
                </Form.Item>
                <Form.Item name='base_price' label="prix de base" rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <InputNumber/>
                </Form.Item>
                <Form.Item name='service_id' label='Service'>
                    <Select placeholder="Choisir le service" options={serviceOptions} rules={[{required: true, message: 'Ce champs est obligatoire'}]}/> 
                </Form.Item>
                <Form.Item> 
                    <Button htmlType="submit" disabled={serviceOptions.length==0} loading={isFormLoading} type="primary">AJOUTER</Button>  
                </Form.Item>
            </Form> 
        </>
    );
}
export default NewExam;