import React, {useState, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Select,Drawer, Space, Form, Modal, notification, DatePicker, Input} from 'antd';
import {Table} from 'react-bootstrap';
import {PencilSquare, ClockHistory, ChatRightTextFill, EyeFill, Paperclip, CardImage} from "react-bootstrap-icons";
import Common from "../components/includes/Common";   
import Moment from "react-moment"; 
import SaveMedicalQuestions from "../components/forms/SaveMedicalQuestions";
import SaveImData from "../components/forms/SaveImData"; 
import DisplayFile from "../components/DisplayFile";
import SaveEcg from "../components/forms/SaveEcg";
import { Parser } from 'html-to-react';

const {RangePicker} = DatePicker; 
const { Text, Link } = Typography;
const {confirm} = Modal;

const Ecg = () => {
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
    const [showSample, setShowSample] = useState(false);
    const [isSampleLoading, setIsSampleLoading] = useState(false);
    const [command, setCommand] = useState(0);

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
            label: <b><CardImage size={24}/> En attende de CLICHÉ</b>,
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
                                <th>NATIONALITE</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.ecg == null || (c.ecg.file == null && c.ecg.comment == null)).map(c =>
                                        <tr key={c.id}>
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.name}</td>   
                                            <td>{c.job}</td> 
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td> 
                                            <td>{c.nationality}</td> 
                                            <td> 
                                                <Button type="link" onClick={() => {setShowEditData(true); setCommand(0); setCurrentCustomer(c)}}><Paperclip size={22}/> <b> JOINDRE</b></Button>
                                            </td>
                                        </tr>
                                    )}
                            </tbody>
                        </Table>
                        {isDataLoading==true && <Skeleton active={true}/>} 
                    </>
        },
        {
            label: <b><ChatRightTextFill size={24} /> En attente d'interp.</b>,
            key: 2,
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
                                <th>NATIONALITE</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.ecg != null && c.ecg.file!=null && c.ecg.comment == null).map(c =>
                                        <tr key={c.id}> 
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.name}</td> 
                                            <td>{c.job}</td>
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td> 
                                            <td>{c.nationality}</td>
                                            <td>
                                                <Space direction="horizontal">
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setCommand(0); setShowEditData(true)}}><Paperclip size={22}/> <b> EDITER CLICHÉ</b></Button>
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setCommand(1); setShowEditData(true)}}><PencilSquare size={22}/> <b> EDITER INTERP.</b></Button>
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowDisplayData(true)}}><EyeFill size={22}/> <b> VOIR</b></Button>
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
            label: <b><ClockHistory size={24} /> Historirque</b>,
            key: 3,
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
                                <th>NATIONALITE</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody> 
                                {customers.filter(c => c.ecg != null && c.ecg.file!=null && c.ecg.comment != null).map(c =>
                                        <tr key={c.id}> 
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.name}</td> 
                                            <td>{c.job}</td>
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td> 
                                            <td>{c.nationality}</td>
                                            <td>
                                                <Space direction="horizontal">
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setCommand(0); setShowEditData(true)}}><Paperclip size={22}/> <b> EDITER CLICHÉ</b></Button>
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setCommand(1); setShowEditData(true)}}><PencilSquare size={22}/> <b> EDITER INTERP.</b></Button>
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
        setDataChanged(false);
        if(cid==null) 
            return;  
        axios.post(`${Common.baseApiUrl}getecgqueue`, {  
            company_id: cid,  
            user_id: Common.currentUser.id,   
            limit: limit,
            offset: offset,  
            keyword: keyword   
        })
        .then(response => {  
            setCustomers(response.data.customers);
        }).catch(error => {
            message.error({content: "Une erreur est survenue", delay: 4});  
        }).finally(() => {
            setIsDataLoading(false); 
        });  
    }
    useEffect(() => {
        setIsDataLoading(true);
        setDataChanged(false);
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
    }, [companyId, dataChanged, keyword, limit, offset]) 
    return( 
        <>
            <Container>
                <Row>
                    <Col>
                        <Text mark><b>#TESTE ECG</b></Text><br/><br/> 
                    </Col>  
                </Row>
                <Row>
                    <Col lg={12} md={12}>   
                        <Form form={form}>    
                                <Space direction="horizontal">
                                    <Form.Item name="comp">
                                        <Select 
                                            showSearch  
                                            optionLabelProp="label"  
                                            optionFilterProp='label'   
                                            filterOption={(input, option) => option.label.toLowerCase().includes(input.toLowerCase())} 
                                            options={compOptions} onChange={handleCompanyChange} style={{width: "200px"}}/> 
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
            </Container>  
            {currentCustomer &&
            <>
                <Modal 
                    open={showEditData}    
                    title=<b>TRAITEMENT ECG</b>  
                    width={470} 
                    footer={null}
                    onCancel={() => {setShowEditData(false)}}
                    destroyOnClose>  
                    <SaveEcg command={command} update={currentCustomer.ecg!=null} candidat={currentCustomer} handler={() => {setDataChanged(true); setShowEditData(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                </Modal>
                {currentCustomer.ecg &&    
                    <Drawer  
                        open={showDisplayData}     
                        title=<b>ECG</b> 
                        width="80%" 
                        onClose={() => {setShowDisplayData(false)}}   
                        destroyOnClose> 
                            <div>
                                {currentCustomer.ecg && <DisplayFile file_url={currentCustomer.ecg.file}/>} 
                                <div style={{padding: "18px 0px"}}>
                                    {Parser().parse(currentCustomer.ecg.comment)} 
                                </div>
                            </div>
                    </Drawer>
                }
            </>
            }
        </> 
    );
}
export default Ecg;