import React, {useState, useEffect, useRef} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Tabs, message, Skeleton, Button,Typography, Space, Select,Drawer, Descriptions, Input, Dropdown, Form, Modal, notification, DatePicker, Alert, Tag} from 'antd';
import {Table} from 'react-bootstrap';
import { DownOutlined} from '@ant-design/icons';
import {PencilSquare, HourglassSplit, HourglassBottom, BoxArrowUpRight, EyeFill, Upload, ListCheck, PieChartFill, CheckSquareFill,PrinterFill, SendCheckFill, ForwardFill, SendCheck, CheckCircleFill, ClockHistory, ArrowLeftSquareFill} from "react-bootstrap-icons";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf'; 
import Common from "../components/includes/Common"; 
import Moment from "react-moment";  
import AddConclusion from "../components/forms/AddConclusion";
import Certificate from "../components/Certificate";
import ReactToPrint, { PrintContextConsumer} from 'react-to-print';  
import EditConclusion from "../components/forms/EditConclusion"; 
import MedicalReport from "../components/MedicalReport";
import CompleteRecord from "../components/CompleteRecord";
import SendList from "../components/SendList";
import SendReport from "../components/SendReport";
import RefDocument from "../components/RefDocument";
import CertificateOld from "../components/CertificateOld";
import RecordHistory from "../components/RecordHistory";

const {RangePicker} = DatePicker;
const { Text, Link } = Typography;
const {confirm} = Modal;
  
