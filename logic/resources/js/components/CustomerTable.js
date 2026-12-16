import React from "react";
import {Table} from 'react-bootstrap';
import {Button} from 'antd';
import ReactHTMLTableToExcel from "react-html-table-to-excel";

const CustomerTable = ({customers, table, sheetDisplayHandler=null}) => {

    const handleDisplay = (c) => {
        sheetDisplayHandler(c);
    }
    return(
        <>
            <br/><br/>
            <ReactHTMLTableToExcel
                id="test-table-xls-button"
                className="download-table-xls-button"
                table={table}
                filename="candidats"  
                sheet="tablexls"
                buttonText="Export excel"
            />
            <br/><br/>
            <Table id={table} responsive="md"> 
                <thead>      
                <tr> 
                    <th>Date</th>
                    <th>RNC</th>
                    <th>Prénom</th>
                    <th>Nom</th>
                    <th>Téléphone</th>
                    <th>Agent caisse</th> 
                    <th>M.paiement</th> 
                    <th></th>
                </tr>
                </thead>
                <tbody>
                    {customers.map(c => 
                        <tr key={c.id}>   
                            <td>{new Date(c.created_at).toLocaleDateString('Fr', {month: 'long', day: 'numeric', year: 'numeric',})}</td>
                            <td>{c.rnc}</td>
                            <td>{c.firstname}</td> 
                            <td>{c.lastname}</td> 
                            <td>{c.mobile}</td>
                            <td>{c.user.firstname+' '+c.user.lastname}</td> 
                            <td>{c.paymentmethod.label}</td>
                            <td><Button type='primary' onClick={() => {handleDisplay(c)}}>Voir le dossier</Button></td>
                        </tr>       
                        )}      
                </tbody>  
            </Table>
        </>
    );
}
export default CustomerTable;