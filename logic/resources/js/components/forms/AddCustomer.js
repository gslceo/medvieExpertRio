import React, {useState, useEffect} from "react";
import {Input, Form, Button, Select, Alert,Divider, Radio, Image, Space, Switch, notification, Modal, Descriptions, Upload, DatePicker, Drawer} from 'antd'; 
import { Container, Row, Col } from "react-bootstrap";
import axios from 'axios'; 
import Common from "../includes/Common";
import {ExclamationCircleFill} from 'react-bootstrap-icons';
import Receipt from "../Receipt";
import SignConsent from "../SignConsent";
import {Upload as UploadIcon} from 'react-bootstrap-icons';
 
const {confirm} = Modal; 
const {Option} = Select;

const AddCustomer = ({handleUpdate = null}) => { 
    const [form] = Form.useForm();
    const [isFormLoading, setIsFormLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');  
    const [createdValues, setCreatedValues] = useState(null);
    const [companyOptions, setCompanyOptions] = useState([]);
    const [companies, setCompanies] = useState([]);
    const [deptOptions, setDeptOptions] = useState([]);
    const [serviceOptions, setServiceOptions] = useState([]);
    const [companyDisabled, setCompanyDisabled] = useState(true);
    const [serviceDisabled, setServiceDisabled] = useState(true);
    const [serviceTree, setServiceTree] = useState([]);
    const [insDisabled, setInsDisabled] = useState(true);
    const [totalAmount, setTotalAmount] = useState(0);
    const [userCompany, setUserCompany] = useState(null);
    const [signatureConsent, setSignatureConsent] = useState(null);
    const [showSignConsent, setShowSignConsent] = useState(false); 
    const [file, setFile] = useState([]);

    const today = new Date();
    const date = today.getDate()+'/'+(today.getMonth()+1)+'/'+today.getFullYear();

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
    
    const genderOptions = [ {
            label: 'Homme',
            value: 'H',
        }, {
            label: 'Femme',
            value: 'F',
        }
    ]
    const categoryOptions = [ {
            label: 'Particulier', value: 0,
        }, {
            label: 'Conventionné', value:1,
        }
    ]
    const onCategorieChanged = (e) => {
        if(e == 1){
            form.setFieldsValue({insurance_company_id: companyOptions});
            setCompanyDisabled(false);
            setInsDisabled(false);
        }else{
            setCompanyDisabled(true);
            setInsDisabled(true); 
        }
    }
    const onDeptChanged = (e) => {
        setServiceOptions([]);
        let optArray = e.toString().split(",");
        optArray.forEach(o => {
            let ar = serviceTree.filter(services => services.id == o); 
            if(ar.length>0) { 
                ar.forEach(d => {
                    if(d.services.length>0){
                        d.services.forEach(s => {
                            s.medical_items.forEach(e => {
                                setServiceOptions(prev => [...prev, {label: e.label, value: e.id}]);
                            })    
                        })
                        form.setFieldsValue({service_id : serviceOptions});
                        setServiceDisabled(false);  
                    } 
                })
        }
        });
    }
    const onCompanyChanged = (v) => {
        setUserCompany(companies.filter(c => c.id == v)[0]);
        
    } 
    function printR() {
        var content = document.getElementById("prtdiv");
        var pri = document.getElementById("ifmcontentstoprint").contentWindow;
        pri.document.open();
        pri.document.write(content.innerHTML); 
        pri.document.close();
        pri.focus();
        pri.print();
    }
    const execOrder = (formData) => {  
        setIsFormLoading(true); 
        axios.post(Common.baseApiUrl+'addcustomer/'+Common.currentUser.id.toString(), formData) 
            .then(response => { 
                setIsFormLoading(false);  
                if(response.data.status == 200){   
                    form.resetFields();
                    setSignatureConsent("");
                    setSuccessMessage(response.data.message); 
                    handleUpdate();     
                    window.scrollTo({ top: 0, behavior: 'smooth' });   
                    //printR();  
                }else{  
                    setErrorMessage(response.data.message);     
                }    
            }).catch(error => { 
                setIsFormLoading(false);   
                setErrorMessage('Une erreur est survenue');     
            });    
    } 
    const onFinish = (values) => {
        //if(signatureConsent == null) {
          //  notification.error({message: "Erreur", description: "Veuillez effectuer la signature électronique"});
            //return;  
        //}  
        if(file == null && userCompany.protocole == 'rio') {   
            notification.error({message: "Erreur", description: "Veuillez charger la pièce"});  
        }
        const formData = new FormData();
            formData.append('name', values.name); 
            formData.append("sapId", values.sapId);
            formData.append('gender', values.gender);           
            formData.append('birthdate', values.birthdate);  
            formData.append('nationality', values.nationality);
            formData.append('company_id', values.company_id);
            formData.append('job', values.job);
            formData.append("file", file);
            formData.append('category', values.category); 
            formData.append("sub_category", values.sub_category); 
            formData.append('matricule', values.matricule); 
            formData.append("link", values.link);
            formData.append('reason', values.reason);
            formData.append('address', values.address); 
            formData.append('mobile_first', values.mobile_first);      
            formData.append('mobile_second', values.mobile_second);    
            formData.append('idnumber', values.idnumber);  
            formData.append('idnumber_expire_date', values.idnumber_expire_date);  
            formData.append('email', values.email);
            //formData.append("candidate_code", values.candidate_code);  
 
            formData.append('sos_person_name', values.sos_person_name); 
            formData.append('sos_person_mobile', values.sos_person_mobile);
            formData.append('sos_person_email', values.sos_person_email); 

            formData.append("user_id", Common.currentUser.id);   
            formData.append("signature", signatureConsent);  

        if((values.nationality.toLowerCase().indexOf("guin") > -1 && values.nationality.split(" ").length == 1) && values.category != "B4") {
            setErrorMessage("Vous ne pouvez pas avoir de sous-catégorie pour les travailleurs locaux, sauf les B4"); 
        } 
        setErrorMessage('');    
        setSuccessMessage('');
        confirm({ 
            title: 'Confirme-vous ?',
            icon: <ExclamationCircleFill style={{color: "#9A655D"}} size={25}/>,   
            content: <p>La création du patient {values.name}</p>,   
            onOk() {        
              execOrder(formData);   
            },   
            onCancel() {
              console.log('Cancel');    
            }, 
          }); 
    }  
    useEffect(() => {
        const cr = axios.get(Common.baseApiUrl+"getcompanylist");
        const st = axios.get(Common.baseApiUrl+"getservicetree"); 
        axios.all([cr, st])
            .then(response => {
                let crResponse = response[0];
                let stResponse = response[1]; 
                if(crResponse.data.status == 200){
                    setCompanies(crResponse.data.companyList);
                    crResponse.data.companyList.forEach(c => {
                        setCompanyOptions(prev => [...prev, {label: c.label, value: c.id}]);
                    }); 
                    if(crResponse.data.companyList.length > 0) { 
                        form.setFieldsValue({company_id: crResponse.data.companyList[0].id});
                        setUserCompany(crResponse.data.companyList[0]);
                    }
                } 
                if(stResponse.data.status==200) {
                    setServiceTree(stResponse.data.services);
                    stResponse.data.services.forEach(d => {
                        setDeptOptions(prev => [...prev, {value: d.id, label: d.label}]);
                    });
                    form.setFieldsValue({department: deptOptions});
                    form.setFieldsValue({gender: 'F', category: 0, insnumber: null});  
                }
            }).catch(error => {
 
            })

    },[])
    return( 
        <> 
            {errorMessage.length!=0 && <Alert message={errorMessage} type="error" showIcon />}
            {successMessage.length!=0 && <Alert message={successMessage} type="success" showIcon /> }   
            <br/>   
            {createdValues!=null && 
                <div style={{textAlign: 'center'}} id='prtdiv'>   
                    <div style={{width: '70px'}}> 
                        <img src='drawables/mvc.jpeg' style={{width: '100%'}}/>
                    </div>
                    <h2>RNC : {createdValues.rnc}</h2>
                    <Descriptions column={1}> 
                        <Descriptions.Item label="Téléphone : ">{createdValues.mobile}</Descriptions.Item>
                        <Descriptions.Item label="Nom :">{createdValues.firstname+ ' '+createdValues.lastname}</Descriptions.Item>
                        <Descriptions.Item label='Montant : '>200 000 GNF</Descriptions.Item>
                        <Descriptions.Item label='M. Paiement : '>{createdValues.paymentmethod}</Descriptions.Item>
                    </Descriptions>   
                    <p><b>Adresse: Conakry, Kipé, Prima center. Tel: 611 72 49 21</b></p>
                </div> 
            }  
            <iframe id="ifmcontentstoprint" style={{height: '0px', width : '0px', position: 'absolute'}}></iframe>    
            <Form       
                layout='vertical'         
                onFinish={onFinish}
                form={form}>  
                <Row>
                    <Col lg={7} md={7} sm={6}>
                        <Form.Item> 
                            <Alert type="error" size="small" message="Clause de consentement" action={[    
                                <Button type="primary" size="small" onClick={() => {setShowSignConsent(true)}}><b>LIRE ET SIGNER</b></Button>
                            ]}/> 
                        </Form.Item>  
                    </Col> 
                    <Col>  
                        <Form.Item>
                            <Upload {...props}> 
                                <Button size="large" type="primary" style={{background: "#B44A3B"}} icon={<UploadIcon size={20} />}><b>JOINDRE LA PIECE</b></Button> 
                            </Upload> 
                        </Form.Item>
                    </Col>  
                    <Col>
                        <Form.Item name="sapId">
                            <Input size="large" placeholder="SAP ID"/>    
                        </Form.Item> 
                    </Col>
                </Row>
                <Row>
                    <Col lg={7} md={7} sm={6}>
                        <Form.Item label="Matricule" name="matricule" rules={[{required: true, message: "Ce champ est obligatoire"}]}>
                            <Input placeholder="Numero Matricule"/> 
                        </Form.Item> 
                    </Col>
                    <Col lg={3} md={3} sm={3}>
                        <Form.Item label="Catégorie" name="category" rules={[{required: true, message: "Ce champ est obligatoire"}]}>
                              <Select 
                                placeholder="Choisir une catégorie"
                                options={[
                                    {
                                        label: "Aucune",
                                        value: 0, 
                                    },
                                    { 
                                        label: "A1",
                                        value: "A1"
                                    },
                                    {
                                        label: "A2",
                                        value: "A2",
                                    },
                                    {
                                        label: "B1",
                                        value: "B1",
                                    },
                                    {
                                        label: "B2",
                                        value: "B2",
                                    },
                                    {
                                        label: "B3",
                                        value: "B3",
                                    },
                                    {
                                        label: "B4",
                                        value: "B4",
                                    },
                                    {
                                        label: "B5", 
                                        value: "B5",
                                    }
                                ]}
                                />
                        </Form.Item> 
                    </Col> 
                    <Col lg={2} md={2} sm={2}>
                        <Form.Item label="Sous-catégorie" name="sub_category">
                              <Select 
                                placeholder="Sous catégorie"   
                                options={[
                                    {
                                        label: "Aucune",
                                        value: 0,  
                                    },
                                    {   
                                        label: "MAG 1",
                                        value: "MAG1"
                                    }, 
                                    { 
                                        label: "MAG 2",
                                        value: "MAG2",
                                    },
                                    { 
                                        label: "MDA",
                                        value: "MDA",
                                    },   
                                ]}
                             /> 
                        </Form.Item> 
                    </Col>
                </Row>
                <Row> 
                    <Col lg={4} md={4}>
                        <Form.Item 
                            name='name' label='Nom complet' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                                <Input/>  
                        </Form.Item>  
                    </Col> 
                    <Col lg={4} md={4}>
                        <Form.Item name='birthdate' label='Date de naissance' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                            <DatePicker format="DD/MM/YYYY"/>
                        </Form.Item>  
                    </Col>
                    <Col lg={4} md={4}>
                        <Form.Item name='nationality' label='Nationalité' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                            <Input/>  
                        </Form.Item> 
                    </Col>
                </Row>
                <Row>   
                    <Col lg={4} md={4}>
                        <Form.Item 
                            name='job' label='Emploi/Poste' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                                <Input/>
                        </Form.Item>
                    </Col>  
                    <Col lg={4} md={4}>
                        <Form.Item  name='company_id' label='Entreprise' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                            <Select onChange={onCompanyChanged} defaultActiveFirstOption={true}  showSearch options={companyOptions}/>        
                        </Form.Item> 
                    </Col>  
                    <Col lg={4} md={4}> 
                        <Form.Item name='reason' label='Motif' rules={[{required: true, message:'Ce champs est obligatoire'}]}>   
                            <Select options={[{label: "VISITE ANNUELLE", value: 0 }, {label: "PRE-EMBAUCHE", value: 1}, {label: "VISITE SEMESTRIELLE", value: 4}, {label: "PERMIS DE TRAVAIL", value: 2}, {label: "JOURNALIER", value: 3}]}/>
                        </Form.Item>      
                    </Col> 
                </Row>  
                <Row>
                    <Col lg={4} md={4}> 
                        <Form.Item name='address' label='Adresse complete' rules={[{required: true, message:'Ce champs est obligatoire'}]}>   
                            <Input/> 
                        </Form.Item>  
                    </Col> 
                    <Col lg={4} md={4}>
                    <Form.Item 
                            name='mobile_first' label='Téléphone Mobile' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                                <Input/>
                        </Form.Item>  
                    </Col>
                    <Col lg={4} md={4}>
                    <Form.Item 
                            name='mobile_second' label='Téléphone mobile residentiel'>
                                <Input/>
                        </Form.Item>  
                    </Col>
                </Row>
                <Row>
                    <Col lg={4} md={4}>
                        <Form.Item 
                            name='idnumber' label='Num. Passeport/Carte ID'>
                                <Input/>
                        </Form.Item>
                    </Col> 
                    <Col lg={4} md={4}>
                        <Form.Item name='id_number_expire_date' label="Date d'expiration Passeport">
                            <DatePicker/>
                        </Form.Item> 
                    </Col>
                    <Col lg={4} md={4}>
                        <Form.Item 
                            name='email' label='E-mail'>
                                <Input/>
                        </Form.Item>
                    </Col> 
                </Row>
                <Divider><b>Personne à contacter</b></Divider>
                <Row>
                    <Col lg={4} md={4}>
                        <Form.Item name='sos_person_name' label='Nom de la personne à contacter' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                            <Input/>       
                        </Form.Item>  
                    </Col>
                    <Col lg={4} md={4}>
                        <Form.Item name='sos_person_mobile' label='Contact de la personne à contacter' rules={[{required: true, message:'Ce champs est obligatoire'}]}>
                            <Input/>      
                        </Form.Item>   
                    </Col>
                    <Col lg={4} md={4}>  
                        <Form.Item name='sos_person_email' label='E-mail de la personne à contacter'>
                            <Input/>      
                        </Form.Item>   
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <Form.Item name="link" label="Lien externe (Optionnel)">
                            <Input placeholder="Entrer le lien ici"/>
                        </Form.Item>  
                    </Col>
                </Row>
                <Space direction="horizontal">
                    <Form.Item name='submit'>  
                        <Button loading={isFormLoading} htmlType='submit' type='default'><b>ENREGISTRER</b></Button>    
                    </Form.Item> 
                    {
                        signatureConsent!=null ? 
                            <Image src={signatureConsent} preview={false} width="100px"/> 
                            : 
                            <span></span> 
                    }
                </Space>
            </Form>
            <Drawer
                footer={null}
                width="90%"
                centered
                open={showSignConsent}
                onClose={() => {setShowSignConsent(false)}}
                title={<b>SIGNATURE POUR CONSENTEMENT</b>}
                extra={[
                    <Button type="primary" onClick={() => {setShowSignConsent(false)}} style={{background: "#5D7D5F"}}><b>VALIDER ET QUITTER</b></Button>
                ]}> 
                    {userCompany && <SignConsent company={userCompany} set_sign={setSignatureConsent}/>}
                </Drawer>
        </>
    );
} 
export default AddCustomer;		