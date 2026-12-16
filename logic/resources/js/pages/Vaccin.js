import React, {useState, useEffect} from "react";
import {Container, Row, Col, Table} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Select,Space, Drawer,Input, Form, Modal, notification, DatePicker, Card} from 'antd';
import {PencilSquare, HourglassSplit, CheckCircleFill, EyeFill, PlusCircleFill} from "react-bootstrap-icons";
import Common from "../components/includes/Common"; 
import Moment from "react-moment"; 
import SaveVaccinData from "../components/forms/SaveVaccinData";
import VaccinView from "../components/VaccinView";
import AddVaccin from "../components/forms/AddVaccin";
import EditVaccin from "../components/forms/EditVaccin";

const {RangePicker} = DatePicker;
const { Text, Link } = Typography;

const Vaccin = () => { 
    const [isDataLoading, setIsDataLoading] = useState(true); 
    const [compList, setCompList] = useState([{value: 0, label: "TOUTES"}]);
    const [compOptions, setCompOptions] = useState([]);
    const [companyId, setCompanyId] = useState(null);
    const [company, setCompany] = useState(null);
    const [customers, setCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);  
    const [dataChanged, setDataChanged] = useState(false);  
    const [showAdd, setShowAdd] = useState(false);
    const [showDisplayData ,setShowDisplayData] = useState(false);
    const [selectedVaccin, setSelectedVaccin] = useState(false); 
    const [showEdit, setShowEdit] = useState(false); 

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
    const items = [
        {
            label: <b><HourglassSplit size={24}/> CANDIDATS EN ATTENTE</b>,
            key: 1,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                <th>Code</th>
                                <th>Nom</th>
                                <th>Contact</th>   
                                <th>Vaccin(s)</th>
                                <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.map(c =>
                                        <tr key={c.id}>
                                            <td style={{fontSize: "13px"}}>{c.candidate_code}</td> 
                                            <td style={{fontSize: "13px"}}>{c.name}</td>     
                                            <td style={{fontSize: "13px"}}>{c.mobile_first}</td>   
                                            <td>{c.vaccin_processes.map(v => 
                                                        <div key={v.id}> 
                                                            <div>
                                                                <b style={{color: "#2E8689"}}>-- {v.label}</b> -
                                                                <Space>
                                                                    {v.unit &&<div><b></b></div>}
                                                                    {v.first_dose && <div><b> 1ère dose: </b> <Moment date={v.first_dose} format="DD/MM/YYYY"/></div>}
                                                                    {v.recall_first && <div><b> Rappel 1: </b><Moment date={v.recall_first} format="DD/MM/YYYY"/></div>}
                                                                    {v.recall_second && <div><b> Rappel 2: </b><Moment date={v.recall_second} format="DD/MM/YYYY"/></div>}
                                                                </Space> 
                                                            </div>
                                                        </div>
                                                    )
                                                }
                                            </td>
                                            <td>
                                                <Space direction="horizontal"> 
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowAdd(true)}}><PlusCircleFill size={22}/> <b> AJOUTER</b></Button>
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowDisplayData(true)}}><EyeFill size={18}/></Button>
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
                                <th>Code</th>
                                <th>Nom</th>
                                <th>Contact</th>   
                                <th>Vaccin(s)</th>
                                <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.vaccin_process_id != null).map(c =>
                                        <tr key={c.id}>
                                            <td style={{fontSize: "11px"}}>{c.candidate_code}</td> 
                                            <td style={{fontSize: "11px"}}>{c.name}</td> 
                                            <td style={{fontSize: "11px"}}>{c.mobile_first}</td>  
                                            <td>{(c.vaccin_processes.length > 0) && c.vaccin_processes.map(e => {
                                                        <div>
                                                            <h6>- {e.label}</h6> 
                                                            <div style={{marginLeft: "6px"}}>
                                                                <Space direction="vertical"> 
                                                                    {e.unit &&<div><b></b></div>}
                                                                    {e.first_dose && <div><b>1ère dose: </b> <Moment date={e.first_dose} format="DD/MM/YYYY"/></div>}
                                                                    {e.recall_first && <div><b>Rappel 1: </b><Moment date={e.recall_first} format="DD/MM/YYYY"/></div>}
                                                                    {e.recall_second && <div><b>Rappel 2: </b><Moment date={e.recall_second} format="DD/MM/YYYY"/></div>}
                                                                    {(e.comment && e.comment.length > 0) &&<div><b>Note: </b> {e.comment}</div>}
                                                                </Space>
                                                            </div>
                                                        </div>
                                                    })
                                                }
                                            </td>
                                            <td>
                                                <Space direction="horizontal"> 
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowAdd(true)}}><PencilSquare size={18}/></Button>
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowDisplayData(true)}}><EyeFill size={18}/></Button>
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
        axios.post(`${Common.baseApiUrl}getvaccinqueue`, {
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
        setDataChanged(false);
        loadData(companyId);  
    }, [companyId, dataChanged , keyword, limit, offset])  
    return( 
        <>
                <Row>
                    <Col>
                        <Text mark><b>#CONTROLE VACCINATION</b></Text><br/><br/> 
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
            {currentCustomer &&
            <>
                <Drawer 
                    open={showAdd}    
                    title=<b>SAISIR UN VACCIN</b> 
                    width="430px"  
                    onClose={() => {setShowAdd(false); }}
                    destroyOnClose> 
                        <Container>
                            <AddVaccin candidat={currentCustomer} handler={() => {setDataChanged(true); setShowAdd(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                        </Container>                    
                </Drawer>
                <Drawer 
                    open={showDisplayData}     
                    title=<b>FICHE DE VACCINATION</b> 
                    width="380px" 
                    onClose={() => {setShowDisplayData(false)}}
                    destroyOnClose>  
                        {currentCustomer.vaccin_processes.length > 0 ?
                            <div>
                                {currentCustomer.vaccin_processes.map(v =>
                                    <Card 
                                        key={"v"+v.id}  
                                        title={v.label}   
                                        style={{ width: 300, }}
                                        extra={
                                            <Space>
                                                    <Button type="default" onClick={() => {
                                                        setShowEdit(true); 
                                                        setSelectedVaccin(v);   
                                                    }}>  
                                                        <PencilSquare/>  
                                                    </Button>
                                            </Space>
                                            }
                                        >
                                        <Space>  
                                            {v.unit &&<div><b></b></div>}
                                            {v.first_dose && <div><b>1ère dose: </b> <Moment date={v.first_dose} format="DD/MM/YYYY"/></div>}
                                            {v.recall_first && <div><b>Rappel 1: </b><Moment date={v.recall_first} format="DD/MM/YYYY"/></div>}
                                            {v.recall_second && <div><b>Rappel 2: </b><Moment date={v.recall_second} format="DD/MM/YYYY"/></div>}
                                            {(v.comment && v.comment.length > 0) &&<div><b>Note: </b> {v.comment}</div>} 
                                        </Space> 
                                    </Card>
                                )} 
                                {selectedVaccin &&
                                    <Drawer 
                                        open={showEdit}    
                                        title=<b>MODIFIER LE VACCIN</b> 
                                        width="380px"  
                                        onClose={() => {setShowEdit(false) ;}}
                                        destroyOnClose> 
                                            <Container>
                                                <EditVaccin vaccin={selectedVaccin} handler={() => {setDataChanged(true); setShowEdit(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                                            </Container>                     
                                    </Drawer>      
                                } 
                            </div>
                            : 
                            <VaccinView vaccin_process={currentCustomer.vaccin_process}/>    
                        }
                </Drawer> 
            </>
            }
        </> 
    );
}
export default Vaccin;