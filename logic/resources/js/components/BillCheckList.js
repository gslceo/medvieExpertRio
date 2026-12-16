import React, {useState, forwardRef, useEffect} from "react";
import {Container, Table} from "react-bootstrap";
import {Image, Row, Col} from "antd";
import Moment from "react-moment";

const BillCheckList = forwardRef(({candidates = [], company = null, from = null, to = null}, ref) => {
    const [draftList, setDraftList] = useState(candidates);

    return(
        <div ref={ref} id="printable">
            <Container>
                <Row> 
                    <Col lg={12}>
                        <div style={{background: "#F3F2EE", borderRadius: "5px", padding: "13px", boxShadow: "rgba(0, 0, 0, 0.02) 0px 1px 3px 0px, rgba(27, 31, 35, 0.15) 0px 0px 0px 1px"}}>
                            <h4><b>{company.label}</b></h4>
                            {(from && to) && <b>Période du <Moment date={from} format="DD/MM/YYYY"/> au <Moment date={to} format="DD/MM/YYYY"/></b>}
                        </div>
                    </Col>  
                </Row>
                <br/><br/>
                <Row>
                    <Col lg={{span: 20, offset: 4}}>
                        <Table responsive striped bordered> 
                            <thead>
                                <tr>
                                <th>Date</th>
                                <th>Code Dossier</th> 
                                <th>Catégorie</th>
                                <th>Nom</th>
                                <th>Téléphone</th>
                                <th>Sign.</th>
                                </tr>
                            </thead>
                            <tbody>
                                {draftList.map(c => 
                                    <tr key={c.id}>
                                        <td>
                                            <Moment date={c.created_at} format="DD/MM/YYYY"/>
                                        </td>
                                        <td>{c.candidate_code}</td>
                                        <td>{c.category != "0" && c.category}</td>
                                        <td>{c.name}</td>
                                        <td>{c.mobile_first}</td>
                                        <td><Image src={c.sign_consent} preview={false} width="45px"/></td>
                                    </tr>
                                )
                            }
                            </tbody>
                        </Table>
                    </Col>
                </Row>
            </Container>
        </div>
    );
});
export default BillCheckList;