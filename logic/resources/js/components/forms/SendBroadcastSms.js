import React, {useState, useEffect} from "react";
import {Form, Input, Button, Alert, Select, message, Checkbox, Modal, Upload, Divider} from "antd"; 
import Common from "../includes/Common";
import {SendCheckFill} from "react-bootstrap-icons";
import {Upload as UploadIcon} from 'react-bootstrap-icons';

const {TextArea} = Input;

const SendBroadcastSms = ({company = null,handler}) => {
    const [{confirm}, ContextHolder] = Modal.useModal();
    const [isFormLoading, setIsFormLoading] = useState(false);
    const [formError, setFormError] = useState('');

    const [formSuccess, setFormSuccess] = useState(''); 
    const [receiptCount, setReceiptCount] = useState(0);
    const [includeLink, setIncludeLink] = useState(0);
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
        setIsFormLoading(true); 
        setFormError('');
        setFormSuccess('');
        let formData = new FormData();

        formData.append("company_id", company.id);
        formData.append('message', values.message); 
        formData.append('send_to', values.send_to); 
        formData.append("file", file);
        formData.append("include_link", includeLink ? 1 : 0);  
        formData.append('user_id', Common.currentUser.id);

        axios.post(Common.baseApiUrl+'sendbulksms', formData)
            .then(response => { 
                if(response.data.status == 200){ 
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
            <Form form={form} layout='vertical' onFinish={(values) => {
                confirm({
                    title: <b>Veuillez relire avant l'envoie</b>,
                    content: <p>{values.message}</p>,
                    okText: "Envoyer",
                    cancelText: "Annuler",
                    onOk() {
                        onFinish(values);
                    }
                });
            }}> 
                 {formError.length>0 && 
                    <Form.Item>
                        <Alert type='error' message={formError} showIcon/>
                    </Form.Item>
                 }
                 {formSuccess.length>0 && 
                    <Form.Item>
                        <Alert type='success' message={formSuccess} showIcon/>
                    </Form.Item>
                }    
                <Form.Item>
                    <h5>{receiptCount} destinataires</h5>
                </Form.Item>
                <Form.Item name='message' label='Message' rules={[{required: true, message: 'Ce champs est obligatoire'}]}>
                    <TextArea maxLength={160}/> 
                </Form.Item>
                <Form.Item name="send_to" label="Envoyer à">
                    <Select options ={[
                            {
                                value: 0,
                                label: "Tous",
                            },
                            {
                                value: 1,
                                label: "Les dossiers validés",
                            },
                        ]}
                        defaultSelected={[0]}
                        onChange={(v) => {
                            axios.get(Common.baseApiUrl+"getreceiptcount/"+company.id+"/"+v+"/"+Common.currentUser.id)
                                .then(response => {
                                    setFormError("");
                                    if(response.data.status == 200) {
                                        setReceiptCount(response.data.count);
                                    }
                                }).catch(error => {
                                    setFormError("Une erreur est survenue");
                                }).finally(() => {

                                })
                        }}
                    />
                </Form.Item> 
                <Form.Item name="include_link">
                    <Checkbox onChange={(e) => {
                        setIncludeLink(e.target.checked);
                    }}>
                        Inclure le lien
                    </Checkbox>
                </Form.Item>
                <Divider>Charger une liste</Divider> 
                <Form.Item>
                    <Upload {...props}>   
                        <Button type="link" icon={<UploadIcon size={20} />}><b>JOINDRE UN FICHIER</b></Button> 
                    </Upload>   
                </Form.Item>  
                {ContextHolder}
                <Form.Item>
                    <Button htmlType="submit" disabled={receiptCount==0} loading={isFormLoading} icon={<SendCheckFill/>} type="primary"><b> Envoyer</b></Button>
                </Form.Item>
            </Form> 
        </>
    );
}
export default SendBroadcastSms;