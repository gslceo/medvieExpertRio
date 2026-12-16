import React, {useState, useEffect, useRef} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Select,Drawer, Form, Modal,Input,  notification, DatePicker, Space} from 'antd';
import {Table} from 'react-bootstrap'; 
import {PencilSquare, HourglassSplit, CheckCircleFill, XCircleFill} from "react-bootstrap-icons";
import Common from "../components/includes/Common"; 
import Moment from "react-moment"; 
import SaveMedicalQuestions from "../components/forms/SaveMedicalQuestions";
import ReactToPrint, { PrintContextConsumer} from 'react-to-print'; 
import Certificate from "../components/Certificate";
import MedicalReport from "../components/MedicalReport";
import RefDocument from "../components/RefDocument";

const {RangePicker} = DatePicker;
const { Text, Link } = Typography;

const HrView = () => {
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
    const [showCertificate, setShowCertificate] = useState(false);
    const [showMreport, setShowMreport] = useState(false);
    const [showRef, setShowRef] = useState(false);

    const [form] = Form.useForm();
    const ref = useRef();

    const [limit, setLimit] = useState(20);
    const [offset, setOffset] = useState(0); 
    const [mobile, setMobile] = useState("0"); 

    const handleMobileChange = (v) => {  
        setMobile(v.target.value); 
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
                                <th>MATRICULE</th>
                                <th>NOM</th>
                                <th>SOCIETE</th>
                                <th>TELEPHONE</th>
                                <th>DOCUMENT</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map(c =>
                                        <tr key={c.id}>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.matricule}</td>
                                            <td>{c.name}</td> 
                                            <td>{c.company.label}</td> 
                                            <td>{c.mobile_first}</td>
                                            <td>
                                                <Space direction="horizontal">
                                                    {(c => c.conclusion != null && c.status == 1 && c.conclusion.conclusion != 12) && <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowCertificate(true)}}><b>CERTIFICAT</b></Button> }
                                                    {(c.conclusion != null && c.status == 2) && <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowRef(true)}}><b>FICHE REFERENCE</b></Button> }
                                                    {c.medical_check!=null && <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowMreport(true)}}><b>R. MEDICAL</b></Button> }     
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
        axios.post(`${Common.baseApiUrl}getpartnerscandidates`, { 
            company_id: cid,
            user_id: Common.currentUser.id,    
            limit: limit, 
            offset: offset,   
            mobile: mobile   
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
    }, [companyId, dataChanged, limit, mobile, offset]) 
    return( 
        <>
            <Container>
                <Row> 
                    <Col>
                        <Text mark><b>#CONTROLE PAR CANDIDAT</b></Text><br/><br/> 
                    </Col> 
                </Row>   
                <Row> 
                    <Col lg={12} md={12}>
                            <Form form={form} size="large"> 
                                <Row>
                                    <Col lg={3} md={3} sm={12} xs={12}>
                                        <Form.Item name="comp">  
                                            <Select options={compOptions} onChange={handleCompanyChange} style={{width: "200px"}}/> 
                                        </Form.Item>     
                                    </Col> 
                                    <Col lg={3} md={3} sm={12} xs={12}>
                                        <Form.Item> 
                                            <Input onChange={handleMobileChange} placeholder="Numéro mobile"/>
                                        </Form.Item>
                                    </Col>
                                </Row>
                            </Form>    
                        <Tabs items={items} animated={true} defaultActiveKey={1}/>
                        <br/>
                            <div style={{textAlign: "center"}}>
                                {<Button loading={isDataLoading} type="default" onClick={handleMore}><b>Voir plus</b></Button>} 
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
                open={showCertificate}    
                title=<b>CERTIFICAT D'APTITUD</b> 
                width="80%"  
                onClose={() => {setShowCertificate(false)}}
                extra={[
                    <ReactToPrint content={() => ref.current}> 
                    <PrintContextConsumer> 
                        {({ handlePrint }) => (  
                            <Button type="primary" onClick={handlePrint}><b>IMPRIMER</b></Button>
                            )} 
                        </PrintContextConsumer>
                    </ReactToPrint>  
                ]}
                destroyOnClose> 
                    <Certificate ref={ref} candidat={currentCustomer}/>  
                </Drawer>
                <Drawer 
                open={showMreport}    
                title=<b>RAPPORT MEDICALE</b>  
                width="80%"  
                onClose={() => {setShowMreport(false)}}
                extra={[
                    <ReactToPrint content={() => ref.current}> 
                    <PrintContextConsumer> 
                        {({ handlePrint }) => (  
                            <Button type="primary" onClick={handlePrint}><b>IMPRIMER</b></Button>
                            )} 
                        </PrintContextConsumer>  
                    </ReactToPrint>  
                ]}
                destroyOnClose>
                    <MedicalReport ref={ref} candidat={currentCustomer}/>  
                </Drawer>
                <Drawer 
                open={showRef}    
                title={<b>Fiche de référence</b>}  
                width="80%"   
                onClose={() => {setShowRef(false)}} 
                extra={[
                    <ReactToPrint content={() => ref.current}> 
                    <PrintContextConsumer> 
                        {({ handlePrint }) => (   
                            <Button type="primary" onClick={handlePrint}><b>IMPRIMER</b></Button>
                            )} 
                        </PrintContextConsumer>  
                    </ReactToPrint>  
                ]}
                destroyOnClose>
                    <RefDocument ref={ref} candidat={currentCustomer}/>    
                </Drawer>
            </>
            }
        </> 
    );
}
export default HrView;