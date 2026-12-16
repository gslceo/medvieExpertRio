import React, {useState, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Select, Space, Alert, Drawer, Form, Modal, notification, DatePicker, Input} from 'antd';
import {Table} from 'react-bootstrap';
import {PencilSquare, HourglassSplit, CheckCircleFill, EyeFill} from "react-bootstrap-icons";
import Common from "../components/includes/Common"; 
import Moment from "react-moment"; 
import SaveMedicalQuestions from "../components/forms/SaveMedicalQuestions";
import DisplayFile from "../components/DisplayFile";
import MedForm from "../components/forms/MedForm";
import MedFormPe from "../components/forms/MedFormPe";
import MedFormVa from "../components/forms/MedFormVa";
import MedFormJour from "../components/forms/MedFormJour";
import MedFormFhVa from "../components/forms/MedFormFhVa";
import MedFormFhPe from "../components/forms/MedFormFhPe";
import MedFormPeEn from "../components/forms/MedFormPeEn";
import MedFormVaEn from "../components/forms/MedFormVaEn";
import MedFormEn from "../components/forms/MedFormEn";

const {RangePicker} = DatePicker;
const { Text, Link } = Typography;

const Consultations = () => {
    const [isDataLoading, setIsDataLoading] = useState(true); 
    const [compList, setCompList] = useState([]);
    const [compOptions, setCompOptions] = useState([{value: 0, label: "TOUTES"}]);   
    const [companyId, setCompanyId] = useState(null);
    const [company, setCompany] = useState(null);
    const [customers, setCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);
    const [dataChanged, setDataChanged] = useState(false);  
    const [showEditData, setShowEditData] = useState(false);
    const [showDisplayData ,setShowDisplayData] = useState(false); 

    const [showNewForm, setShowNewForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);

    const [limit, setLimit] = useState(20);
    const [offset, setOffset] = useState(0);
    const [keyword, setKeyword] = useState("0");    

    const [form] = Form.useForm();

    const handleCompanyChange = (v) => {
        if(compList.filter(c => c.id == v).length > 0) {
            setCompany(compList.filter(c => c.id == v)[0]);
            setCompanyId(compList.filter(c => c.id == v)[0].id); 
            localStorage.setItem("defaultCompany", compList.filter(c => c.id == v)[0].id);  
        }else {
            setCompany(null);
            setCompanyId(0);
            localStorage.setItem("defaultCompany", 0);
        }    
    }
    const handleKewordChange = (v) => {  
        setKeyword(v.target.value); 
   }
   const handleMore = () => {
       setLimit(prev => prev + 20);
   } 
    const items = [
        {
            label: <b><HourglassSplit size={24}/> CANDIDATS EN ATTENTE</b>,
            key: 1,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                <th>Date</th>
                                <th>CODE</th>
                                <th>NOM</th>
                                <th>POSTE</th>
                                <th>CONTACT</th> 
                                <th>SOCIETE</th>
                                <th>MOTIF</th>
                                <th>NATIONALITE</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.medecine_questions_id == null).map(c =>
                                        <tr key={c.id}>
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.name}</td> 
                                            <td>{c.job}</td>
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td> 
                                            <td>
                                                {c.reason}
                                            </td>
                                            <td>{c.nationality}</td>
                                            <td> 
                                                <Space direction="horizontal"> 
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowNewForm(true)}}><PencilSquare size={22}/> <b> TRAITER</b></Button>
                                                </Space>  
                                            </td>
                                        </tr>
                                    )}
                            </tbody>
                        </Table>
                        {isDataLoading==true && <Skeleton active={true}/>} 
                    </>
        },
        {
            label: <b><CheckCircleFill size={24} /> CANDIDATS TRAITES</b>,
            key: 2,
            children: 
                <>
                    <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                <th>Date</th>
                                <th>CODE</th>
                                <th>TYPE</th>
                                <th>NOM</th>
                                <th>POSTE</th>
                                <th>CONTACT</th> 
                                <th>SOCIETE</th>
                                <th>MOTIF</th>
                                <th>NATIONALITE</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.medecine_questions_id != null).map(c => 
                                        <tr key={c.id}>
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.category!="0" && c.category}</td>
                                            <td>{c.name}</td> 
                                            <td>{c.job}</td>
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td>  
                                            <td>{c.reason}</td>
                                            <td>{c.nationality}</td>
                                            <td>
                                                <Space direction="horizontal">
                                                <Button type="link" onClick={() => {setCurrentCustomer(c); setShowNewForm(true)}}><EyeFill size={22}/> <b> MODIFIER</b></Button>  
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowDisplayData(true)}}><EyeFill size={22}/> <b> VOIR</b></Button>
                                                </Space> 
                                            </td>
                                        </tr>
                                    )}
                            </tbody>
                        </Table>
                        {isDataLoading==true && <Skeleton active={true}/>} 
                </>
        }
    ]
    const loadData = (cid) => {
        setIsDataLoading(true);
        if(cid==null)  
            return;  
        axios.post(`${Common.baseApiUrl}getmedicalqueue`, {
            company_id: cid,
            user_id: Common.currentUser.id, 
            limit: limit,
            offset: offset,
            keyword: keyword   
        }).then(response => { 
            setCustomers([]);
            setCustomers(response.data.customers);
        }).catch(error => {
            message.error({content: "Une erreur est survenue", delay: 4}); 
        }).finally(() => {
            setIsDataLoading(false);
        });  
    }
    useEffect(() => {
        setIsDataLoading(true);
        axios.get(Common.baseApiUrl+'getcompanylist')
            .then(response => {
                if(response.data.status==200){
                    setCompOptions([{value: 0, label: "TOUTES"}]);
                    response.data.companyList.forEach(c => {
                        setCompOptions(prev => [...prev, {value: c.id, label: c.label}]);
                    }); 
                    setCompList(response.data.companyList);  
                    //setCompanyId(response.data.companyList[0].id);     
                    setCompanyId(0);     
                    //setCompany(response.data.companyList[0]);
                    setCompany(null);
                    //loadData(response.data.companyList[0].id);      
                    if(response.data.companyList.length>0) {
                        if(localStorage.getItem("defaultCompany")!=null && localStorage.getItem("defaultCompany")!='undefined'){
                            form.setFieldsValue({comp: parseInt(localStorage.getItem("defaultCompany"))});
                        }else{ 
                            form.setFieldsValue({comp: response.data.companyList[0].id});
                            localStorage.setItem("defaultCompany", response.data.companyList[0].id); 
                        }
                    }
                    loadData(localStorage.getItem("defaultCompany"));       
                }else{ 
                    message.error({content: 'Une erreur est survenue', delay: 4});  
                } 
            }).catch(error => {  
                message.error({content: 'Une erreur est survenue', delay: 4}); 
            }).finally(() => {    
                setIsDataLoading(false);
            });  
    },[]); 
    useEffect(() => { 
        loadData(companyId);   
    }, [companyId, dataChanged , keyword, limit, offset]) 
    return( 
        <>
                <Row>
                    <Col>
                        <Text mark><b>#QUESTIONNAIRE_MEDICAL</b></Text><br/><br/> 
                    </Col> 
                </Row>
                <Row>
                    <Col lg={12} md={12}> 
                            <Form form={form}>
                                <Space direction="horizontal">
                                    <Form.Item name="comp">
                                        <Select options={compOptions} onChange={handleCompanyChange} style={{width: "200px"}}/> 
                                    </Form.Item>     
                                    <Form.Item>
                                        <Input onChange={handleKewordChange} placeholder="Code dossier"/>
                                    </Form.Item>
                                </Space>
                            </Form>   
                        <Tabs items={items} animated={true} defaultActiveKey={1}/>
                        <br/> 
                            <div style={{textAlign: "center"}}>
                                {<Button loading={isDataLoading} type="default" onClick={handleMore}><b>VOIR PLUS</b></Button>} 
                            </div>  
                    </Col>
                </Row>
            {currentCustomer &&
            <>
                <Drawer 
                    open={showEditData}    
                    title=<b>ENTREZ LES DONNEES DU QUESTIONNAIRE</b> 
                    width="85%"  
                    centered
                    onClose={() => {setShowEditData(false)}}
                    destroyOnClose>
                    <MedForm candidat={currentCustomer} handler={() => {setDataChanged(true); setShowEditData(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                </Drawer> 
                <Drawer  
                    open={showNewForm}    
                    title={
                            (currentCustomer.nationality.toLowerCase().indexOf("guin") > -1 && currentCustomer.nationality.split(" ").length == 1) ?
                                    <div>
                                        <b>Formulaire de questionnaires - {currentCustomer.category!="0" && currentCustomer.category.toUpperCase()}</b>
                                    </div>
                                :
                        <div>
                            <b>Formulaire de questionnaires - EN - {currentCustomer.category!="0" && currentCustomer.category.toUpperCase()}</b>
                        </div>  
                    }   
                    width="85%"  
                    centered   
                    onClose={() => {setShowNewForm(false)}} 
                    destroyOnClose>
                    {(currentCustomer.nationality.toLowerCase().indexOf("guin") > -1 && currentCustomer.nationality.split(" ").length == 1) ?
                            <MedForm formType={currentCustomer.category} candidat={currentCustomer} handler={() => {setDataChanged(true); setShowNewForm(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                        :
                            <MedFormEn formType={currentCustomer.category} candidat={currentCustomer} handler={() => {setDataChanged(true); setShowNewForm(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                    } 
                </Drawer>  
                {currentCustomer.medecine_questions &&
                    <Drawer  
                        open={showDisplayData}     
                        title=<b>FORMULAIRE DE QUESTIONNAIRE MEDICAL</b>   
                        width="85%" 
                        onClose={() => {setShowDisplayData(false)}}
                        destroyOnClose> 
                        <>
                        {currentCustomer.medecine_questions.form_type == 0 && <DisplayFile file_url={currentCustomer.medecine_questions.file}/>}
                        {(currentCustomer.nationality.toLowerCase().indexOf("guin") > -1 && currentCustomer.nationality.split(" ").length == 1) ?
                            <MedForm readOnly={1} formType={currentCustomer.category} candidat={currentCustomer} handler={() => {setDataChanged(true); setShowNewForm(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                            :
                            <MedFormEn readOnly={1} formType={currentCustomer.category} candidat={currentCustomer} handler={() => {setDataChanged(true); setShowNewForm(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                        
                        }  
                        </>
                    </Drawer> 
                }   
            </>
            }
        </> 
    );
}
export default Consultations;