import React, {useEffect, useState} from "react";
import {Form, Input, Button, InputNumber, Select, Alert} from 'antd';
import {useParams} from 'react-router-dom';
import {Spinner} from 'react-bootstrap';
import Common from "../includes/Common";

const {TextArea} = Input;
const {Option} = Select;

const NewRecord = ({patient=null, setRecord}) => {

    const [formLoading, setFormLoading] = useState(false); 
    const [errorMessage, setErrorMessage] = useState('');  
    const {rform} = Form.useForm();
    const [initvals, setInitvals] = useState({
        hemato: '', biochimie: '', serologie: '', ecbu: '', buccodentaire: '', glycemie: '', tension: '', electrocardiogramme: '', echo: '', radio: '', scaner: '', conclusion: '',
    });

    const onFinish = (values) => {
        setFormLoading(true);
        let formData = new FormData();
        formData.append('hemato', values.hemato);
        formData.append('biochimie', values.biochimie);
        formData.append('serologie', values.serologie);
        formData.append('ecbu', values.ecbu);
        formData.append('buccodentaire', values.buccodentaire); 
        formData.append('glycemie', values.glycemie);  
        formData.append('tension', values.tension);
        formData.append('electrocardiogramme', values.electrocardiogramme);
        formData.append('echo', values.echo); 
        formData.append('radio', values.radio);  
        formData.append('scaner', values.scaner); 
        formData.append('conclusion', values.conclusion); 

        axios.post(Common.baseApiUrl+'addrecord/'+patient.id.toString()+'/'+Common.currentUser.id.toString(), formData) 
        .then(response => { 
            setFormLoading(false); 
            if(response.data.status == 200){
                setRecord(response.data.record);
            }else{
                setErrorMessage(response.data.message);
            }
        })
    }
    
    return (  
        <>
            <p>Créer un nouveau <b>bilan de santé</b>, gérez la santé de vos patients dans une logique préventive</p>
            <Form layout='vertical' onFinish={onFinish} initialValues={initvals} form={rform}>
                <Form.Item  label="Hemato" rules={[
                    {required : true, message: 'Ce champ est obligatoire'}
                ]} name='hemato'>
                    <Input />
                </Form.Item> 
                
                <Form.Item label='Biochimie' name='biochimie'>
                    <Input/> 
                </Form.Item>

                <Form.Item label='Serologie' rules={[
                    {required : true, message: 'Ce champ est obligatoire'}
                ]} name='serologie'>
                    <Input/>
                </Form.Item>

                <Form.Item label='ECBU (Urine)' rules={[
                    {required : true, message: "Ce champ est obligatoire"}
                ]} name='ecbu'>
                    <Input/>
                </Form.Item>

                <Form.Item label='Examen Buccodentaire' name='buccodentaire'>
                    <Input/> 
                </Form.Item>

                <Form.Item  label='Taux de Glycemie' name='glycemie'>
                    <InputNumber/>
                </Form.Item>

                <Form.Item label='Pression Arterielle' rules={[
                    {required : true, message: "Ce champ est obligatoire"}
                ]} name='tension'>
                    <InputNumber/>
                </Form.Item>

                <Form.Item label='Electro-cardiogramme' name='electrocardiogramme'>
                    <Input/>
                </Form.Item>
                <Form.Item label='Echographie' name='echo'>
                    <Input/>
                </Form.Item>
                <Form.Item label='Radiographie' name='radio'>
                    <Input/>
                </Form.Item>
                <Form.Item label='Scaner IRM' name='scaner'>
                    <Input/>
                </Form.Item>

                <Form.Item label='Conclusion' rules={[
                    {required : true, message: "Ce champ est obligatoire"}
                ]} name='conclusion'>
                    <TextArea autoSize/>
                </Form.Item>

                <Form.Item name='submit'>
                    <Button type='primary' htmlType='submit'>Sauvegarder</Button>
                </Form.Item> 
                {formLoading && <Spinner animation="grow" variant="success" />}
                {errorMessage.length!=0 && <Alert message={errorMessage} type='error' banner/>}
            </Form> 
        </> 
    );
}
export default NewRecord;