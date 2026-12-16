import React, {useState, useEffect} from "react";
import {message, Button} from 'antd';
import Common from "./includes/Common";
import {Table, Container, Row, Col, Spinner} from 'react-bootstrap';
import {Eyedropper} from 'react-bootstrap-icons';

const DisplayLabReport = ({timeFrame}) => {
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [customersData, setCustomersData] = useState([]);

    useEffect(() => {
        setIsDataLoading(true);
        axios.get(Common.baseApiUrl+'getlabohistory/'+timeFrame[0]._d+'/'+timeFrame[1]._d+'/'+Common.currentUser.id)  
            .then(response => {
                if(response.data.status == 200){
                    setCustomersData(response.data.customers);
                }else{   
                }
            }).catch(error => {

            }).finally(() => {
                setIsDataLoading(false); 
            });
    }, []);
    return(
        <>
            <Table style={{height: '500px', overflow: 'scroll'}} responsive>
                <thead> 
                    <tr>
                    <th>N.Echant.</th>
                        <th>Date</th>
                        <th>RNC</th>
                        <th>Prénom</th> 
                        <th>Nom</th>
                        <th>Téléphone</th>
                        <th><Eyedropper size={22}/> <b>G</b></th>
                        <th><Eyedropper size={22}/> <b>R</b></th> 
                    </tr>
                </thead>
                <tbody>
                    {customersData.map(c => 
                        <tr key={'q'+c.id.toString()}>   
                            <td>{c.laboresult!=null && c.laboresult.sampleid}</td>
                            <td>{new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit'})}</td>
                            <td>{c.rnc}</td>
                            <td>{c.firstname}</td>   
                            <td>{c.lastname}</td> 
                            <td>{c.mobile}</td> 
                            <td>{c.laboresult!=null && (c.laboresult.group!=null && c.laboresult.group)}</td>
                            <td>
                                {(c.laboresult!=null && c.laboresult.rhesus!=null && c.laboresult.rhesus =='+') && <b>Positif</b> }
                                {(c.laboresult!=null && c.laboresult.rhesus!=null && c.laboresult.rhesus =='-') && <b>Négatif</b> }
                            </td>    
                        </tr>    
                        )} 
                </tbody>
            </Table>
            {isDataLoading && <div style={{textAlign: 'center'}}><Spinner variant='success' animation='grow'/></div>}
        </>
    );
}
export default DisplayLabReport;