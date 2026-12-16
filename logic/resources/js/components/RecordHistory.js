import React, {useState, useEffect, useRef} from "react";
import Common from "./includes/Common";
import {Descriptions, Alert, Button, Tag, Drawer, Space} from "antd";
import {Table} from "react-bootstrap";
import Moment from "react-moment";
import { Icon } from "@iconify/react";
import OneFileRecord from "./OneFileRecord";
import {BoxArrowUpRight, Clipboard2PulseFill} from "react-bootstrap-icons";


const RecordHistory = ({candidate}) => {
    const [isDataLoading, setIsDataLoading] = useState(false);
    const [archives, setArchives] = useState(null); 
    const [loadError, setLoadError] = useState("");
    const ref = useRef(); 
    const [selectedCandidate, setSelectedCandidate] = useState(null);
    const [showInside, setShowInside] = useState(false);

    useEffect(() => {
        setIsDataLoading(true);
        axios.get(Common.baseApiUrl+"getrecordhistory/"+candidate.id+"/"+Common.currentUser.id)
            .then(response => {
                if(response.data.status == 200) {   
                    setArchives(response.data.archives);   
                }else{
                    setLoadError(response.data.message); 
                } 
            }).catch(error => {
                setLoadError("Une erreur est survenue "+error.toString());
            }).finally(() => {
                setIsDataLoading(true);
            });
    }, [])
    return (
        <>
            {loadError.length > 0 && <Alert message={loadError} type="error" />} 
            <div>
                {archives!=null &&
                    <>
                        {archives.length > 0 ? 
                            <>
                                <Table bordered responsive> 
                                    <thead>
                                        <tr>
                                            <th>Date de visite</th>
                                            <th>Décision d'aptitude</th>
                                            <th>Recommandation</th>
                                            <th>Status</th>
                                            <th></th>
                                        </tr>
                                    </thead> 
                                    <tbody>
                                        {archives.map(c => 
                                            <tr key={c.id}>
                                                <td><Moment date={c.created_at} format="DD/MM/YYYY"/></td>
                                                <td>
                                                    {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div>A</div>
                                                        :
                                                        <div>I</div>
                                                     }
                                                </td>
                                                <td>{c.conclusion && c.conclusion.mr_recommandation}</td>
                                                <td>
                                                    {(c.conclusion.conclusion == 1 || c.conclusion.conclusion == 2 || c.conclusion.conclusion == 3 || c.conclusion.conclusion ==7 || c.conclusion.conclusion == 8 || c.conclusion.conclusion == 9 || c.conclusion.conclusion == 10 || c.conclusion.conclusion == 11) ?
                                                        <div style={{width: "6px", borderRadius: "6px", height: "6px", background: "cyan"}} color="cyan" bordered={false}></div>
                                                        :
                                                        <div style={{width: "6px", borderRadius: "6px", height: "6px", background: "red"}} color="cyan" bordered={false}></div>
                                                    } 
                                                </td>
                                                <td>  
                                                    <Button type="default" icon={<Clipboard2PulseFill/>} onClick={() => {setSelectedCandidate(c); setShowInside(true); }}> <b> Recap.</b></Button>     
                                                </td>  
                                            </tr>
                                        )}
                                    </tbody>
                                </Table>
                            </>
                            :
                            <>
                                <Alert message="Aucune visite recente" type="info"/>
                            </> 
                        }
                    </>
                }
                {selectedCandidate &&
                    <>
                        <Drawer 
                            open={showInside}    
                            title=<b>Détails dossier {(selectedCandidate.link!=null && selectedCandidate.link.length > 4) && 
                                                            <Tag icon={<BoxArrowUpRight/>}><a href={selectedCandidate.link} target="_blank">dossier externe</a></Tag>}</b> 
                            width="90%"
                            centered     
                            onClose={() => {setShowInside(false)}}
                            destroyOnClose>    
                            <OneFileRecord ref={ref} candidat={selectedCandidate}/>
                        </Drawer>
                    </>
                }
            </div> 
        </>
    )
}
export default RecordHistory;