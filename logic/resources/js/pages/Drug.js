import React, {useState, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Space, Select,Drawer, Form, Modal, notification, DatePicker,} from 'antd';
import {Table} from 'react-bootstrap';
import {PencilSquare, HourglassSplit, EyeFill, CheckCircleFill,} from "react-bootstrap-icons";
import Common from "../components/includes/Common"; 
import Moment from "react-moment"; 
import SaveMedicalQuestions from "../components/forms/SaveMedicalQuestions";
import SaveDrugData from "../components/forms/SaveDrugData";

const {RangePicker} = DatePicker;
const { Text, Link } = Typography;

const Drug = () => {
    const [isDataLoading, setIsDataLoading] = useState(true);  
    const [compList, setCompList] = useState([]);
    const [compOptions, setCompOptions] = useState([]);
    const [companyId, setCompanyId] = useState(null);
    const [company, setCompany] = useState(null);
    const [customers, setCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);
    const [dataChanged, setDataChanged] = useState(false);  
    const [showEditData, setShowEditData] = useState(false);
    const [showDisplayData ,setShowDisplayData] = useState(false);

    const [form] = Form.useForm();

    const handleCompanyChange = (v) => {
        setCompany(compList.filter(c => c.id == v)[0]);
        setCompanyId(compList.filter(c => c.id == v)[0].id); 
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
                                <th>NOM</th>
                                <th>POSTE</th>
                                <th>CONTACT</th> 
                                <th>SOCIETE</th>
                                <th>NATIONALITE</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.drug_test_id == null).map(c =>
                                        <tr key={c.id}>
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.name}</td> 
                                            <td>{c.job}</td>
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td> 
                                            <td>{c.nationality}</td>
                                            <td> 
                                                <Button type="link" onClick={() => {setCurrentCustomer(c); setShowEditData(true)}}><PencilSquare size={22}/> <b> TRAITER</b></Button>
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
                                <th>NOM</th>
                                <th>POSTE</th>
                                <th>CONTACT</th> 
                                <th>SOCIETE</th>
                                <th>NATIONALITE</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.drug_test_id != null).map(c =>
                                        <tr key={c.id}> 
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.name}</td> 
                                            <td>{c.job}</td>
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td> 
                                            <td>{c.nationality}</td>
                                            <td>
                                                <Space direction="horizontal">
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowEditData(true)}}><PencilSquare size={22}/> <b> MODIFIER</b></Button>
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
        axios.get(`${Common.baseApiUrl}getdrugqueue/${cid}/${Common.currentUser.id}`)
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
        axios.get(Common.baseApiUrl+'getcompanylist')
            .then(response => {
                if(response.data.status==200){
                    setCompOptions([]);
                    response.data.companyList.forEach(c => {
                        setCompOptions(prev => [...prev, {value: c.id, label: c.label}]);
                    }); 
                    setCompList(response.data.companyList);
                    setCompanyId(response.data.companyList[0].id);  
                    setCompany(response.data.companyList[0]);
                    loadData(response.data.companyList[0].id);  
                    if(response.data.companyList.length>0)
                        form.setFieldsValue({comp: response.data.companyList[0].id});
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
    }, [companyId, dataChanged]) 
    return( 
        <>
            <Container>
                <Row>
                    <Col>
                        <Text mark><b>#TESTE D'ADDICTION</b></Text><br/><br/> 
                    </Col> 
                </Row>
                <Row>
                    <Col lg={9} md={9}>
                        <Form form={form}>
                            <Form.Item name="comp">
                                <Select options={compOptions} onChange={handleCompanyChange} style={{width: "200px"}}/> 
                            </Form.Item> 
                        </Form> 
                        <Tabs items={items} animated={true} defaultActiveKey={1}/>
                    </Col>
                </Row>
            </Container>  
            {currentCustomer &&
            <>
                <Modal 
                    open={showEditData}    
                    title=<b>ENTREZ LES DONNEES DU TESTE D'ADDICTION</b> 
                    width={470} 
                    footer={null}
                    onCancel={() => {setShowEditData(false)}}
                    destroyOnClose>
                    <SaveDrugData candidat={currentCustomer} handler={() => {setDataChanged(true); setShowEditData(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                </Modal>
                <Drawer 
                open={showDisplayData}      
                title=<b>DETAILS QUESTIONNAIRE</b> 
                width="80%" 
                onClose={() => {setShowDisplayData(false)}}
                destroyOnClose>
                 
                </Drawer>
            </>
            }
        </> 
    );
}
export default Drug;