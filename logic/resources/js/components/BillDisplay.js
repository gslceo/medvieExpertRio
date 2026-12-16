import React, {useState, useEffect, forwardRef} from "react";
import {Container, Table} from "react-bootstrap";
import {Image, Row, Col, Alert, Space} from "antd";
import {GeoAltFill, TelephoneFill, Globe, Bank2, EnvelopeAtFill} from "react-bootstrap-icons";
import { NumberToLetter } from 'convertir-nombre-lettre';
import Moment from "react-moment";
import moment from "moment";

const BillDisplay = forwardRef(({candidates = [], company, from = null, to = null}, ref) => {
    
    const [a1Array, setA1Array] = useState([]); 
    const [a2Array, setA2Array] = useState([]);
    const [b1Array, setB1Array] = useState([]);
    const [b2Array, setB2Array] = useState([]);
    const [b3Array, setB3Array] = useState([]);
    const [b4Array, setB4Array] = useState([]);
    const [b5Array, setB5Array] = useState([]);
 
    const [peArray, setPeArray] = useState([]);
    const [vaArray, setVaArray] = useState([]);  
    const [dayArray, setDayArray] = useState([]); 
    const [ptArray, setPtArray] = useState([]);

    const [totalAmount, setTotalAmount] = useState(0);

    const priceScheme = [
        {
            category: 0,
            price: 2800000,
        }, 
        {
            category: 1,
            price: 3500000,
        }, 
        {
            category: 2,
            price: 500000,
        },
        {
            category: 3,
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
            price: 1450000,
        },
        {
            category: "B3",
            price: 1295000,
        },
        {
            category: "B4",
            price: 2630000,
        }, 
        {
            category: "B5",
            price: 2530000,
        }
    ];
    
    useEffect(() => {
        let ta = 0;
        candidates.forEach(c => { 
            if(c.category == "0") {
                if(c.reason == "0") { 
                    setVaArray(prev => [...prev, c]);
                    ta += priceScheme.filter(s => s.category == 0)[0].price ;
                    return;
                }
                if(c.reason == "1") {
                    setPeArray(prev => [...prev, c]);  
                    ta += priceScheme.filter(s => s.category == 1)[0].price;
                    return;
                } 
                if(c.reason == "2") { 
                    setDayArray(prev => [...prev, c]);
                    ta += priceScheme.filter(s => s.category == 2)[0].price;
                    return;
                }
                if(c.reason == "3") { 
                    setPtArray(prev => [...prev, c]);
                    ta += priceScheme.filter(s => s.category == 3)[0].price; 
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
    }, [])
    return(
        <div ref={ref} id="printable">
            <Container>
                <Row>
                    <Col lg={{span:12,}} md={{span:12,}} sm={{span:24,}}>
                        <div style={{background: "#F7F2F5", borderRadius: "5px", padding: "22px", border: "none"}}>
                            <Image preview={false} src="/drawables/mvl.png" width="190px"/>
                            <br/><br/>
                            <p><b><GeoAltFill size={17}/> </b> Conakry, Kipé - Kaporo, Rep. Guinée<br/><TelephoneFill size={17}/> + 224-621 724921 <br/> <Globe size={17}/> www.medviegn.com</p>
                        </div>
                    </Col>
                    <Col lg={{span:11, offset: 1}} md={{span:11, offset: 1}} sm={{span:24,}}>
                        <div style={{background: "#FFFFFF", borderRadius: "5px", padding: "22px", border: "2px solid #A9675C"}}>
                            <h2><b>FACTURE Nº: {company.short_name +"0"+(moment().month() +1)+(moment().year())}</b> <br/></h2>
                            <b>INFOS CLIENT</b>
                            <h4><b>{company.label}</b></h4>
                            {(from && to) && <b>Période du <Moment date={from} format="DD/MM/YYYY"/> au <Moment date={to} format="DD/MM/YYYY"/></b>}
                        </div>
                    </Col>
                </Row>
                <br/><br/>
                <Row>
                    <Col lg={{span: 24}}>
                        <Table responsive striped bordered> 
                            <thead>
                                <tr>
                                    <th>Désignation</th>
                                    <th>PU. (GNF)</th> 
                                    <th>Qte</th>
                                    <th>Montant (GNF)</th>
                                </tr>
                            </thead>
                            <tbody>
                                {vaArray.length > 0 &&
                                    <tr key="0">
                                        <td>Visites médicales annuelles</td>
                                        <td>{priceScheme.filter(s => s.category == 0)[0].price.toLocaleString("Fr")}</td>
                                        <td>{vaArray.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == 0)[0].price*vaArray.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                                {peArray.length > 0 &&
                                    <tr key="1">
                                        <td>Visites médicales de pre-ambauche</td>
                                        <td>{priceScheme.filter(s => s.category == 1)[0].price.toLocaleString("Fr")}</td>
                                        <td>{peArray.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == 1)[0].price*peArray.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                                 {dayArray.length > 0 &&
                                    <tr key="2">
                                        <td>Visites médicales de travailleurs journaliers</td> 
                                        <td>{priceScheme.filter(s => s.category == 2)[0].price.toLocaleString("Fr")}</td>
                                        <td>{dayArray.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == 2)[0].price*dayArray.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                                 {ptArray.length > 0 &&
                                    <tr key="3">
                                        <td>Visites médicales permis de travail</td>
                                        <td>{priceScheme.filter(s => s.category == 3)[0].price.toLocaleString("Fr")}</td>
                                        <td>{ptArray.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == 3)[0].price*ptArray.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                                 {a1Array.length > 0 &&
                                    <tr key="A1">
                                        <td>Visites médicales type A1</td>
                                        <td>{priceScheme.filter(s => s.category == "A1")[0].price.toLocaleString("Fr")}</td>
                                        <td>{a1Array.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == "A1")[0].price*a1Array.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                                 {a2Array.length > 0 &&
                                    <tr key="A2">
                                        <td>Visites médicales type A2</td>
                                        <td>{priceScheme.filter(s => s.category == "A2")[0].price.toLocaleString("Fr")}</td>
                                        <td>{a2Array.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == "A2")[0].price*a2Array.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                                {b1Array.length > 0 &&
                                    <tr key="B1">
                                        <td>Visites médicales type B1</td>
                                        <td>{priceScheme.filter(s => s.category == "B1")[0].price.toLocaleString("Fr")}</td>
                                        <td>{b1Array.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == "B1")[0].price*b1Array.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                                {b2Array.length > 0 &&
                                    <tr key="B2">
                                        <td>Visites médicales type B2</td>
                                        <td>{priceScheme.filter(s => s.category == "B2")[0].price.toLocaleString("Fr")}</td>
                                        <td>{b2Array.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == "B2")[0].price*b2Array.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                                {b3Array.length > 0 &&
                                    <tr key="B3">
                                        <td>Visites médicales type B3</td>
                                        <td>{priceScheme.filter(s => s.category == "B3")[0].price.toLocaleString("Fr")}</td>
                                        <td>{b3Array.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == "B3")[0].price*b3Array.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                                {b4Array.length > 0 &&
                                    <tr key="B4">
                                        <td>Visites médicales type B4</td>
                                        <td>{priceScheme.filter(s => s.category == "B4")[0].price.toLocaleString("Fr")}</td>
                                        <td>{b4Array.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == "B4")[0].price*b4Array.length).toLocaleString("Fr")}</td>
                                    </tr>
                                } 
                                {b5Array.length > 0 &&
                                    <tr key="B5"> 
                                        <td>Visites médicales type B5</td>
                                        <td>{priceScheme.filter(s => s.category == "B5")[0].price.toLocaleString("Fr")}</td>
                                        <td>{b5Array.length.toLocaleString("Fr")}</td>
                                        <td>{(priceScheme.filter(s => s.category == "B5")[0].price*b5Array.length).toLocaleString("Fr")}</td>
                                    </tr>
                                }
                            </tbody>
                        </Table>
                        <br/><br/>
                        <h5><b>TOTAL (GNF) : </b> {totalAmount.toLocaleString("Fr")}</h5> 
                        <br/>
                        <div>
                           <b style={{fontStyle: "italic"}}>Arrêtée la présente facture à la somme de {NumberToLetter(totalAmount)} Francs Guinéens</b>  
                        </div>
                        <br/><br/>
                        <Row>
                            <Col lg={{span: 10, offset: 14}} md={{span: 10, offset: 14}} sm={{span: 10, offset: 14}}>
                                <h6><b>La comptabilité</b></h6>
                                <Image src="/drawables/compsign.png" preview={false} width="280px"/>
                            </Col>
                        </Row>
                        <br/><br/><br/><br/>
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <div style={{background: "#F3F2EE", borderRadius: "5px", padding: "6px", boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px"}}>
                            <Space direction="horizontal">
                                <b>MEDVIE, </b> 
                                <GeoAltFill size="16"/> <span>Kipé</span> 
                                <EnvelopeAtFill size={16}/> <span>info@centremedvie.com</span> 
                                <Globe size={16}/> <span>www.cliniquemedvie.com</span>
                            </Space>
                        </div>
                    </Col>
                </Row>
            </Container> 
        </div>
    );
});
export default BillDisplay;