const Conclusion = () => {
    const [isDataLoading, setIsDataLoading] = useState(true); 
    const [compList, setCompList] = useState([]); 
    const [compOptions, setCompOptions] = useState([{value: 0, label: "TOUTES"}]);
    const [companyId, setCompanyId] = useState(null);  
    const [company, setCompany] = useState(null);
    const [customers, setCustomers] = useState([]);
    const [currentCustomer, setCurrentCustomer] = useState(null);
    const [showAddConclusion, setShowAddConclusion] = useState(false);
    const [showCertificate, setShowCertificate] = useState(false); 
    const [showEditConclusion, setShowEditConclusion] = useState(false);
    const [dataChanged, setDataChanged] = useState(false);  
    const [showEditData, setShowEditData] = useState(false);
    const [showDisplayData ,setShowDisplayData] = useState(false);
    const [showUpload, setShowUpload] = useState(false);
    const [file, setFile] = useState([]);    
    const [showMreport, setShowMreport] = useState(false);
    const [fileErrorMessage , setFileErrorMessage] = useState("");
    const [isFileFormProcessing, setIsFileFormProcessing] = useState(false);
    const [conclusionLoading, setConclusionLoading] = useState(false);
    const [lateRecords, setLateRecords] = useState([]);
    const [showLateFiles, setShowLateFiles] = useState(false);
    const [mailSendLoading, setMailSendLoading] = useState(false);
    const [printLoading, setPrintLoading] = useState(false);
    const [validateLoading, setValidateLoading] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [showRefReport, setShowRefReport] = useState(false);
    const [showVisitHistory, setShowVisitHistory] = useState(false);

    const [form] = Form.useForm();
    const ref = useRef();

    const [limit, setLimit] = useState(20); 
    const [offset, setOffset] = useState(0); 
    const [keyword, setKeyword] = useState("0");
    const [showSign, setShowSign] = useState(false);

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

      const handleSendDocument = (c) => {
        setMailSendLoading(true);
        confirm({
            title: <b style={{color: "#733F35"}}>Confirmez-vous ? </b>,
            content: <b>L'envoie du document au mail {c.company.email} ?</b>,
            onOk() {                
                shareCert(c);
            },
            onCancel() {
                setMailSendLoading(false);
            }
        })
      }  
    const shareCert = async (c) => {
                let fd = new FormData();  
                //fd.append("cert_file", out); 
                fd.append("customer_id", c.id.toString()); 
                fd.append("user_id", Common.currentUser.id); 
                axios.post(Common.baseApiUrl+"sharecertificate", fd)
                    .then(response => {
                        if(response.data.status == 200){
                            notification.success({message: "Ok!", description: response.data.message});
                        }else{
                            notification.error({message: "Erreur !", description: response.data.message});
                        } 
                    }).catch(error => {  
                        notification.error({message: "Erreur !", description: "Une erreur est survenue "+error.toString()});
                    }).finally(() => { 
                        setMailSendLoading(false); 
                    });
    }
    const savePdf = async (c) => {
        const element = ref.current;
        const canvas = await html2canvas(element);
        const data = canvas.toDataURL('image/png');
    
        const pdf = new jsPDF();
        const imgProperties = pdf.getImageProperties(data);
        const pdfWidth = pdf.internal.pageSize.getWidth(); 
        const pdfHeight = (imgProperties.height * pdfWidth) / imgProperties.width;
    
        pdf.addImage(data, 'PNG', 0, 0, pdfWidth, pdfHeight, '', 'FAST');   
        //pdf.save("CERT");
        //return;
        let out = pdf.output('datauristring');
        let fd = new FormData();   
        fd.append("cert_file", out); 
        fd.append("customer_id", c.id.toString()); 
        fd.append("user_id", Common.currentUser.id); 

        axios.post(Common.baseApiUrl+"savecertificate", fd)
            .then(response => {
                if(response.data.status == 200){
                    notification.success({message: "Ok!", description: response.data.message});
                }else{
                    notification.error({message: "Erreur !", description: response.data.message});
                }
            }).catch(error => {  
                notification.error({message: "Erreur !", description: "Une erreur est survenue "+error.toString()});
            }).finally(() => { 
                setMailSendLoading(false); 
            });
}
const saveCertificate = async (c) => {
    setUploading(true);
    const element = ref.current;
                const canvas = await html2canvas(element); 
                const data = canvas.toDataURL('image/png');
            
                const pdf = new jsPDF();
                const imgProperties = pdf.getImageProperties(data);
                const pdfWidth = pdf.internal.pageSize.getWidth();  
                const pdfHeight = (imgProperties.height * pdfWidth) / imgProperties.width;
                pdf.addImage(data, 'PNG', 0, 0, pdfWidth, pdfHeight, '', 'FAST');   
                let out = pdf.output('datauristring');

                let fd = new FormData();    
                fd.append("cert_file", out);  
                fd.append("customer_id", c.id.toString()); 
                fd.append("user_id", Common.currentUser.id); 
                axios.post(Common.baseApiUrl+"savecertificate", fd)
                    .then(response => {
                        if(response.data.status == 200){
                             notification.success({message: "Ok!", description: response.data.message}); 
                             setDataChanged(true);
                        }else{
                            notification.error({message: "Erreur !", description: response.data.message}); 
                        }
                    }).catch(error => {   
                        notification.error({message: "Erreur !", description: "Une erreur est survenue "+error.toString()});
                    }).finally(() => { 
                        setIsDataLoading(false);  
                        setUploading(false);
                    });
}
    const handleKewordChange = (v) => {  
        setKeyword(v.target.value); 
   }
   const handleMore = () => {
       setLimit(prev => prev + 20); 
   } 
   const handleValidate = (c) => {
        setValidateLoading(true);
        setCurrentCustomer(c);
        confirm({
            title: <p>Confirmez-vous ?</p>,
            content: <p style={{color: '#9C6A5C'}}>La fermeture la validation du dossier {c.candidate_code} pour le patient {c.name}</p>,
            onOk() {
                axios.post(Common.baseApiUrl+"terminateprocess", {user_id: Common.currentUser.id, customer_id: c.id})
                    .then(response => { 
                        if(response.data.status == 200) {
                            setDataChanged(true);  
                            setShowCertificate(false);  
                            notification.success({
                                message: "Ok!",   
                                description: "Dossier validé avec succès",
                            });
                        }else{
                            notification.error({
                                message: "Erreur!",
                                description: response.data.message,
                            });
                        }
                    }).catch(error => {
                        notification.error({  
                            message: "Erreur !",
                            description: "Une erreur est survenue "+error.toString(),
                        });
                    }).finally(() => {
                        setValidateLoading(false);
                    })
            } 
        })
   }
   const handleForward = (c) => {
    setCurrentCustomer(c);
    confirm({
        title: <p>Confirmez-vous ?</p>,
        content: <p style={{color: '#9C6A5C'}}>Referer le dossier {c.candidate_code} pour le patient {c.name}</p>,
        onOk() {
            axios.post(Common.baseApiUrl+"forwardprocess", {user_id: Common.currentUser.id, customer_id: c.id})
                .then(response => {
                    if(response.data.status == 200) {
                        setDataChanged(true);  
                        notification.success({
                        message: "Ok!",
                        description: "Dossier validé avec succès",
                    });
                    }else{ 
                        notification.error({
                            message: "Erreur !",
                            description: response.data.message,
                        });
                    }
                }).catch(error => {
                    notification.error({
                        message: "Erreur !",
                        description: "Une erreur est survenue "+error.toString(),
                    });
                }).finally(() => {
                    
                })
        } 
        })
    }
    const handleReturn = (c) => {
        setCurrentCustomer(c);
        confirm({
            title: <p>Confirmez-vous ?</p>,
            content: <p style={{color: '#9C6A5C'}}>La reouverture du dossier {c.candidate_code} pour le patient {c.name}</p>,
            onOk() {
                axios.post(Common.baseApiUrl+"unterminateprocess", {user_id: Common.currentUser.id, customer_id: c.id})
                    .then(response => {
                        if(response.data.status == 200) { 
                            setDataChanged(true);   
                        notification.success({ 
                            message: "Ok!",
                            description: "Reouvert avec succès",
                        });
                        }else{ 
                            notification.error({
                                message: "Erreur !",
                                description: response.data.message,
                            });
                        }
                    }).catch(error => {
                        notification.error({
                            message: "Erreur !",
                            description: "Une erreur est survenue "+error.toString(),
                        });
                    }).finally(() => {
                        
                    })
            } 
        })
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
            label: <b><HourglassSplit size={21}/> EN ATTENTE</b>, 
            key: 1, 
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr> 
                                <th>Date V.</th>
                                <th>CODE</th>
                                <th>TYPE</th> 
                                <th>NOM</th>
                                <th>SOCIETE</th> 
                                <th>AGENT</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody> 
                                {customers.filter(c => c.conclusion == null).map(c =>
                                        <tr key={c.id}>  
                                            <td>
                                                <Moment date={c.created_at} format="DD/MM/YYYY"/>
                                            </td>
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.candidate_code}</td> 
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.category!="0" && c.category}</td>  
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.name}</td>   
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.company.label}</td> 
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.user && c.user.firstname+" "+c.user.lastname}</td> 
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                <Space direction="horizontal"> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowDisplayData(true)}}><b>RECAP.</b></Button>
                                                    <Button type="primary" onClick={() => {setCurrentCustomer(c) ; setShowAddConclusion(true)}}><b>CONCLURE</b></Button> 
                                                    <Button icon={<ClockHistory/>} type="primary" onClick={() => {setCurrentCustomer(c) ; setShowVisitHistory(true)}}><b>Hist. Visites</b></Button> 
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
            label: <b><CheckCircleFill size={21}/> TRAITES</b>,
            key: 2,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr> 
                                <th>A/I</th>
                                <th>DATE V.</th>
                                <th>CODE</th> 
                                <th>NOM</th>
                                <th>SOCIETE</th>
                                <th>AGENT</th>
                                <th>ACTION</th>
                                </tr> 
                            </thead>
                            <tbody>
                                {customers.filter(c => c.conclusion != null && c.status == 0).map(c =>
                                        <tr key={c.id} style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>  
                                            <td >
                                                {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div>A</div>
                                                        :
                                                        <div>I</div>
                                                }
                                            </td>  
                                            <td>
                                                <Moment date={c.created_at} format="DD/MM/YYYY"/>
                                            </td> 
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.candidate_code}</td>  
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.name}</td>   
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.company.label}</td> 
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.user && c.user.firstname+" "+c.user.lastname}</td> 
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                <Space direction="horizontal">
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowDisplayData(true)}}><b>RECAP.</b></Button>
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowCertificate(true)}}><b>CERTIF.</b></Button>  
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowMreport(true)}}><b>R. MEDICAL</b></Button> 
                                                    <Button type="primary" size="middle" disabled={(Common.currentUser.role!=31 && Common.currentUser.role !=901)} onClick={() => {handleValidate(c)}} style={{background: "#67A275"}}><b><CheckCircleFill size={22}/></b></Button> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowEditConclusion(true)}}><b><PencilSquare size={22}/></b></Button> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowDisplayData(true)}}><b><EyeFill size={22}/></b></Button> 
                                                    <Button icon={<ClockHistory/>} type="primary" onClick={() => {setCurrentCustomer(c) ; setShowVisitHistory(true)}}><b>Hist. Visites</b></Button>  
                                                    {/*<Button type="primary" size="middle" disabled={(Common.currentUser.role!=31 && Common.currentUser.role !=901)} onClick={() => {handleForward(c)}} style={{background: "#85605C"}}><b><ForwardFill size={22}/></b></Button> */}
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
            label: <b><SendCheck size={24}/> DOS.VALIDES</b>, 
            key: 3,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead> 
                                <tr> 
                                <th></th>
                                <th>DATE V.</th>
                                <th>A/I</th>
                                <th>CODE</th> 
                                <th>NOM</th>
                                <th>SOCIETE</th>
                                <th>AGENT</th>
                                <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.conclusion != null && c.status == 1).map(c => 
                                        <tr key={c.id}>  
                                            <td>
                                                {(c.conclusion.file != null ?
                                                    <div style={{padding:"5px", width: "5px", borderRadius: "5px", background: "#963F35"}}></div>
                                                    :
                                                    <div style={{padding:"5px", width: "5px", borderRadius: "5px", background: "#359695"}}></div>
                                                )}
                                            </td>
                                            <td>
                                                <Moment date={c.created_at} format="DD/MM/YYYY"/>
                                            </td>
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div>A</div> 
                                                        : 
                                                        <div>I</div>    
                                                }   
                                            </td>    
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.candidate_code}</td>  
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.name}</td>   
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                <Dropdown menu={{items : [
                                                        {
                                                            label: <span>{"RH : "+c.company.email}</span>,
                                                            key: "m1",
                                                        },
                                                        {
                                                            label: <span>{"Facturation :"+ c.company.email_1}</span>,
                                                            key: "m2",
                                                        },
                                                        {
                                                            label: <span>{"Commercial :"+ c.company.email_2}</span> ,
                                                            key: "m3",  
                                                        }  
                                                    ]}}>
                                                    <a onClick={e => e.preventDefault()}>
                                                        <Space>{c.company.label} <DownOutlined /></Space>
                                                    </a>   
                                                </Dropdown>
                                            </td>
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.user && c.user.firstname+" "+c.user.lastname}</td> 
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                <Space direction="horizontal"> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowDisplayData(true)}}><b>RECAP.</b></Button>
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowCertificate(true)}}><b>CERTIFICAT</b></Button> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowMreport(true)}}><b>R. MEDICAL</b></Button> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowDisplayData(true)}}><b><EyeFill size={24}/></b></Button> 
                                                    <Button type="primary" size="middle" disabled={(Common.currentUser.role!=31 && Common.currentUser.role !=901)} onClick={() => {handleReturn(c)}} style={{background: "#E19E52"}}><b><ArrowLeftSquareFill size={22}/></b></Button> 
                                                    <Button icon={<ClockHistory/>} type="primary" onClick={() => {setCurrentCustomer(c) ; setShowVisitHistory(true)}}><b>Hist. Visites</b></Button> 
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
            label: <b><ForwardFill size={24}/> REFERENCES</b>,
            key: 4,
            children: 
                    <>
                        <Table striped bordered hover responsive>
                            <thead>
                                <tr> 
                                    <th>DATE V.</th>
                                    <th>A/I</th>
                                    <th>CODE</th> 
                                    <th>NOM</th>
                                    <th>SOCIETE</th>
                                    <th>AGENT</th>
                                    <th>ACTION</th>
                                </tr>
                            </thead>
                            <tbody>
                                {customers.filter(c => c.conclusion != null && c.status == 2).map(c => 
                                        <tr key={c.id}>  
                                            <td>
                                                <Moment date={c.created_at} format="DD/MM/YYYY"/>
                                            </td> 
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div>A</div>
                                                        :  
                                                        <div>I</div>
                                                }
                                            </td>   
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.candidate_code}</td>  
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.name}</td>   
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                <Dropdown menu={{items : [
                                                        {
                                                            label: <span>{"RH : "+c.company.email}</span>,
                                                            key: "mr1",
                                                        },
                                                        {
                                                            label: <span>{"Facturation :"+ c.company.email_1}</span>,
                                                            key: "mr2", 
                                                        },
                                                        {
                                                            label: <span>{"Commercial :"+ c.company.email_2}</span> ,
                                                            key: "mr3",   
                                                        }  
                                                    ]}}>
                                                    <a onClick={e => e.preventDefault()}>
                                                        <Space>{c.company.label} <DownOutlined /></Space>
                                                    </a>   
                                                </Dropdown>
                                            </td>
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>{c.user && c.user.firstname+" "+c.user.lastname}</td> 
                                            <td style={{color: (c.nationality.toLowerCase().indexOf("guin") > -1 && c.nationality.split(" ").length == 1) ? '#000000' : '#965435'}}>
                                                <Space direction="horizontal">
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowDisplayData(true)}}><b>RECAP.</b></Button>
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowMreport(true)}}><b>R. MEDICAL</b></Button> 
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowEditConclusion(true)}}><b><PencilSquare size={24}/></b></Button>
                                                    <Button type="primary" size="small" onClick={() => {setCurrentCustomer(c) ; setShowRefReport(true)}}><b><EyeFill size={24}/></b></Button>  
                                                    {/*<Button type="primary" size="middle" disabled={(Common.currentUser.role!=31 && Common.currentUser.role !=901)} onClick={() => {handleReturn(c)}} style={{background: "#E19E52"}}><b><ArrowLeftSquareFill size={22}/></b></Button> */}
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
            key: 5,
            label: <b><ListCheck size={22}/> LISTE D'ENVOIE</b>,
            children:
                <>
                    <SendList/>
                </>
        },
        {
            key: 6,
            label: <b><PieChartFill size={22}/> RAPPORT D'ENVOIE</b>,
            children:
                <>
                    <SendReport companies={compOptions}/>
                </>
        }
    ]
    const loadData = (cid) => {
        setIsDataLoading(true);
        setDataChanged(false);
        if(cid==null) 
            return;   
        axios.post(`${Common.baseApiUrl}getconclusioncustomers`, { 
            company_id: cid,
            user_id: Common.currentUser.id,  
            limit: limit, 
            offset: offset, 
            keyword: keyword   
        }).then(response => {  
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
        axios.get(Common.baseApiUrl+"getlaterecords/"+Common.currentUser.id)
            .then(response => {
                if(response.data.status == 200) {
                    setLateRecords(response.data.records);
                }
            }).catch(error => {
                
            });
    },[]); 
    useEffect(() => { 
        loadData(companyId);  
    }, [companyId, dataChanged, limit, keyword, offset]) 
    return( 
        <>
            <Container>
                <Row>
                    <Col>
                        <Text mark><b>#CONCLUSION DU MEDECIN</b></Text><br/><br/> 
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
                                    <Form.Item>
                                        <Alert
                                            banner 
                                            type="error" 
                                            message={<b>Dossiers en retard {lateRecords.length} ... </b>}
                                            action={ 
                                                <Button size="small" onClick={() => {setShowLateFiles(true)}} type="text"> <b> PARCOURIR</b></Button>
                                            }
                                                />
                                    </Form.Item>
                                </Space> 
                            </Form>      
                        <Tabs destroyInactiveTabPane={true} items={items} animated={true} defaultActiveKey={1}/>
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
                    open={showAddConclusion}    
                    title=<b>CONCLUSION</b> 
                    width="90%"  
                    centered
                    onClose={() => {setShowAddConclusion(false)}} 
                    destroyOnClose>    
                    <AddConclusion candidat={currentCustomer} handler={() => {setDataChanged(true); setShowAddConclusion(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                </Drawer>
                <Drawer 
                    open={showDisplayData}    
                    title=<b>DOSSIER DU CANDIDAT {(currentCustomer.link!=null && currentCustomer.link.length > 4) && 
                                                    <Tag icon={<BoxArrowUpRight/>}><a href={currentCustomer.link} target="_blank">dossier externe</a></Tag>}</b> 
                    width="90%"
                    centered     
                    onClose={() => {setShowDisplayData(false)}} 
                    destroyOnClose>    
                    <CompleteRecord candidat={currentCustomer} handler={() => {setDataChanged(true); setShowAddConclusion(false); notification.success({message: "Ok!" , description: "Les donnés ont été sauvegardées"})}}/>
                </Drawer>
                <Drawer   
                open={showCertificate}    
                title=<b>CERTIFICAT D'APTITUDE</b> 
                width="90%"  
                onClose={() => {setShowCertificate(false); setMailSendLoading(false)}}
                extra={[
                    <ReactToPrint content={() => ref.current}> 
                    <PrintContextConsumer> 
                        {({ handlePrint }) => (  
                            <Button loading={printLoading} type="primary" onClick={handlePrint}><b><PrinterFill size={18}/> IMPRIMER</b></Button>
                            )}
                        </PrintContextConsumer>      
                    </ReactToPrint>, 
                    <Button type="primary" size="middle" loading={uploading} disabled={((Common.currentUser.role!=31 && Common.currentUser.role !=901))} onClick={() => {saveCertificate(currentCustomer)}} style={{background: "#A25959", marginLeft: "10px"}}><b><Upload size={22}/></b></Button>
                    ,
                    <Button disabled={currentCustomer.status != 1} loading={mailSendLoading} type="primary" style={{background: "#45736A", marginLeft: "10px"}} onClick={() => {handleSendDocument(currentCustomer)}}><b><SendCheckFill size={18}/>ENVOYER</b></Button> ,
                ]}  
                destroyOnClose>   
                    {currentCustomer.conclusion && currentCustomer.conclusion.last_send_at != null && <Tag color="#2B6864">Dernière envoie le <Moment format="DD/MM/YYYY H:mm" date={currentCustomer.conclusion.last_send_at}/></Tag>}
                    <br/>
                    <Certificate showSign={showSign} ref={ref} id="cert-content" candidat={currentCustomer}/>
                    {/*currentCustomer.company_id != 151 ?     
                        <Certificate showSign={showSign} ref={ref} id="cert-content" candidat={currentCustomer}/> 
                        :
                        <CertificateOld showSign={showSign} ref={ref} id="cert-content" candidat={currentCustomer}/>
                    */}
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
                            <Button type="primary" onClick={handlePrint}><b><PrinterFill size={18}/> IMPRIMER</b></Button>
                            )}  
                        </PrintContextConsumer>  
                    </ReactToPrint>,
                    <Button type="primary" style={{background: "#45736A", marginLeft: "10px"}} onClick={null}><b><SendCheckFill size={18}/>ENVOYER</b></Button> , 
                ]} 
                destroyOnClose>
                    <MedicalReport ref={ref} candidat={currentCustomer}/>   
                </Drawer>
                <Drawer 
                open={showRefReport}     
                title=<b>FICHE REFERENCES</b>  
                width="80%"  
                onClose={() => {setShowRefReport(false)}}
                extra={[
                    <ReactToPrint content={() => ref.current}> 
                    <PrintContextConsumer> 
                        {({ handlePrint }) => (  
                            <Button type="primary" onClick={handlePrint}><b><PrinterFill size={18}/> IMPRIMER</b></Button>
                            )} 
                        </PrintContextConsumer>  
                    </ReactToPrint>,
                ]}
                destroyOnClose>
                    <RefDocument ref={ref} candidat={currentCustomer}/>   
                </Drawer>
                <Drawer 
                    open={showEditConclusion}    
                    title=<b>MODIFIER LA CONCLUSION</b>  
                    width="80%" 
                    onClose={() => {setShowEditConclusion(false)}}
                    destroyOnClose>
                    <EditConclusion candidat={currentCustomer} handler={() => {setDataChanged(true); setShowEditConclusion(false); notification.success({message: "Ok!", description: "Modifications enregistrées"})}}/>
                </Drawer> 
                <Drawer 
                    open={showVisitHistory}    
                    title=<b>HISTORIQUE VISITES</b>  
                    width="80%" 
                    onClose={() => {setShowVisitHistory(false)}}
                    destroyOnClose>
                        <RecordHistory candidate={currentCustomer}/> 
                </Drawer> 
                <Drawer
                title={<b>DOSSIERS DE PLUS DE 6 JOURS AVEC CERTIFICATS INTROUVABLES</b>}
                width="90%"
                destroyOnClose
                open={showLateFiles}
                onClose={() => {setShowLateFiles(false)}}>
                    <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>Date</th> 
                                    <th>CODE</th>    
                                    <th>NOM</th>
                                    <th>POSTE</th>
                                    <th>CONTACT</th> 
                                    <th>SOCIETE</th>   
                                </tr> 
                            </thead> 
                            <tbody>
                                {lateRecords.map(c => 
                                        <tr key={c.id}>
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.name}</td> 
                                            <td>{c.job}</td>
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td> 
                                        </tr>      
                                    )}
                            </tbody>
                        </Table> 
                </Drawer>   
            </>
            }
            <Drawer
                title={<b>DOSSIERS DE PLUS DE 6 JOURS AVEC CERTIFICATS INTROUVABLES</b>}
                width="90%"
                destroyOnClose
                open={showLateFiles}
                onClose={() => {setShowLateFiles(false)}}>
                    <Table striped bordered hover responsive>
                            <thead>
                                <tr>
                                    <th>Date</th> 
                                    <th>CODE</th>    
                                    <th>NOM</th>
                                    <th>POSTE</th>
                                    <th>CONTACT</th> 
                                    <th>SOCIETE</th>   
                                </tr> 
                            </thead> 
                            <tbody>
                                {lateRecords.map(c => 
                                        <tr key={c.id}>
                                            <td><b><Moment date={c.created_at} format="DD/MM/YYYY"/></b></td>
                                            <td>{c.candidate_code}</td>
                                            <td>{c.name}</td> 
                                            <td>{c.job}</td>
                                            <td>{c.mobile_first}</td>
                                            <td>{c.company.label}</td> 
                                        </tr>      
                                    )}
                            </tbody>
                        </Table> 
                </Drawer>   
        </> 
    );
}
export default Conclusion;