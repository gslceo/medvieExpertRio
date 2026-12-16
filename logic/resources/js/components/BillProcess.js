import React, {useState, useEffect} from "react";
import {Container, Row, Col, Table} from "react-bootstrap";
import BillConfirm from "./BillConfirm";
import BillCheckList from "./BillCheckList";

const BillProcess = ({candidates = [], company = null, listConfirmed = false, from, to}) => {
    

    return(
        <Container>
            <Row>
                {listConfirmed ? 
                    <BillConfirm candidates={candidates} company={company} from={from} to={to}/>
                        :
                    <BillCheckList candidates={candidates} company={company} from={from} to={to}/>
                }
            </Row>
        </Container>
    );
}
export default BillProcess;