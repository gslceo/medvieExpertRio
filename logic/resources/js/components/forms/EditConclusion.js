import React, {useState, useEffect} from "react";
import {Form, Input, Button, Descriptions, Divider, Radio, notification} from "antd"; 
import {Container, Row, Col} from "react-bootstrap";  
import Common from "../includes/Common";

const {TextArea} = Input;
const EditConclusion = ({candidat, handler}) => {
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [formError, setFormError] = useState(''); 
    const [form] = Form.useForm();
     
    const conclusionItemsVa = [
        {
            value: 1,
            label: "Apte"
        },
        {
            value: 2,
            label: "A. (aménagement)"
        },
        {
            value: 3,
            label: "A. (restriction)" 
        }, 
        {
            value: 7,
            label: "A. reserve (consultion)", 
        },
        {
            value: 4,
            label: "I. temp."
        },
        {
            value: 5,
            label: "I. déf. (reclassement)"
        },
        {
            value: 6,
            label: "I. déf" 
        },
    ];

    const conclusionItemsPe = [
        {
            value: 8,
            label: "Apte",   
        },
        {
            value: 9,
            label: "A. (aménagement)" 
        },
        {
            value: 10,
            label: "A. (restriction)"
        }, 
        {
            value: 11,
            label: "A. sous reserve (consultation)", 
        },
        {
            value: 12,
            label: "I. temp."
        }, 
        {
            value: 13,
            label: "I. déf. (reclassement)" 
        },
        {
            value: 14,
            label: "I. déf."   
        },
    ];
    const onFinish = (values) => {
        setIsFormProcessing(true);
        let formData = new FormData();
        formData.append("id", candidat.conclusion.id.toString());
        formData.append("motif", candidat.reason.toString());
        formData.append("conclusion", values.conclusion.toString());  
        formData.append("comment", values.comment); 
        formData.append('customer_id', candidat.id.toString());  
        //formData.append("prevention_tips", values.prevention_tips); 
        formData.append("mr_general_state", values.mr_general_state); 
        formData.append("mr_conclusion", values.mr_conclusion); 
        formData.append("mr_recommandation", values.mr_recommandation);   
        formData.append("user_id", Common.currentUser.id);    
 
        axios.post(Common.baseApiUrl+'editconclusion', formData)
            .then(response => {
                if(response.data.status == 200) {
                    handler();
                }else{  
                    setFormError(response.data.message); 
                }
            }).catch(error => {
                setFormError('Une erreur est survenue');
            }).finally(() => {
                setIsFormProcessing(false);
            });
    }
    useEffect(() => {
        form.setFieldsValue({
            comment: candidat.conclusion.comment, 
            prevention_tips: candidat.conclusion.prevention_tips,
            conclusion: candidat.conclusion.conclusion,
            motif: candidat.conclusion.motif,    
            mr_recommandation : candidat.conclusion.mr_recommandation,
            mr_conclusion: "Patient(e) vu(e) ce jour avec un bon état de santé.", 
            mr_general_state: "Etat général satisfaisant",   
        });  
    },[]) 
    return(
        <>
            <div style={{padding: "10px", background: "#FFDE09", borderRadius: "0px 7px 7px 7px", color: "#FFFFFF"}}>
                <Descriptions title={<b>INFOS CANDIDATS</b>} column={2}>
                    <Descriptions.Item label={<b>Nom complet</b>}>{candidat.name}</Descriptions.Item>
                    <Descriptions.Item label={<b>Téléphone</b>}>{candidat.mobile_first}</Descriptions.Item>
                    <Descriptions.Item label={<b>Poste</b>}>{candidat.job}</Descriptions.Item>
                    <Descriptions.Item label={<b>Nationalité</b>}>{candidat.nationality}</Descriptions.Item> 
                    <Descriptions.Item label={<b>SOCIETE</b>}>{candidat.company.label}</Descriptions.Item>
                </Descriptions> 
            </div> 
            <Divider>DONNEES DE CONCLUSION</Divider>
            <Container>
                <Row>
                    <Col lg={9} md={10} sm={11}>
                        <Form layout="vertical" form={form} onFinish={onFinish}>   
                            {/*<Form.Item name="motif" label="Motif" rules={[{required: true, message: "Ce champ est obligatoire"}]}>
                                <Input/>
                            </Form.Item>   */} 
                            <Form.Item name="conclusion" label="Aptitude" rules={[{required: true, message: "Ce champ est obligatoire"}]}>
                               <Radio.Group options={(candidat.reason== 0 || candidat.reason == 2 )? conclusionItemsVa : conclusionItemsPe} buttonStyle="solid" optionType="button" />
                            </Form.Item>
                            <Form.Item name="comment" label="Précision"> 
                                <Input/>
                            </Form.Item> 
                            {/*<Form.Item name="prevention_tips" label="Mésures preventives supplémentaires si nécéssaire"> 
                                <Input/> 
                            </Form.Item>*/}
                            <Divider>DONNEES DU RAPPORT MEDICAL</Divider>
                            <Form.Item name="mr_general_state" label="Etat général"> 
                                <Input/> 
                            </Form.Item>
                            <Form.Item name="mr_conclusion" label="Conclusion"> 
                                <TextArea autoSize/> 
                            </Form.Item>
                            <Form.Item name="mr_recommandation" label="Recommandations"> 
                                <TextArea autoSize/> 
                            </Form.Item>
                            <Form.Item>  
                                <Button loading={isFormProcessing} type="primary" htmlType="submit"><b>VALIDER</b></Button>
                            </Form.Item>   
                        </Form>
                    </Col>  
                </Row>
            </Container>
        </>
    );
}
export default EditConclusion;