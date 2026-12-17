import React, {useState, useEffect} from "react";
import {Row, Container, Col, Table} from 'react-bootstrap';
import {useNavigate} from 'react-router-dom';
import {Flex, Radio, Skeleton, message, Button, DatePicker, Input, Select, Modal, Tabs, Drawer, Descriptions, Statistic, notification, Space, Form, Popover} from 'antd';
import NewCustomer from "../components/forms/NewCustomer";
import moment from "moment";
import Common from "../components/includes/Common";
import {PrinterFill, FileCheckFill, XLg, ThreeDots, XSquareFill,PersonVcardFill, PersonPlusFill, ClockHistory, PencilFill} from 'react-bootstrap-icons';
import ExecOrder from "../components/forms/ExecOrder";  
import PatientView from "../components/PatientView";
import EditCandidate from "../components/forms/EditCandidate";
import Moment from "react-moment";
import AddCustomer from "../components/forms/AddCustomer";
import AddIdFile from "../components/forms/AddIdFile";
const {Search} = Input; 
const {RangePicker} = DatePicker
const {confirm} = Modal ; 

const Cashier = () => {
    const navigate = useNavigate();
    const [selectedCustomer, setSelectedCustomer] = useState(null);
    const [dataChanged, setDataChanged] = useState([]); 
    const [isDataLoading, setIsDataLoading] = useState(true);
    const [customers, setCustomers] = useState([]);
    const [compOptions, setCompOptions] = useState([{value: 0, label: "TOUTES"}]);
    const [execDrawerVisible, setExecDrawerVisible] = useState(false);
    const [newCustomerCreated, setNewCustomerCreated] = useState(false);
    const [isPatientModalOpen, setIsPatientModalOpen] = useState(false);
    const [searchId, setSearchId] = useState(null);
    const [totalCash, setTotalCash] = useState(0); 
    const [showEdit, setShowEdit] = useState(false);
    const [currentCustomer, setCurrentCustomer] = useState(null); 
    const [form] = Form.useForm(); 
  
    const [from, setFrom] = useState(moment().startOf('week').format());
    const [to, setTo] = useState(moment().endOf('week').format());
    const [keyStats, setKeyStats] = useState(null);
    const [open, setOpen] = useState(false);
    const [exCandidateCode, setExCandidateCode] = useState(null);
    const [exCandidate, setExCandidate]  = useState(null);
    const [exSearchLoading, setExSearchLoading] = useState(false);
    const [redirectLoading, setRedirectLoading] = useState(false);
    const [exOrientation, setExOrientation] = useState(0);

    const [showAddFile, setShowAddFile] = useState(false);

    const handleUpdate = () => {
        setNewCustomerCreated(true);
        setDataChanged(true); 
    }  
    const handleOpenChange = (newOpen) => {
        setOpen(newOpen);
    };
    const handleExCodeChange = (v) => {
        setExCandidateCode(v.target.value);
    }
    const handleGetEx = () => {
        setExSearchLoading(true);
        axios.post(Common.baseApiUrl+"getcustomerfromcode", {candidate_code: exCandidateCode, user_id: Common.currentUser.id})
            .then(response => {
                if(response.data.status == 200) {
                    setExCandidate(response.data.customer);
                    setExecDrawerVisible(true);
                }else{
                    notification.error({message: "Erreur !", description: response.data.message});
                }
            }).catch(error => {
                notification.error({message: "Erreur !", description: "Une erreur est survenue "+error.toString()});
            }).finally(() => {
                setExSearchLoading(false);
            });
    }
    const onSearchFinish = (values) => {
        setIsDataLoading(true); 
            axios.post(`${Common.baseApiUrl}getcustomersfromfilters`, { 
                company_id: values.company_id, 
                user_id: Common.currentUser.id,  
                from: moment(values.period[0].$d).format(),   
                to: moment(values.period[1].$d).format(), 
                keyword: values.candidate_code   
            }).then(response => {  
                setCustomers(response.data.customers); 
            }).catch(error => {  
                message.error({content: "Une erreur est survenue", delay: 4}); 
            }).finally(() => {
                setIsDataLoading(false); 
            });  
       }
    const items = [  
        {
            label: <b><PersonPlusFill size={24}/> NOUVEAU CANDIDAT</b>,
            key: 1, 
            children: <div className="white-txt cool-radius" style={{background: "#EEDEDD"}}>  
                            <AddCustomer handleUpdate={handleUpdate}/> 
                        </div>
        },
        {
            label: <b><ClockHistory size={24}/> HISTORIQUE</b>,  
            key: 2,
            children: <>
                <Popover  
                        placement="topLeft" 
                        open={open} 
                        trigger="click" 
                        onOpenChange={handleOpenChange}        
                        title="RECHERCHE"  
                        content={
                            <Form form={form} onFinish={onSearchFinish}>   
                                <Space direction="vertical">
                                    <Form.Item name="company_id">
                                        <Select options={compOptions} style={{width: "200px"}}/> 
                                    </Form.Item>   
                                    <Form.Item name="period" rules={[{required: true, message: "Veuillez choisir une période"}]}>
                                        <RangePicker/>    
                                    </Form.Item>   
                                    <Form.Item name="keyword"> 
                                        <Input placeholder="Code dossier/Numéro mobile"/>
                                    </Form.Item>
                                    <Space direction="horizontal">
                                        <Form.Item>
                                            <Button type="primary" htmlType="submit"><b>CHERCHER</b></Button>
                                        </Form.Item>
                                        <Form.Item> 
                                            <Button loading={isDataLoading} type="link" onClick={() => {setOpen(false)}} icon={<XLg size={24}/>}> Fermer</Button>
                                        </Form.Item> 
                                    </Space> 
                                </Space>
                            </Form>      
                            }>
                        <Button size="small"><b><ThreeDots size={20}/></b></Button>
                    </Popover>
                    <br/><br/>
                <Table striped responsive bordered>
                    <thead> 
                        <tr> 
                            <td><b>Date</b></td> 
                            <td><b>Ref</b></td>
                            <td><b>Matricule</b></td> 
                            <td><b>Categorie</b></td>
                            <td><b>Nom</b></td>
                            <td><b>type</b></td>
                            <td><b>Societe</b></td>
                            <td><b>Nat.</b></td> 
                            <td><b>Telephone</b></td>
                            <td><b>Agent</b></td>
                            <td><b>Action</b></td>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map(c =>
                                <tr key={c.id}>
                                    <td><Moment date={c.created_at} format="DD/MM/YYYY"/></td>
                                    <td>{c.candidate_code}</td>  
                                    <td><b>{c.matricule}</b></td>   
                                    <td>{c.category != "0" && c.category}</td>
                                    <td>{c.name}</td> 
                                    <td>
                                        {c.reason == 0 && <span>VISITE ANNUELLE</span>}
                                        {c.reason == 1 && <span>PRE-AMBAUCHE</span>}
                                        {c.reason == 2 && <span>PERMIS DE TRAVAIL</span>}
                                        {c.reason == 3 && <span>JOURNALIER</span>}                                   
                                    </td> 
                                    <td>{c.company.label}</td> 
                                    <td>{c.nationality}</td>
                                    <td>{c.mobile_first}</td>
                                    <td>{c.user && `${c.user.firstname} ${c.user.lastname}`}</td>
                                    <td>
                                        <Space direction="horizontal">
                                            <Button type="link" onClick={() => {setCurrentCustomer(c); setShowEdit(true)}}><b><PencilFill size={24}/></b></Button>
                                            <Button type="link" onClick={() => {setCurrentCustomer(c); setShowAddFile(true) }}><b><PersonVcardFill size={24}/></b></Button>  
                                        </Space>  
                                    </td>  
                                </tr> 
                            )}
                    </tbody>
                </Table>
            </> 
        },
    ] 
    useEffect(() => {
        setIsDataLoading(true); 
        setDataChanged(false);
        axios.all([
            axios.post(Common.baseApiUrl+'getcustomersfromfilters' , { 
                company_id: "0", 
                user_id: Common.currentUser.id,  
                from: moment(from).format(),    
                to: moment(to).format(), 
                keyword: ""    
            }),
        ]).then(response => {  
                if(response[0].data.status == 200){   
                    setCustomers(response[0].data.customers);       
                } 
            }).catch(error => { 
                message.error({    
                    content : 'Une erreur est survenue',
                    delay: 4,     
                })
            }).finally(() => {
                setIsDataLoading(false);  
            });       
    }, [newCustomerCreated, dataChanged])
    useEffect(() => {
        setIsDataLoading(true);
        form.setFieldsValue({
            company_id : 0,
            candidate_code : "",
        })
        axios.get(Common.baseApiUrl+'getcompanylist')
            .then(response => {
                if(response.data.status==200){
                    setCompOptions([{value: 0, label: "TOUTES"}]);  
                    response.data.companyList.forEach(c => {
                        setCompOptions(prev => [...prev, {value: c.id, label: c.name}]); 
                    }); 
                }else{ 
                    message.error({content: 'Une erreur est survenue', delay: 4});
                } 
            }).catch(error => {   
                message.error({content: 'Une erreur est survenue', delay: 4}); 
            }).finally(() => {    
                setIsDataLoading(false);
            });  
    },[from, to]);  
    return (   
        <Container>
            <Row>
                <Col lg={12} md={12}>
                    <div style={{display: 'flex', gap: '8px', width: '100%', alignItems: 'stretch'}}>
                        <div style={{flex: '1 1 55%'}}>
                            <Space.Compact style={{width: '100%'}}>
                                <Input size="large" onChange={handleExCodeChange} placeholder="Orienter un dossier existant" />
                                <Button loading={exSearchLoading} type="primary" onClick={() => {handleGetEx()}} size="large"><b>RECHERCHE</b></Button>
                            </Space.Compact>
                        </div>
                        <div style={{flex: '1 1 45%'}}>
                            <Button 
                                type="primary" 
                                size="large" 
                                block
                                onClick={() => navigate('/home/importcandidates')}>
                                <b>IMPORTER CANDIDATS </b>
                            </Button>
                        </div>
                    </div>
                    <br/> 
                    <Tabs items={items} animated/>
                </Col>  
            </Row>
            <Modal title="Infos patient" destroyOnClose footer={null} open={isPatientModalOpen} onCancel={() => {setIsPatientModalOpen(false)}}>
                <PatientView pid={searchId}/>       
            </Modal> 
            {currentCustomer!=null &&
                <>
                    <Modal
                        title={<b>MODIFICATION DU PATIENT - {currentCustomer.name}</b>}
                        destroyOnClose
                        width="850px"
                        footer={null}
                        open={showEdit}
                        onCancel={() => {setShowEdit(false)}}>
                            <EditCandidate candidate={currentCustomer} handleUpdate={() => {setShowEdit(false);  setDataChanged(true); notification.success({message: "Ok!", description: "Opération éffectuée"});}}/>
                    </Modal>
                    <Modal
                        title={<b>AJOUTER UNE PIECE ID - {currentCustomer.name}</b>}
                        destroyOnClose  
                        width="300px"  
                        footer={null} 
                        open={showAddFile}
                        onCancel={() => {setShowAddFile(false)} }> 
                        <AddIdFile candidat={currentCustomer} handler={() => {setShowAddFile(false);  setDataChanged(true); notification.success({message: "Ok!", description: "Opération éffectuée"});}}/> 
                    </Modal>    
                </>
            }
            {exCandidate!=null &&
                <Drawer
                    title={<b>ORIENTATION DU PATIENT - {exCandidate.candidate_code}</b>}
                    destroyOnClose
                    width="200px"
                    height="320px"
                    placement="top"
                    open={execDrawerVisible}
                    headerStyle={{background: "#F7F2F2"}}
                    contentStyle={{padding: "10px"}}
                    onClose={() => {setExecDrawerVisible(false)}}
                    extra={[ 
                        <Button loading={redirectLoading} type="primary" onClick={() => {
                            confirm({
                                title: <b>Confirmez-vous ?</b>,
                                content: <p>L'orientation du candidat pour un controle de {exOrientation == 0 && <b>Visite annuelle</b>} {exOrientation == 1 && <b>pré-ambauche</b>} ?</p>,
                                onOk() {
                                    setRedirectLoading(true);
                                    axios.post(Common.baseApiUrl+"redirectcandicate", {user_id: Common.currentUser.id, candidate_code: exCandidate.candidate_code, reason: exOrientation})
                                        .then(response => {
                                            if(response.data.status == 200){
                                                setExecDrawerVisible(false);
                                                notification.success({message: "Ok!", description: response.data.message});
                                            }else{
                                                notification.error({message: "Erreur!", description: response.data.message});
                                            }
                                        }).catch(error => {
                                            notification.error({message: "Erreur!", description: "Une erreur est survenue "+error});
                                        }).finally(() => {  
                                            setRedirectLoading(false); 
                                        }); 
                                        }
                            })
                        }}>
                            <b>ORIENTER</b> 
                        </Button> 
                    ]}>
                        <Container> 
                            <Row>
                                <Col lg={7} md={7}> 
                                    <Descriptions size="small" bordered title={<b>INFOS CANDIDAT</b>} column={1}>
                                        <Descriptions.Item label={<b>NOM</b>}>{exCandidate.name}</Descriptions.Item>
                                        <Descriptions.Item label={<b>TELEPHONE</b>}>{exCandidate.mobile_first}</Descriptions.Item>
                                        <Descriptions.Item label={<b>PROFESSION</b>}>{exCandidate.job}</Descriptions.Item>
                                        <Descriptions.Item label={<b>SOCIETE</b>}><b>{exCandidate.company.label}</b></Descriptions.Item>
                                    </Descriptions>
                                </Col> 
                                <Col lg={5} md={5}>
                                    <Radio.Group
                                        block
                                        options={[
                                            {
                                                label: "VISITE ANNUELLE",
                                                value: 0,
                                            },
                                            {
                                                label: "VISITE JOURNALIERS",
                                                value: 3, 
                                            }
                                        ]}
                                        onChange={(v) => {
                                            setExOrientation(v.target.value);
                                        }} 
                                        defaultValue={0} 
                                        optionType="button"
                                        buttonStyle="solid"
                                        />
                                        <br/><br/> 
                                        <p>Orienter le candidat en créant une nouvelle file d'attente et en archivant le dossier existant</p>
                                        <br/>
                                </Col>
                            </Row>
                        </Container>
                </Drawer>  
            }
        </Container>
    );
};

export default Cashier;