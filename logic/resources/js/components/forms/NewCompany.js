import React, {useState, useEffect} from "react";
import {Form, Input, Button, Select, InputNumber, Space, message, Alert} from "antd"; 
import Common from "../includes/Common";

const NewCompany = ({handler}) => {
    const [isFormLoading, setIsFormLoading] = useState(false);
    const [formError, setFormError] = useState('');
    const [formSuccess, setFormSuccess] = useState(''); 
    const [insurers, setInsurers] = useState([]);
    const [form] = Form.useForm();

    const onFinish = (values) => {
        setIsFormLoading(true);
        setFormError('');
        setFormSuccess('');
        let formData = new FormData();
        formData.append('label', values.label);
        formData.append('address', values.address);
        formData.append('telephone', values.telephone); 
        formData.append("protocole", values.protocole); 
        formData.append('activity', values.activity); 
        formData.append('email', values.email); 
        formData.append('email_1', values.email_1); 
        formData.append('email_2', values.email_2); 
        formData.append("short_name", values.short_name);
        axios.post(Common.baseApiUrl+'addcompany', formData)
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
        form.setFieldsValue({protocole: 'rio'});
    },[])
    return(
        <> 
            {formError.length>0 && <Alert type='error' message={formError} showIcon/>}
            {formSuccess.length>0 && <Alert type='success' message={formSuccess} showIcon/>}
            <Form form={form}  layout='vertical' onFinish={onFinish}>
                <Form.Item name='label' label='Nom complet' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Input/> 
                </Form.Item>
                <Form.Item name='short_name' label='Nom court' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Input/> 
                </Form.Item> 
                 <Form.Item name='protocole' defaultSelected={['rio']} label='Protocole' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <Select
                        options={[
                            {
                                value: 'rio',
                                label: 'RIO'
                            },
                            {
                                value: 'mv',
                                label: "MV",
                            },
                        ]}/>
                 </Form.Item> 
                <Form.Item name='email' label='E-mail (RH)'>  
                    <Input/>  
                </Form.Item>
                <Form.Item name='email_1' label='E-mail (FACTURATION)'>  
                    <Input/>  
                </Form.Item>
                <Form.Item name='email_2' label='E-mail (COMMERCIAL)'>  
                    <Input/>  
                </Form.Item>  
                <Form.Item name='address' label='Adresse'>  
                    <Input/>  
                </Form.Item>
                <Form.Item name='telephone' label='Téléphone'>
                    <Input/> 
                </Form.Item> 
                <Form.Item name='activity' label="Secteur d'activié">
                    <Select 
                        options={[
                            {
                                value: "BTP/Mines et carrieres",
                                label: "BTP/Mines et carrieres"
                            },
                            {
                                value: "Machines / Equipement / Automobile",
                                label: "Machines / Equipement / Automobile"
                            },
                            {
                                value: "Metallurgie / Plastique / Chimie",
                                label: "Metallurgie / Plastique / Chimie"
                            },
                            {
                                value: "Hydrocarbures / Gaz / Hydro-énergie",
                                label: "Hydrocarbures / Gaz / Hydro-énergie"
                            },
                            {
                                value: "Industries / Transport / Logistique",
                                label: "Industries / Transport / Logistique"
                            },
                            {
                                value: "Bois / Papier / Carton / Imprimerie",
                                label: "Bois / Papier / Carton / Imprimerie"
                            },
                            {
                                value: "Télécommunication / Internet",
                                label: "Télécommunication / Internet"
                            },
                            {
                                value: "Banques / Assurances / Cabinet d'audit / Etude et conseil",
                                label: "Banques / Assurances / Cabinet d'audit / Etude et conseil"
                            },
                            {
                                value: "Hotellerie / Tourisme / Restauration",
                                label: "Hotellerie / Tourisme / Restauration"
                            },
                            {
                                value: "Commerce / Négoce / Distribution",
                                label: "Commerce / Négoce / Distribution"
                            },
                            {
                                value: "Education / Santé / Hygiène / Sécurité / Administration publique / Action sociale",
                                label: "Education / Santé / Hygiène / Sécurité / Administration publique / Action sociale"
                            },
                            {
                                value: "Hopitaux et structures de soins médicaux",
                                label: "Hopitaux et structures de soins médicaux"
                            },
                        ]}/>
                </Form.Item>
                <Form.Item>
                    <Button htmlType="submit" loading={isFormLoading} type="primary"><b>CREER</b></Button>
                </Form.Item>
            </Form> 
        </>
    );
}
export default NewCompany;