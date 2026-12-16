import React, {useState, useEffect, forwardRef} from "react";
import {Container} from "react-bootstrap";
import {Image, Row, Col, Alert, Space, Table} from "antd";
import {GeoAltFill, TelephoneFill, Globe, Bank2, EnvelopeAtFill} from "react-bootstrap-icons";
import { NumberToLetter } from 'convertir-nombre-lettre';
import Moment from "react-moment";

const BillConfirm = forwardRef(({candidates = [], company, from, to, setAmount, setCurCompany, handler}, ref) => {
    
    const [a1Array, setA1Array] = useState([]); 
    const [a2Array, setA2Array] = useState([]);
    const [b1Array, setB1Array] = useState([]);
    const [b2Array, setB2Array] = useState([]);
    const [b3Array, setB3Array] = useState([]);
    const [b4Array, setB4Array] = useState([]);
    const [b5Array, setB5Array] = useState([]);
 
    const [arData, setArData] = useState([]);

    const [peArray, setPeArray] = useState([]);
    const [vaArray, setVaArray] = useState([]);  
    const [dayArray, setDayArray] = useState([]); 
    const [ptArray, setPtArray] = useState([]); 
    const [woVaccinArray, setWoVaccinArray] = useState([]);
    const [woRadioArray, setWeRadioArray] = useState([]);
    const [woSpiroArray, setWoSpiroArray ] = useState([]);
    const [woEcgArray, setWoEcgArray] = useState([]);
    const [woAsatArray, setWoAsatArray] = useState([]);
    const [woCreatinineArray, setWoCreatinineArray] = useState([]);

    const [totalAmount, setTotalAmount] = useState(0);


    const cols = [
        {
            title: "Désignation",
            dataIndex: "label",
            render : (text) => <span>{text}</span>,
            key: "label",  
        },
        {
            title: "Qte",
            dataIndex: "quantity",
            render : (text) => <span>{text}</span>,
            key: "quantity",  
        },
        {
            title: "Montant",
            dataIndex: "amount", 
            render : (text) => <span>{text}</span>,
            key: "amount",  
        },
    ];

    const itemsPrice = {
        physical_exam : 160000,
        parasitology : 25000,
        coproculture : 350000,
        urine: 160000,
        nfs: 100000,
        glycemia: 20000,
        drug_test: 300000,
        hba1c: 300000,
        visio_test: 100000,
        audio_test: 150000,
        spiro: 150000,
        crp: 50000,
        cholesterol: 150000,
        triglyceride: 50000,
        vs: 60000,
        aghbs: 25000,
        radio: 130000,
        ecg: 120000,
        tb: 20000,
        asat: 80000,
        uree_creatine: 50000,
        creatine: 50000,
        yellow_fever: 120000,
        polio: 100000,
        typhoid: 120000,
        hepatite_a: 900000,
        hepatite_b: 750000,
    };
    const priceScheme = [
        {
            category: "an",
            price: 2350000,
        }, 
        {
            category: "pe",
            price: 2350000,
        }, 
        {
            category: "day",
            price: 500000,
        }, 
        {
            category: "wp",
            price: 500000,
        },
        {
            category: "A1",
            price: 640000, 
        },
        {
            category: "A2",
            price: 540000,
        },
        {
            category: "B1",
            price: 1185000,
        },
        {
            category: "B2",
            price: 1295000,
        },
        {
            category: "B3",
            price: 695000,
        },
        {
            category: "B4",
            price: 3105000,
        }, 
        {
            category: "B5",
            price: 2530000,
        }
    ];
    
    useEffect(() => {
        let ta = 0;
        setCurCompany(company);
        candidates.forEach(c => { 
            /*if(c.medecine_questions != null && c.medecine_questions != 'undefined') {

            }
            if(c.laboratory_result && c.laboratory_result.parasitology != null && c.laboratory_result.parasitology != 'undefined') {

            }
            if(c.laboratory_result && c.laboratory_result.urine != null && c.laboratory_result.urine != 'undefined') {

            }
            if(c.laboratory_result && c.laboratory_result.drug_test != null && c.laboratory_result.drug_test != 'undefined') {

            }
            if(c.laboratory_result && c.laboratory_result.drug_test != null && c.laboratory_result.drug_test != 'undefined') {

            }
            if(c.laboratory_result && c.laboratory_result.hemato != null && c.laboratory_result.hemato != 'undefined' && c.laboratory_result.hemato.crp != null) {
                
            }
            if(c.laboratory_result && c.laboratory_result.hemato != null && c.laboratory_result.hemato != 'undefined') {
                
            }
            if(c.laboratory_result && c.laboratory_result.biochimie != null && c.laboratory_result.biochimie.glycemie != 'undefined' && c.laboratory_result.biochimie.glycemie != null) {
                
            }
            if(c.laboratory_result && c.laboratory_result.biochimie != null && c.laboratory_result.biochimie.glycemie != 'undefined' && c.laboratory_result.biochimie.glycemie != null) {
                
            }
            if(c.laboratory_result && c.laboratory_result.hemato != null && c.laboratory_result.hemato != 'undefined' && c.laboratory_result.hemato.hba1c != null) {
                
            }
            if(c.visio_test != null && c.visio_test != 'undefined') {
                 
            }
            if(c.spirometrie  != null && c.spirometrie  != 'undefined') {

            }
            if(c.laboratory_result && c.laboratory_result.biochimie != null && c.laboratory_result.biochimie != 'undefined' && c.laboratory_result.biochimie.cholesterol_t != null) {
                
            }
            if(c.laboratory_result && c.laboratory_result.serology != null && c.laboratory_result.serology != 'undefined' && c.laboratory_result.serology.aghbs != null) {
                
            }
            if(c.im_result && c.im_result != null && c.im_result != 'undefined') {
                
            }
            if(c.ecg && c.ecg != null && c.ecg != 'undefined') {
                
            }
            if(c.laboratory_result && c.laboratory_result.biochimie != null && c.laboratory_result.biochimie != 'undefined' && c.laboratory_result.biochimie.uree != null) {
                
            }
            if(c.laboratory_result && c.laboratory_result.biochimie != null && c.laboratory_result.biochimie != 'undefined' && c.laboratory_result.biochimie.creatinemie != null) {
                
            }
            if(c.vaccin_process && c.vaccin_process != null && c.vaccin_process != 'undefined' && c.vaccin_process.first_dose_yf != null) {
                
            }
            if(c.vaccin_process && c.vaccin_process != null && c.vaccin_process != 'undefined' && c.vaccin_process.first_dose_bvac != null) {
                
            }
            if(c.vaccin_process && c.vaccin_process != null && c.vaccin_process != 'undefined' && c.vaccin_process.first_dose_typhoid != null) {
                
            } */
            if(c.category == "0") {
                if(c.reason == "0") { 
                    ta += priceScheme.filter(s => s.category == "an")[0].price ;
                    setVaArray(prev => [...prev, {candidate: c, amount: ta}]);
                    return;
                }
                if(c.reason == "1") {
                    setPeArray(prev => [...prev, c]);
                    ta += priceScheme.filter(s => s.category == "pe")[0].price;
                    return;
                } 
                if(c.reason == "2") { 
                    setDayArray(prev => [...prev, c]);
                    ta += priceScheme.filter(s => s.category == "day")[0].price;
                    return; 
                }
                if(c.reason == "3") { 
                    setPtArray(prev => [...prev, c]);
                    ta += priceScheme.filter(s => s.category == "wp")[0].price; 
                    return;
                }
            }
            if(c.category == "A1") {
                setA1Array(prev => [...prev, c]);
                ta += priceScheme.filter(s => s.category == "A1")[0].price; 
                return;
            } 
            if(c.category == "A2") {
                setA2Array(prev => [...prev, c]);
                ta += priceScheme.filter(s => s.category == "A2")[0].price; 
                return;
            }
            if(c.category == "B1") {
                setB1Array(prev => [...prev, c]);
                ta += priceScheme.filter(s => s.category == "B1")[0].price;
                return;
            }
            if(c.category == "B2") {
                setB2Array(prev => [...prev, c]);
                ta += priceScheme.filter(s => s.category == "B2")[0].price; 
                return;
            }
            if(c.category == "B3") {
                setB3Array(prev => [...prev, c]);
                ta += priceScheme.filter(s => s.category == "B3")[0].price ;
                return;
            }
            if(c.category == "B4") {
                setB4Array(prev => [...prev, c]);
                ta += priceScheme.filter(s => s.category == "B4")[0].price; 
                return;
            }
            if(c.category == "B5") {
                setB5Array(prev => [...prev, c]);
                ta += priceScheme.filter(s => s.category == "B5")[0].price;
                return;
            }
        }); 
        setTotalAmount(ta); 
        setAmount(ta); 
    }, []) 
    useEffect(() => {
        if(vaArray.length > 0) {
            alert("va");
            setArData(prev => [...prev, {
                label: "Visites médicales annuelles",
                quantity: vaArray.length.toLocaleString("Fr"),
                amount: (priceScheme.filter(s => s.category == "an")[0].price*vaArray.length).toLocaleString("Fr")
            }]);
        } 
        if(peArray.length > 0) {
            alert("pe"); 
            setArData(prev => [...prev, {
                label: "Visites médicales de pre-ambauche",
                quantity: peArray.length.toLocaleString("fr"),
                amount: (priceScheme.filter(s => s.category == "pe")[0].price*peArray.length).toLocaleString("Fr"),
            }]);
        }
        if(dayArray.length > 0) {
            alert("day");
            setArData(prev => [...prev, {
                label: "Visites médicales de travailleurs journaliers",
                quantity: dayArray.length.toLocaleString("Fr"),
                amount: (priceScheme.filter(s => s.category == "day")[0].price*dayArray.length).toLocaleString("Fr")
            }]);
        } 
        if(ptArray.length > 0) {
            alert("wp");
            setArData(prev => [...prev, {
                label: "Visites médicales permis de travail",
                quantity: ptArray.length.toLocaleString("Fr"),
                amount: (priceScheme.filter(s => s.category == "wp")[0].price*ptArray.length).toLocaleString("Fr")
            }]);
        }
        if(a1Array.length > 0) {
            alert("a1");
            setArData(prev => [...prev, {
                label: "Visites médicales type A1",
                quantity: a1Array.length.toLocaleString("Fr"),
                amount: (priceScheme.filter(s => s.category == "A1")[0].price*a1Array.length).toLocaleString("Fr")
            }]);
        }
        if(a2Array.length > 0) {
            alert("a2");
            setArData(prev => [...prev, {
                label: "Visites médicales type A2",
                quantity: a2Array.length.toLocaleString("Fr"),
                amount: (priceScheme.filter(s => s.category == "A2")[0].price*a2Array.length).toLocaleString("Fr")
            }]);
        }
        if(b1Array.length > 0) {
            alert("b1");
            setArData(prev => [...prev, {
                label: "Visites médicales type B1",
                quantity: b1Array.length.toLocaleString("Fr"),
                amount: (priceScheme.filter(s => s.category == "B1")[0].price*b1Array.length).toLocaleString("Fr")
            }]);
        }
        if(b2Array.length > 0) {
            alert("b2");
            setArData(prev => [...prev, {
                label: "Visites médicales type B2",
                quantity: b2Array.length.toLocaleString("Fr"),
                amount: (priceScheme.filter(s => s.category == "B2")[0].price*b2Array.length).toLocaleString("Fr")
            }]);
        }
        if(b3Array.length > 0) { 
            alert("b3");
            setArData(prev => [...prev, {
                label: "Visites médicales type B3",
                quantity: b3Array.length.toLocaleString("Fr"),
                amount: (priceScheme.filter(s => s.category == "B3")[0].price*b3Array.length).toLocaleString("Fr")
            }]);
        }
        if(b4Array.length > 0) {
            alert("b4");
            setArData(prev => [...prev, {
                label: "Visites médicales type B4",
                quantity: b4Array.length.toLocaleString("Fr"),
                amount: (priceScheme.filter(s => s.category == "B4")[0].price*b4Array.length).toLocaleString("Fr")
            }]);
        }
    }, [])
    return(
        <div ref={ref} id="printable">
            <Container>
                <Row> 
                    <Col lg={{span:9, offset: 15}}>
                        <div style={{background: "#FFF", borderRadius: "5px", padding: "22px", border: "2px dashed #A9675C"}}>
                            <Image preview={false} src="/drawables/mvl.png" width="190px"/>
                            <br/><br/>
                            <p><b><GeoAltFill size={17}/> </b> Conakry, Kipé - Kaporo, Rep. Guinée<br/><TelephoneFill size={17}/> + 224-621 724921 <br/> <Globe size={17}/> www.medviegn.com</p>
                        </div>
                    </Col> 
                </Row>
                <br/><br/>
                <Row>
                    <Col lg={12}>
                        <div style={{background: "#F3F2EE", borderRadius: "5px", padding: "13px", boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px"}}>
                            <b>INFOS CLIENT</b>
                            <h4><b>{company.label}</b></h4>
                            <b>Période du <Moment date={from} format="DD/MM/YYYY"/> au <Moment date={to} format="DD/MM/YYYY"/></b>
                        </div>
                    </Col>
                </Row>
                <br/><br/>
                <Row>
                    <Col lg={{span: 20, offset: 4}}>
                        <Table 
                            size="small"
                            columns={cols} 
                            bordered
                            sticky={true}   
                            dataSource={arData}
                            pagination={false}
                        /> 
                        <br/><br/>
                        <h5><b>TOTAL (GNF) : </b> {totalAmount.toLocaleString("Fr")}</h5> 
                        <br/>
                        <div>
                           <b style={{fontStyle: "italic"}}>Arrêtée la présente facture à la somme de {NumberToLetter(totalAmount)} Francs Guinéens</b>  
                        </div>
                        <br/><br/>
                        <Row>
                            <Col lg={{span: 10, offset: 14}}>
                                <h6><b>La comptabilité</b></h6> 
                                <Image src="/drawables/compsign.png" preview={false} width="250px"/>
                            </Col>
                        </Row>
                        <br/><br/><br/><br/>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <div style={{background: "#F3F2EE", borderRadius: "5px", padding: "6px", boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px"}}>
                            <Space direction="horizontal">
                                <b>MEDVIE SARLU, </b> 
                                <GeoAltFill size="16"/> <span>Conakry - Kipé</span> 
                                <EnvelopeAtFill size={16}/> <span>info@centremedvie.com</span> 
                                <TelephoneFill size={16}/> <span>+224-621 724921</span> 
                                <Globe size={16}/> <span>www.medviegn.com</span>
                                <Bank2 size={16}/> <span>NºCompte</span>
                                <b>0395090903909502 ECOGN</b>  
                            </Space>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
});
export default BillConfirm;