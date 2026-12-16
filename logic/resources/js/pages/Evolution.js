import React, {useState, useEffect} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Select,Drawer, Form, Modal, Input, Space, notification, DatePicker,} from 'antd';
import {Table} from 'react-bootstrap';
import {PencilSquare, HourglassSplit, CheckCircleFill, XCircleFill} from "react-bootstrap-icons";
import Common from "../components/includes/Common"; 
import Moment from "react-moment"; 
import SaveMedicalQuestions from "../components/forms/SaveMedicalQuestions";  
import dayjs from "dayjs" ;

const {RangePicker} = DatePicker;
const { Text, Link } = Typography;

const Evolution = () => {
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

    const [limit, setLimit] = useState(20);
    const [offset, setOffset] = useState(0);
    const [keyword, setKeyword] = useState("0");

    const handleKewordChange = (v) => {  
        setKeyword(v.target.value); 
   }
   const handleMore = () => {
       setLimit(prev => prev + 20);
   } 

    const handleCompanyChange = (v) => {
        setCompany(compList.filter(c => c.id == v)[0]);
        setCompanyId(compList.filter(c => c.id == v)[0].id); 
        localStorage.setItem("defaultCompany", compList.filter(c => c.id == v)[0].id);  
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
                                <th>CODE</th>
                                <th>NOM</th>
                                <th>SOCIETE</th>
                                <th>AGENT</th>
                                <th>LABO</th>
                                <th>QUESTIONNAIRE</th>
                                <th>IMAGERIE</th> 
                                <th>AUDIO</th>
                                <th>ECG</th>
                                <th>VISIO</th>
                                <th>VACCINATION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map(c => 
                                        <tr key={c.id}>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.name}</td> 
                                            <td>{c.company.label}</td> 
                                            <td>{c.user.firstname + " "+c.user.lastname}</td> 
                                            <td>{c.laboratory_result_id == null ? "0" : "1"}</td> 
                                            <td>{c.medecine_questions_id == null? "0" : "1"}</td>
                                            <td>{c.im_result_id == null? "0" : "1"}</td>
                                            <td>{c.audio_test_id == null? "0" : "1"}</td>
                                            <td>{c.ecg_id == null ? "0" : "1"}</td>  
                                            <td>{c.visio_test_id == null? "0" : "1"}</td>   
                                            <td>{(c.vaccin_process_id == null || (c.nationality.toLowerCase().indexOf("guin") <= -1))? "0" : "1"}</td>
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
        axios.post(`${Common.baseApiUrl}getcompanycostumers`, { 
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
            <Container>
                <Row>
                    <Col>
                        <Text mark><b>#EVOLUTION DU CONTROLE PAR CANDIDAT</b></Text><br/><br/> 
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
                    title=<b>ENTREZ LES DONNEES DU QUESTIONNAIRE</b> 
                    width={470} 
                    footer={null}
                    onCancel={() => {setShowEditData(false)}}
                    destroyOnClose>
                    <SaveMedicalQuestions candidat={currentCustomer} handler={() => {setDataChanged(true); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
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
export default Evolution;