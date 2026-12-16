import React, {useState, useEffect, useRef} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Select,Drawer, Form, Modal, notification, DatePicker, Space, Input} from 'antd';
import {Table} from 'react-bootstrap';
import {PencilSquare, HourglassSplit, CheckCircleFill, XCircleFill, EyeFill, Eyedropper, CardList} from "react-bootstrap-icons";
import Common from "../components/includes/Common";  
import Moment from "react-moment"; 
import SaveMedicalQuestions from "../components/forms/SaveMedicalQuestions";
import SaveLaboData from "../components/forms/SaveLaboData";
import LaboratorySheet from "../components/LaboratorySheet"; 
import ReactToPrint, { PrintContextConsumer} from 'react-to-print'; 
import {useNavigate} from "react-router-dom";

const {RangePicker} = DatePicker;
const { Text, Link } = Typography; 
const {TabPane} = Tabs;
const {confirm} = Modal; 

const Laboratoire = () => {
    const navigate = useNavigate();
    const [isDataLoading, setIsDataLoading] = useState(true);  
    const [compList, setCompList] = useState([]);
    const [compOptions, setCompOptions] = useState([{value: 0, label: "TOUTES"}]);   
    const [companyId, setCompanyId] = useState(null); 
    const [company, setCompany] = useState(null);
    const [pendingCustomers, setPendingCustomers] = useState([]); 
    const [doneCustomers, setDoneCustomers] = useState([]);
    const [validatedCustomers, setValidatedCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);
    const [dataChanged, setDataChanged] = useState(false);  
    const [showEditData, setShowEditData] = useState(false);
    const [showDisplayData ,setShowDisplayData] = useState(false); 
    const [showSample, setShowSample] = useState(false);
    const [isSampleLoading, setIsSampleLoading] = useState(false);
 
    const [limit, setLimit] = useState(20);
    const [offset, setOffset] = useState(0); 
    const [keyword, setKeyword] = useState("0");    
 
    const [form] = Form.useForm();
    const ref = useRef();
    const tabl = useRef(); 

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
    const handleValidateResult = (c) => {
        setCurrentCustomer(c);
        confirm({
            title: <b>Confirmez-vous ?</b>,
            content: <p>La validation du resultat de laboratoire pour le candidat {c.candidate_code} ?</p>,
            onOk() {  
                axios.post(Common.baseApiUrl+"validateresultset", {customer_id: c.id.toString(), laboratory_result_id: c.laboratory_result_id})
                    .then(response => { 
                        if(response.data.status == 500){
                            return navigate('/');
                        }
                        if(response.data.status == 200) {
                            notification.success({message: "Ok!", description: response.data.message});
                            setDataChanged(true);
                        }else{
                            notification.error({message: "Erreur!", description: response.data.message});
                        }
                    }).catch(error => {
                        notification.error({message: "Erreur", description: "Une erreur est survenue "+error.toString()});
                    })
            } 
        })
    }
    const handleInvalidateResult = (c) => {
        setCurrentCustomer(c);
        confirm({
            title: <b>Confirmez-vous ?</b>,
            content: <p>L'invalidation du resultat de laboratoire pour le candidat {c.candidate_code} ?</p>,
            onOk() {  
                axios.post(Common.baseApiUrl+"invalidateresultset", {customer_id: c.id, laboratory_result_id: c.laboratory_result_id})
                    .then(response => {
                        if(response.data.status == 500){
                            return navigate('/');  
                        }
                        if(response.data.status == 200) {
                            notification.success({message: "Ok!", description: response.data.message});
                            setDataChanged(true); 
                        }else{
                            notification.error({message: "Erreur!", description: response.data.message});
                        }
                    }).catch(error => {
                        notification.error({message: "Erreur", description: "Une erreur est survenue "+error.toString()});
                    })
            } 
        }) 
    }
    const handleKewordChange = (v) => {   
         setKeyword(v.target.value); 
    }
    const handleMore = () => {
        setLimit(prev => prev + 20);
    }
    const handleSample = (c) => {
        setCurrentCustomer(c);
        setShowSample(true);
        let sc ;
        axios.get(`${Common.baseApiUrl}getnextlabosample/${Common.currentUser.id}`)
            .then(response => {
                 if(response.data.status == 200) {
                    sc = response.data.sampleid;
                    confirm({
                        title: <b>ECHANTILLONNAGE</b>,
                        content: 
                            <div>
                                {isSampleLoading ?
                                    <Skeleton active={true}/> 
                                    :  
                                    <div>
                                        Valider l'échantillon <b style={{fontSize: "24px"}}> Nº {response.data.sampleid}</b> pour le candidat {c.name} ?
                                    </div>    
                            }
                            </div>, 
                        onOk() {
                            axios.post(Common.baseApiUrl+"makelabosample", {customer_id: c.id.toString(), user_id: Common.currentUser.id, sample_code: sc}) 
                                .then(response => {
                                    if(response.data.status == 200) {  
                                        notification.success({message: "Ok!", description: response.data.message}); 
                                        setDataChanged(true);
                                    }else{
                                        notification.error({message: "Echec", description: response.data.message});
                                    }
                                }).catch(error => {
                                    notification.error({message: "Echec", description:"Une erreur est survenue"});
                                }).finally(() => {
                                    setDataChanged(true);
                                })
                        }
                    })
                 }else{
                    notification.error({message: "Echec", description: response.data.message});
                 }
            }).catch(error => {
                notification.error({message: "Echec", description:"Une erreur est survenue"});
            }).finally(() => {
                setIsSampleLoading(false); 
            })
    }
    const items = [
        {
            label: <b><Eyedropper size={24}/> PRELEVEMENTS</b>,
            key: 1, 
            children: 
                <>
                    <Table ref={tabl} striped bordered hover responsive>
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
                                {pendingCustomers.map(c =>
                                        <tr key={c.id}>  
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.candidate_code}</td> 
                                            <td>{c.name}</td>  
                                            <td>{c.job}</td>  
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td>      
                                            <td>{c.nationality}</td>   
                                            <td>  
                                                <Button type="link" loading={isSampleLoading} onClick={() => {handleSample(c)}}><Eyedropper size={22}/> <b> PRELEVER</b></Button>
                                            </td>  
                                        </tr> 
                                    )} 
                            </tbody>
                        </Table>
                        {isDataLoading==true && <Skeleton active={true}/>}   
                </>
        },   
        {
            label: <b><CardList size={24} /> RESULTATS</b>,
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
                                {doneCustomers.map(c =>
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
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowEditData(true)}}><PencilSquare size={22}/> <b> MODIFIER</b></Button>
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowDisplayData(true)}}><EyeFill size={22}/> <b> VOIR</b></Button>
                                                    <Button type="link" onClick={() => {handleValidateResult(c) ;}}><CheckCircleFill size={22}/> <b> VALIDER</b></Button>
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
            label: <b><CheckCircleFill size={24} /> RESULTATS VALIDES</b>,
            key: 4,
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
                                {validatedCustomers.map(c => 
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
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowEditData(true)}}><PencilSquare size={22}/> <b> MODIFIER</b></Button>
                                                    <Button type="link" onClick={() => {setCurrentCustomer(c); setShowDisplayData(true)}}><EyeFill size={22}/> <b> VOIR</b></Button>
                                                    <Button type="link" style={{color: '#E77E71'}} onClick={() => {handleInvalidateResult(c) ;}}><XCircleFill color="#E77E71"  size={22}/> <b> INVALIDER</b></Button>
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
        axios.post(`${Common.baseApiUrl}getlaboqueue`, { 
                    company_id: cid,
                    user_id: Common.currentUser.id,
                    limit: limit,
                    offset: offset,
                    keyword: keyword   
                })
        .then(response => {
            if(response.data.status == 200) { 
                setPendingCustomers([]); 
                setDoneCustomers([]);  
                setValidatedCustomers([]);
                response.data.customers.forEach(c => {
                    if(c.laboratory_result_id == null)  
                        setPendingCustomers(prev => [...prev, c]);
                    if(c.laboratory_result != null && c.laboratory_result.status == 0)
                        setDoneCustomers(prev => [...prev, c]);  
                    if(c.laboratory_result != null && c.laboratory_result.status == 1)
                        setValidatedCustomers(prev => [...prev, c]); 
                }) 
            } else {   
                notification.error({message: "Erreur"});   
            } 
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
                    setCompOptions([{value: 0, label: "Toutes"}]);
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
    }, [companyId, dataChanged, company, keyword, limit, offset])  
    return( 
        <>
            <Container>
                <Row>
                    <Col>
                        <Text mark><b>#DONNEE LABORATOIR_BIOCHIMIQUE</b></Text><br/><br/> 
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
                <Drawer 
                    open={showEditData}    
                    title=<b>ENTREZ LES DONNEES DU LABO</b> 
                    width="80%"   
                    onClose={() => {setShowEditData(false)}}
                    destroyOnClose>
                    <SaveLaboData candidat={currentCustomer} handler={() => {setDataChanged(true);}}/>
                </Drawer>
                <Drawer 
                open={showDisplayData}    
                title=<b>DETAILS QUESTIONNAIRE</b> 
                width="80%" 
                onClose={() => {setShowDisplayData(false)}}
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
                    <LaboratorySheet ref={ref} candidat={currentCustomer}/>  
                </Drawer> 
            </>
            }
        </> 
    );
}
export default Laboratoire;