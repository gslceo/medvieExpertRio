import React, {useState, useEffect, forwardRef} from "react";
import {Table, Tag, Row, Col, Image, Alert} from "antd";
import Moment from "react-moment";
import {Container} from "react-bootstrap";

const CreateInvoice = forwardRef(({customers, company}, ref) => {
    const [itemsAr, setItemsAr] = useState([]);
    const [amountVa, setAmountVa] = useState(0);
    const [amountPe, setAmountPe] = useState(0);
    const [amountPt, setAmountPt] = useState(0);
    const [amountJour, setAmountJour] = useState(0); 

    const priceVa = 3500000;
    const pricePe = 2800000;
    const pricePt = 2000000;
    const priceJour = 1500000;

    const cols = [ 
        {
            title: <b>Désignation</b>,
            dataIndex: "label",
            key: "label",
            render : (text) => <span>{text}</span> 
        },
        {
            title: <b>P.Unitaire</b>,
            dataIndex: "price",
            key: "price", 
            render : (price) => <span>{price.toLocaleString("Fr")}</span>
        },
        {
            title: <b>Qte</b>,
            dataIndex: "quantity",
            key: "quantity",
            render: (qte) => <span>{qte.toLocaleString("Fr")}</span>
        },
        {
            title: <b>Total</b>,
            dataIndex : "s_total",
            key: "s_total", 
            render: (t) => <span>{t.toLocaleString("Fr")}</span>
        }
    ];
    useEffect(() => {
        customers.forEach(c => {
            switch(c.reason) {
                case "0" :
                    setAmountVa(prev => prev + priceVa); 
                    console.log("RS + "+c.reason+" "+c.name)+"-"+amountVa.toString();  
                    break;
                case "1" :
                    setAmountPe(prev => prev + pricePe);
                    console.log("RS - "+c.reason+" "+c.name)+"-"+amountPe.toString();
                    break;
                case "2" :
                    setAmountPt(prev => prev + pricePt);
                    console.log("RS - "+c.reason+" "+c.name)+"-"+amountPt.toString();
                    break;
                case "3" :
                    setAmountJour(prev => prev + priceJour);
                    console.log("RS - "+c.reason+" "+c.name)+"-"+amountJour.toString();
                    break;
            }
        }); 
        if(amountVa>0) {
            setItemsAr(prev => [...prev, 
                {
                    key : 1,
                    label: "VISITES ANNUELLES",
                    price: priceVa.toLocaleString("Fr"),
                    quantity: (amountVa/3500000).toLocaleString("Fr"),
                    s_total : amountVa.toLocaleString("Fr"),
                },
            ])
        }
        if(amountVa>0) {
            setItemsAr(prev => [...prev, 
                {
                    key : 2,
                    label: "VISITE PREAMBAUCHE",
                    price: pricePe,
                    quantity: (amountPe/pricePe).toLocaleString("Fr"),
                    s_total : amountPe.toLocaleString("Fr"),
                },
            ])
        }
        if(amountVa>0) {
            setItemsAr(prev => [...prev, 
                {
                    key : 3,
                    label: "PERMIS DE TRAVAIL",
                    price: pricePt,
                    quantity: (amountPt/pricePt).toLocaleString("Fr"),
                    s_total : amountPt.toLocaleString("Fr"),
                },
            ])
        }
        if(amountVa>0) {
            setItemsAr(prev => [...prev, 
                {
                    key : 4,
                    label: "TRAVAILLEURS JOURNALIERS",
                    price: priceJour,
                    quantity: (amountJour/priceJour).toLocaleString("Fr"),
                    s_total : amountJour.toLocaleString("Fr"),
                },
            ])
        }
        
    }, [customers, company])
    return(
        <Container ref={ref} id='printable'>
            <Row>
                <Col span={6}>
                    <Image preview={false} src="/drawables/mvl.png" width="100%"/> 
                </Col>
                <Col span={16} offset={2}> 
                    <div style={{textAlign: "center"}}>
                        <h2><b>MEDVIE SARLU</b></h2>
                        <div style={{color: "#C00000"}}><b>Soiciété de prestations medicale</b></div>
                        <div><b> (+ 224) 620 14 95 56 ; Email : info@centremedvie.com</b></div> 
                    </div>
                </Col>
            </Row>
            <div style={{border: "4px solid #FBB03C"}}/> 
            <Row>
                <Col span={7} offset={17}>
                    <div style={{marginTop: "10px", fontSize: "20px"}}>
                        Conakry, le <Moment format="DD/MM/YYYY"/><br/><br/>
                    </div>
                </Col>
            </Row>
            <Row>
                <Col span={7}>
                    <h3></h3>
                </Col>
                <Col span={15} offset={2}>
                    <div style={{padding: "10px", background: "#666666"}}>
                        {company!=null && <h3 style={{textAlign: "center"}}><b style={{color: "#FFF"}}>{company.label}</b></h3>}
                    </div>
                </Col> 
            </Row>
            <Row>
                <Col span={20}>
                    <br/><br/>
                    <Table
                        dataSource={itemsAr}
                        columns={cols} 
                        pagination={false}
                        bordered/>
                </Col>
            </Row>
            <Row>
                <Col span={17}>
                    <br/><br/> 
                    <h4><b>TOTAL :</b> {(amountVa+amountPe,amountJour+amountPt).toLocaleString("Fr")} GNF</h4>
                </Col>
                <Col span={7}>
                </Col>
            </Row> 
            <br/><br/> 
            <Row>
                <Col span={24}> 
                    
                </Col> 
            </Row>
            <br/><br/>
            <div style={{border: "1px solid #9C9898", padding: "7px"}}>
                <div style={{border: "4px solid #5B9BD5"}}/> 
                    <Row>
                        <Col span={10}>
                            <b>N° de Compte : </b><b style={{color: "#5B9BD5"}}>7308054626</b><br/> 
                            <b>Paiement à l’ordre de : </b><b style={{color: "#5B9BD5"}}>MEDVIE</b><br/> 
                            <b>RIB : </b><b style={{color: "#5B9BD5"}}>010001730805462680</b><br/> 
                            <b>Code Swift : </b><b style={{color: "#5B9BD5"}}></b><br/> 
                        </Col>
                        <Col span={10} offset={4}> 
                            <b> 
                            Adresse : Commune de Ratoma, Kaporo Centre, N° Registre: GN.TCC...
                            </b>
                        </Col>
                    </Row>
                <div style={{border: "4px solid #5B9BD5"}}/> 
            </div>
        </Container> 
    );
})
export default  CreateInvoice;