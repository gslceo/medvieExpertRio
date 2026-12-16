import React, {forwardRef} from "react";
import {Container, Row, Col} from 'react-bootstrap';
import {Divider, Descriptions, Row as ARow, Col as ACol, Tag, Alert, Image} from 'antd';
import {EyeFill, EarFill} from 'react-bootstrap-icons';
import 'bootstrap/dist/css/bootstrap.min.css'; 
import moment from 'moment';
import Moment from 'react-moment';
import Common from "./includes/Common";
 
const LaboratorySheet = forwardRef(({candidat}, ref) => {   
    const hltext = {
        color: '#9F403D',
        fontWeight: "bold",
    }
    return(   
        <> 
            <Container> 
            <div ref={ref} id='printable'>  
                <ARow> 
                    <ACol span={6}>     
                        <Image src='drawables/mvc.jpeg' preview={false} width="230px"/>  
                        <br/>
                        {candidat.laboratory_result && <b><Moment date={candidat.laboratory_result.created_at} format="DD/MM/YYYY H:m"/></b>}
                    </ACol>   
                    <ACol span={14} offset={4}>
                        <div style={{padding: "8px", color: "#EEE", background: "#168794", clear: "both"}}>
                            <h2><b>RESULTATS DU LABORATOIRE</b></h2>  
                            <span>Nº DOSSIER: {candidat.candidate_code} - PATIENT: {candidat.name}</span>  
                        </div> 
                    </ACol>
                </ARow>     
            <br/> 
                <ARow gutter={8}> 
                    <ACol span={24}>   
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.biochimie!=null ) &&    
                            <Descriptions bordered size="small" title={<b>BIOCHIMIE</b>} column={2}>    
                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.glycemie > "0.7" && candidat.laboratory_result.biochimie.glycemie <="1.2") ? {} : hltext
                                        } 
                                        label={<b>GLYCEMIE</b>}><b>{candidat.laboratory_result.biochimie.glycemie}</b> (NORME: 0,7 - 1,2 g/l)
                                </Descriptions.Item> 

                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.uree > "14" && candidat.laboratory_result.biochimie.uree <="45") ? {} : hltext
                                        }  
                                        label={<b>UREE</b>}><b>{candidat.laboratory_result.biochimie.uree}</b> (NORME: 15 - 45 mg/dl)</Descriptions.Item>    

                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.creatinemie > "0.5" && candidat.laboratory_result.biochimie.creatinemie <="1.20") ? {} : hltext
                                        }   
                                        label={<b>CREATINEMIE</b>}><b>{candidat.laboratory_result.biochimie.creatinemie}</b> (NORME: 0,60 - 1,20 mg/dl)</Descriptions.Item>

                                <Descriptions.Item contentStyle={ 
                                            (candidat.laboratory_result.biochimie.cholesterol_t < "200") ? {} : hltext   
                                        }   
                                        label={<b>CHOLESTEROL TOTAL</b>}><b>{candidat.laboratory_result.biochimie.cholesterol_t}</b> (NORME: {"<"} 200 mg/dl)</Descriptions.Item>
                                
                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.cholesterol_hdl > "34" && candidat.laboratory_result.biochimie.cholesterol_hdl <="65") ? {} : hltext
                                        }  
                                        label={<b>CHOLESTEROL HDL</b>}><b>{candidat.laboratory_result.biochimie.cholesterol_hdl}</b> (NORME : 35 - 65 mg/dl)</Descriptions.Item>
                                
                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.cholesterol_ldl <= "150") ? {} : hltext
                                        }  
                                        label={<b>CHOLESTEROL LDL</b>}><b>{candidat.laboratory_result.biochimie.cholesterol_ldl}</b> (NORME: 150 mg/dl)</Descriptions.Item>
                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.triglyceride > "34" && candidat.laboratory_result.biochimie.triglyceride <="200") ? {} : hltext}  
                                        label={<b>TRIGLYCERIDE</b>}><b>{candidat.laboratory_result.biochimie.triglyceride}</b> (NORME: 35 - 200 mg/dl)</Descriptions.Item> 
                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.gamma_gt <= "50") ? {} : hltext
                                        }  
                                        label={<b>GAMMA GT</b>}><b>{candidat.laboratory_result.biochimie.gamma_gt}</b> (NORME: ≤ 50)</Descriptions.Item> 
                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.got < "45") ? {} : hltext
                                        }  
                                        label={<b>GOT</b>}><b>{candidat.laboratory_result.biochimie.got}</b> (NORME: {"<"} 45 Ul/L)</Descriptions.Item>    
                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.gpt < "45") ? {} : hltext }  
                                        label={<b>GPT</b>}><b>{candidat.laboratory_result.biochimie.gpt}</b> (NORME: {"<"} 45 Ul/L)</Descriptions.Item>   
                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.biochimie.au < "4.5" && candidat.laboratory_result.biochimie.au >= "9.1") ? {} : hltext
                                        }  
                                        label={<b>ACIDE URIQUE</b>}>{candidat.laboratory_result.biochimie.au} (NORME: = 4,5 - 9,1 mg/dl)</Descriptions.Item>  
                            </Descriptions>   
                        }
                        <br/>
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.urine!=null ) &&   
                            <Descriptions bordered size="small" title={<b>URINE</b>} columns={3}>   
                            {candidat.laboratory_result.urine.sang && 
                                <Descriptions.Item contentStyle={
                                    (candidat.laboratory_result.urine.sang.toLowerCase().indexOf("abs") > -1) ? {} : hltext 
                                }  
                                    label={<b>SANG</b>}><b>{candidat.laboratory_result.urine.sang}</b>(NORME: Absence)</Descriptions.Item>
                            }
                                {candidat.laboratory_result.urine.sucre && 
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.urine.sucre.toLowerCase().indexOf("abs") > -1) ? {} : hltext 
                                    }  
                                    label={<b>GLUCOSE</b>}><b>{candidat.laboratory_result.urine.sucre}</b> (NORME: Absence)</Descriptions.Item>
                                }
                                {candidat.laboratory_result.urine.albumine && 
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.urine.albumine.toLowerCase().indexOf("abs") > -1) ? {} : hltext 
                                    }
                                label={<b>PROTEINE</b>}><b>{candidat.laboratory_result.urine.albumine}</b> (NORME: Absence)</Descriptions.Item>
                                }
                                {candidat.laboratory_result.urine.cetonique && 
                                    <Descriptions.Item contentStyle={
                                                (candidat.laboratory_result.urine.cetonique.toLowerCase().indexOf("abs") > -1) ? {} : hltext 
                                            }  
                                        label={<b>CORP CETONIQUE</b>}><b>{candidat.laboratory_result.urine.cetonique}</b> (NORME: Absence)</Descriptions.Item>
                                }
                                {candidat.laboratory_result.urine.bilirubine && 
                                    <Descriptions.Item 
                                        contentStyle={
                                            (candidat.laboratory_result.urine.bilirubine.toLowerCase().indexOf("abs") > -1) ? {} : hltext 
                                        }  
                                        label={<b>BILIRUBINE</b>}><b>{candidat.laboratory_result.urine.bilirubine}</b> (NORME: Absence)</Descriptions.Item>
                                }
                                {candidat.laboratory_result.urine.urobilinogene && 
                                    <Descriptions.Item 
                                        contentStyle={
                                            (candidat.laboratory_result.urine.urobilinogene.toLowerCase().indexOf("abs") > -1) ? {} : hltext 
                                        }
                                        label={<b>UROBILINOGENE</b>}><b>{candidat.laboratory_result.urine.urobilinogene}</b> (NORME: Absence)</Descriptions.Item>
                                }
                                {candidat.laboratory_result.urine.nitrites && 
                                    <Descriptions.Item 
                                        contentStyle={
                                            (candidat.laboratory_result.urine.nitrites.toLowerCase().indexOf("abs") > -1) ? {} : hltext 
                                        }
                                        label={<b>NITRITES</b>}><b>{candidat.laboratory_result.urine.nitrites}</b> (NORME: Absence)</Descriptions.Item>
                                }
                                {candidat.laboratory_result.urine.leucocytes && 
                                    <Descriptions.Item 
                                        contentStyle={
                                            (candidat.laboratory_result.urine.leucocytes.toLowerCase().indexOf("abs") > -1) ? {} : hltext 
                                        }
                                        label={<b>LEUCOCYTES</b>}><b>{candidat.laboratory_result.urine.leucocytes}</b> (NORME: Absence)</Descriptions.Item>
                                }
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.urine.densite >= "1.020" && candidat.laboratory_result.urine.densite <= "1.020") ? {} : hltext 
                                    }
                                    label={<b>DENSITE</b>}><b>{candidat.laboratory_result.urine.densite}</b> (NORME: 1,010 - 1,020)</Descriptions.Item>

                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.urine.ph >= "5.4" && candidat.laboratory_result.urine.ph <= "7.2") ? {} : hltext 
                                    }
                                    label={<b>PH</b>}><b>{candidat.laboratory_result.urine.ph}</b> (NORME: 5,4 - 7,2)</Descriptions.Item>
                            </Descriptions>   
                        } 
                        <br/> 
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.hemato!=null) &&     
                            <Descriptions bordered size="small" title={<b>HEMATOLOGIE</b>} column={2}>       
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.gb > "4.0" && candidat.laboratory_result.hemato.gb <= "10") ? {} : hltext
                                            }  
                                    label={<b>LEUCOCYTES</b>}><b>{candidat.laboratory_result.hemato.gb}</b> (NORME: 4,0 - 10 x10^9/l)</Descriptions.Item>
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.granulocytes > "39" && candidat.laboratory_result.hemato.granulocytes <="75") ? {} : hltext
                                            }  
                                    label={<b>GRANULOCYTES</b>}><b>{candidat.laboratory_result.hemato.granulocytes}</b> (NORME: 40 - 75 %)</Descriptions.Item>

                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.monocytes > "1" && candidat.laboratory_result.hemato.monocytes <="8") ? {} : hltext
                                            } 
                                    label={<b>MONOCYTES</b>}><b>{candidat.laboratory_result.hemato.monocytes}</b> (NORME: 2-15 %)</Descriptions.Item> 

                                <Descriptions.Item  
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.lymphocytes > "19" && candidat.laboratory_result.hemato.lymphocytes <="40") ? {} : hltext
                                            } 
                                    label={<b>LYMPHOCYTES</b>}><b>{candidat.laboratory_result.hemato.lymphocytes}</b> (NORME: 20 - 40 x10^9/l)</Descriptions.Item>

                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.gr > "3.5" && candidat.laboratory_result.hemato.gr <="5.5") ? {} : hltext
                                            } 
                                    label={<b>HEMATIES</b>}><b>{candidat.laboratory_result.hemato.gr}</b> (NORME: 3,5 - 5,5 x10^12/l)</Descriptions.Item>

                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.vgm > "80" && candidat.laboratory_result.hemato.vgm <="95") ? {} : hltext
                                            } 
                                    label={<b>VGM</b>}><b>{candidat.laboratory_result.hemato.vgm}</b> (NORME: 80 - 95 fl)</Descriptions.Item> 

                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.tcmh > "27" && candidat.laboratory_result.hemato.tcmh <="32") ? {} : hltext
                                            }   
                                    label={<b>TCMH</b>}><b>{candidat.laboratory_result.hemato.tcmh}</b> (NORME: 28 - 32 pg)</Descriptions.Item>

                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.ccmh > "29" && candidat.laboratory_result.hemato.ccmh <="35") ? {} : hltext
                                            }  
                                    label={<b>CCMH</b>}><b>{candidat.laboratory_result.hemato.ccmh}</b> (NORME: 30 - 35 g/dl)
                                    </Descriptions.Item>

                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.hemoglobine > "11" && candidat.laboratory_result.hemato.hemoglobine <="17") ? {} : hltext
                                            } 
                                    label={<b>HEMOGLOBINE</b>}><b>{candidat.laboratory_result.hemato.hemoglobine}</b> (NORME: 12 - 17 g/dl)</Descriptions.Item>
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.hematocrite > "39" && candidat.laboratory_result.hemato.hematocrite <="52") ? {} : hltext
                                            } 
                                    label={<b>HEMATOCRITE</b>}><b>{candidat.laboratory_result.hemato.hematocrite}</b> (NORME: 40 - 52 %)</Descriptions.Item>

                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemato.plaquette > "99" && candidat.laboratory_result.hemato.plaquette <="300") ? {} : hltext
                                            } 
                                    label={<b>PLAQUETTE</b>}><b>{candidat.laboratory_result.hemato.plaquette}</b> (NORME: 100 - 300 x10^9/l)</Descriptions.Item>
                                <Descriptions.Item 
                                    contentStyle={{}} 
                                    label={<b>HbA1c</b>}><b>{candidat.laboratory_result.hemato.hba1c && candidat.laboratory_result.hemato.hba1c}</b> (NORME: {"< 6.5%"})</Descriptions.Item>

                                <Descriptions.Item label={<b>GROUPE SANGUIN</b>}><b>{candidat.laboratory_result.hemato.groupe}</b></Descriptions.Item>   

                                <Descriptions.Item label={<b>FACTEUR RHESUS</b>}><b>{candidat.laboratory_result.hemato.rhesus}</b></Descriptions.Item>       
                            </Descriptions>   
                        } 
                        <br/> 
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.ionogramme!=null) &&  
                            <Descriptions bordered size="small" title={<b>IONOGRAMME</b>} column={2}>
                                <Descriptions.Item  
                                    contentStyle={
                                        (candidat.laboratory_result.ionogramme.calcium > "8.4" && candidat.laboratory_result.ionogramme.calcium <="10.2") ? {} : hltext
                                            } 
                                    label={<b>CALCIUM</b>}><b>{candidat.laboratory_result.ionogramme.calcium}</b> (NORME: 8,4 - 10,2 mg/l)</Descriptions.Item>

                                <Descriptions.Item  
                                    contentStyle={
                                        (candidat.laboratory_result.ionogramme.magnesium > "1.8" && candidat.laboratory_result.ionogramme.magnesium <="2.6") ? {} : hltext
                                            } 
                                    label={<b>MAGNESIUM</b>}><b>{candidat.laboratory_result.ionogramme.magnesium}</b> (NORME: 1,8 - 2,6 mg/l)</Descriptions.Item>
                                <Descriptions.Item  
                                    contentStyle={
                                        (candidat.laboratory_result.ionogramme.chlore > "96" && candidat.laboratory_result.ionogramme.chlore <="108") ? {} : hltext
                                            } 
                                    label={<b>CHLORE</b>}><b>{candidat.laboratory_result.ionogramme.chlore}</b> (NORME: 97 - 108 mmol/l)</Descriptions.Item>

                                <Descriptions.Item
                                    contentStyle={
                                        (candidat.laboratory_result.ionogramme.potassium > "3.6" && candidat.laboratory_result.ionogramme.potassium <="5.5") ? {} : hltext
                                            } 
                                     label={<b>POTASSIUM</b>}><b>{candidat.laboratory_result.ionogramme.potassium}</b> (NORME: 3,6 - 5,5 mmol/l)</Descriptions.Item>

                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.ionogramme.sodium > "134" && candidat.laboratory_result.ionogramme.sodium <="150") ? {} : hltext
                                            } 
                                    label={<b>SODIUM</b>}><b>{candidat.laboratory_result.ionogramme.sodium}</b> (NORME: 135 - 150 mmol/l)</Descriptions.Item>
                            </Descriptions>
                        }
                        <br/> 
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.serologie!=null ) && 
                            <Descriptions bordered size="small" title={<b>SEROLOGIE</b>} column={2}>  
                            {candidat.laboratory_result.serologie.aghbs &&
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.serologie.aghbs.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                    }  
                                    label={<b>AgHBs</b>}><b>{candidat.laboratory_result.serologie.aghbs}</b> (NORME: Négatif)</Descriptions.Item>
                            }
                            {candidat.laboratory_result.serologie.agp26 && 
                            <Descriptions.Item 
                                contentStyle={
                                    (candidat.laboratory_result.serologie.agp26.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>AgP26</b>}><b>{candidat.laboratory_result.serologie.agp26}</b> (NORME: Négatif)</Descriptions.Item>
                            }   
                            {candidat.laboratory_result.serologie.crp && 
                            <Descriptions.Item 
                                contentStyle={
                                    (candidat.laboratory_result.serologie.crp.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>CRP</b>}><b>{candidat.laboratory_result.serologie.crp}</b> (NORME: Négatif)</Descriptions.Item>
                            }
                            {candidat.laboratory_result.serologie.achcv &&
                            <Descriptions.Item 
                                contentStyle={
                                    (candidat.laboratory_result.serologie.achcv.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>AcHCV</b>}><b>{(candidat.laboratory_result.serologie.achcv == 1 || candidat.laboratory_result.serologie.achcv == 0) ? <span>{candidat.laboratory_result.serologie.achcv == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</b> (NORME: Négatif)</Descriptions.Item>
                            }
                            {(candidat.laboratory_result.serologie.widal_th && candidat.laboratory_result.serologie.widal_th != null && candidat.laboratory_result.serologie.widal_th !='null') &&
                            <Descriptions.Item 
                                label={<b>Widal TH</b>}><b>{(candidat.laboratory_result.serologie.widal_th == 1 || candidat.laboratory_result.serologie.widal_th == 0) ? <span>{candidat.laboratory_result.serologie.widal_th == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</b> (NORME: Négatif) {candidat.laboratory_result.serologie.widal_th == 1 && candidat.laboratory_result.serologie.widal_comment_th}</Descriptions.Item>
                            } 
                            {(candidat.laboratory_result.serologie.widal_to && candidat.laboratory_result.serologie.widal_to !=null && candidat.laboratory_result.serologie.widal_to != "null") &&
                            <Descriptions.Item 
                                label={<b>Widal TO</b>}><b>{(candidat.laboratory_result.serologie.widal_to == 1 || candidat.laboratory_result.serologie.widal_to == 0) ? <span>{candidat.laboratory_result.serologie.widal_to == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</b> (NORME: Négatif) {candidat.laboratory_result.serologie.widal_to == 1 && candidat.laboratory_result.serologie.widal_comment_to}</Descriptions.Item>
                            }
                        </Descriptions> 
                        } 
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.drug_test!=null ) &&  
                            <Descriptions bordered size="small" title={<b>ADDICTOLOGIE</b>} columns={3}>
                            {candidat.laboratory_result.drug_test.alcool && 
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.drug_test.alcool.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                    }
                                    label={<b>ALCOOL</b>}>{(candidat.laboratory_result.drug_test.alcool == 1 || candidat.laboratory_result.drug_test.alcool == 0) ? <span>{candidat.laboratory_result.drug_test.alcool == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                            {candidat.laboratory_result.drug_test.amphetamine && 
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.drug_test.amphetamine.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                    }
                                    label={<b>AMPHETAMINES</b>}>{(candidat.laboratory_result.drug_test.amphetamine == 1 || candidat.laboratory_result.drug_test.amphetamine == 0) ? <span>{candidat.laboratory_result.drug_test.amphetamine == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                            {candidat.laboratory_result.drug_test.benzodiazepine && 
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.drug_test.benzodiazepine.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                    }
                                    label={<b>BENZODIAZEPINES</b>}>{(candidat.laboratory_result.drug_test.benzodiazepine == 1 || candidat.laboratory_result.drug_test.benzodiazepine == 0) ? <span>{candidat.laboratory_result.drug_test.benzodiazepine == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                            {candidat.laboratory_result.drug_test.cannabinoide && 
                            <Descriptions.Item 
                                contentStyle={
                                    (candidat.laboratory_result.drug_test.cannabinoide.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>CANNABINOIDES</b>}>{(candidat.laboratory_result.drug_test.cannabinoide == 1 || candidat.laboratory_result.drug_test.cannabinoide == 0) ? <span>{candidat.laboratory_result.drug_test.cannabinoide == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                            {candidat.laboratory_result.drug_test.opiace && 
                                <Descriptions.Item 
                                    contentStyle={
                                    (candidat.laboratory_result.drug_test.opiace.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>OPIACES</b>}>{(candidat.laboratory_result.drug_test.opiace == 1 || candidat.laboratory_result.drug_test.opiace == 0) ? <span>{candidat.laboratory_result.drug_test.opiace == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                            {candidat.laboratory_result.drug_test.cocaine && 
                            <Descriptions.Item 
                                contentStyle={
                                    (candidat.laboratory_result.drug_test.cocaine.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>COCAINE</b>}>{(candidat.laboratory_result.drug_test.cocaine == 1 || candidat.laboratory_result.drug_test.cocaine == 0) ? <span>{candidat.laboratory_result.drug_test.cocaine == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                            {candidat.laboratory_result.drug_test.ketamine && 
                            <Descriptions.Item 
                                contentStyle={
                                    (candidat.laboratory_result.drug_test.ketamine.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>KETAMINE</b>}>{(candidat.laboratory_result.drug_test.ketamine == 1 || candidat.laboratory_result.drug_test.ketamine == 0) ? <span>{candidat.laboratory_result.drug_test.ketamine == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }

                            {candidat.laboratory_result.drug_test.methamphetamine && 
                            <Descriptions.Item 
                                contentStyle={
                                    (candidat.laboratory_result.drug_test.methamphetamine.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>METHAMPHETAMINE</b>}>{(candidat.laboratory_result.drug_test.methamphetamine == 1 || candidat.laboratory_result.drug_test.methamphetamine == 0) ? <span>{candidat.laboratory_result.drug_test.methamphetamine == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                            {candidat.laboratory_result.drug_test.barbiluriques && 
                            <Descriptions.Item 
                                contentStyle={
                                    (candidat.laboratory_result.drug_test.barbiluriques.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>BARBILURIQUES</b>}>{(candidat.laboratory_result.drug_test.barbiluriques == 1 || candidat.laboratory_result.drug_test.barbiluriques == 0) ? <span>{candidat.laboratory_result.drug_test.barbiluriques == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                            {candidat.laboratory_result.drug_test.phenyclidine && 
                            <Descriptions.Item 
                                contentStyle={
                                    (candidat.laboratory_result.drug_test.phenyclidine.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>PHENYCLIDINE</b>}>{(candidat.laboratory_result.drug_test.phenyclidine == 1 || candidat.laboratory_result.drug_test.phenyclidine == 0) ? <span>{candidat.laboratory_result.drug_test.phenyclidine == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                            {candidat.laboratory_result.drug_test.morphine &&  
                            <Descriptions.Item  
                                contentStyle={
                                    (candidat.laboratory_result.drug_test.morphine.toLowerCase().indexOf("pos") > -1) ? {} : hltext 
                                }
                                label={<b>MORPHINE</b>}>{(candidat.laboratory_result.drug_test.morphine == 1 || candidat.laboratory_result.drug_test.morphine == 0) ? <span>{candidat.laboratory_result.drug_test.morphine == 0 ? "NEGATIF": "POSITIF"}</span>: "--"}</Descriptions.Item>
                            }
                        </Descriptions>   
                        }  
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.parasitologie!=null ) &&  
                            <Descriptions bordered size="small" title={<b>PARASITOLOGIE</b>} columns={3}>
                                <Descriptions.Item label={<b>ASPECT</b>}>{candidat.laboratory_result.parasitologie.aspect}</Descriptions.Item>
                                <Descriptions.Item label={<b>COULEUR</b>}>{candidat.laboratory_result.parasitologie.color}</Descriptions.Item>
                                <Descriptions.Item label={<b>RESULTAT</b>}>{candidat.laboratory_result.parasitologie.result}</Descriptions.Item>
                            </Descriptions>
                        } 
                        <br/>
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.blood_parasitology!=null ) &&    
                            <Descriptions bordered size="small" title={<b>PARASITOLOGIE DU SANG</b>} columns={3}> 
                                <Descriptions.Item label={<b>Goûtte épaisse</b>}>{candidat.laboratory_result.blood_parasitology.ge == 0 ? "NEGATIVE" : "POSITIVE"}</Descriptions.Item>
                                {candidat.laboratory_result.blood_parasitology.ge == 1 && 
                                    <Descriptions.Item label={<b>Densité Parasitaire</b>}>{candidat.laboratory_result.blood_parasitology.dp} Trophozoïtes/µL</Descriptions.Item>
                                    }
                                {candidat.laboratory_result.blood_parasitology.ge == 1 && 
                                    <Descriptions.Item label={<b>TDR</b>}>{candidat.laboratory_result.blood_parasitology.tdr}</Descriptions.Item>
                                    }
                                {candidat.laboratory_result.blood_parasitology.ge == 1 && 
                                    <Descriptions.Item label={<b>Interpretation</b>}>
                                        {candidat.laboratory_result.blood_parasitology.dp < 1000 && "Densité parasitaire très faible"}
                                        {(candidat.laboratory_result.blood_parasitology.dp > 1000 && candidat.laboratory_result.blood_parasitology.dp <= 10000) && "Densité parasitaire faible"}
                                        {(candidat.laboratory_result.blood_parasitology.dp >= 1001 && candidat.laboratory_result.blood_parasitology.dp <= 50000) && "Densité parasitaire moyenne"}
                                    </Descriptions.Item>
                                }
                            </Descriptions>
                        }  
                        <br/>
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.coproculture!=null ) &&  
                            <Descriptions bordered size="small" title={<b>COPROCULTURE</b>} columns={3}>
                                <Descriptions.Item label={<b>Aspect</b>}>{candidat.laboratory_result.coproculture.aspect}</Descriptions.Item>
                                <Descriptions.Item label={<b>Leucocytes</b>}>{candidat.laboratory_result.coproculture.leucocytes}</Descriptions.Item>
                                <Descriptions.Item label={<b>Hematies</b>}>{candidat.laboratory_result.coproculture.hematies}</Descriptions.Item>
                                <Descriptions.Item label={<b>Levures</b>}>{candidat.laboratory_result.coproculture.levures}</Descriptions.Item>
                                <Descriptions.Item label={<b>Parasites</b>}>{candidat.laboratory_result.coproculture.parasites}</Descriptions.Item>
                                <Descriptions.Item label={<b>Autres</b>}>{candidat.laboratory_result.coproculture.others}</Descriptions.Item>
                                <Descriptions.Item label={<b>Culture</b>}>{candidat.laboratory_result.coproculture.culture}</Descriptions.Item>
                                <Descriptions.Item label={<b>Conclusion</b>}>{candidat.laboratory_result.coproculture.conclusion}</Descriptions.Item>
                            </Descriptions> 
                        }  
                        <br/>
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.hemostase!=null ) &&
                            <Descriptions bordered size="small" title={<b>HEMOSTASE</b>} columns={3}> 
                                <Descriptions.Item 
                                    contentStyle={
                                        (candidat.laboratory_result.hemostase.prothrombine > "69" && candidat.laboratory_result.hemostase.prothrombine <="100") ? {} : hltext
                                            } 
                                    label={<b>TAUX DE PROTHROMBINE</b>}><b>{candidat.laboratory_result.hemostase.prothrombine}</b> (Ref. 70-100)</Descriptions.Item>

                                <Descriptions.Item 
                                    contentStyle={ 
                                        (candidat.laboratory_result.hemostase.thromboplastine > "24" && candidat.laboratory_result.hemostase.thromboplastine <="43") ? {} : hltext
                                            } 
                                    label={<b>TEMPS PARTIEL DE THROMBOPLASTINE ACTIVE</b>}><b>{candidat.laboratory_result.hemostase.thromboplastine}</b> (Ref. 25-43)</Descriptions.Item>

                                <Descriptions.Item label={<b>INR</b>}>{candidat.laboratory_result.hemostase.inr}</Descriptions.Item> 
                            </Descriptions>
                        } 
                        <br/> 
                        {(candidat.laboratory_result!=null && candidat.laboratory_result.ecbu!=null ) &&  
                            <Descriptions bordered size="small" title={<b>ECBU</b>} columns={3}> 
                            {candidat.laboratory_result.ecbu.aspect && 
                                <Descriptions.Item 
                                    contentStyle={
                                    (!candidat.laboratory_result.ecbu.aspect.toLowerCase().indexOf("norm") > -1) ? {} : hltext
                                        } 
                                label={<b>ASPECT</b>}>{candidat.laboratory_result.ecbu.aspect}</Descriptions.Item>
                            }
                            <Descriptions.Item label={<b>COULEUR</b>}>{candidat.laboratory_result.ecbu.couleur}</Descriptions.Item>
                            <Descriptions.Item label={<b>LEUCOCYTES</b>}>{candidat.laboratory_result.ecbu.leucocytes}</Descriptions.Item>
                            {!candidat.laboratory_result.ecbu.hematies && 
                                <Descriptions.Item 
                                    contentStyle={
                                        (!candidat.laboratory_result.ecbu.hematies.toLowerCase().indexOf("norm") > -1) ? {} : hltext
                                            } 
                                    label={<b>HEMATIES</b>}>{candidat.laboratory_result.ecbu.hematies}</Descriptions.Item>
                                }
                            {candidat.laboratory_result.ecbu.epitheliales && 
                                <Descriptions.Item 
                                    contentStyle={
                                        (!candidat.laboratory_result.ecbu.epitheliales.toLowerCase().indexOf("norm") > -1) ? {} : hltext
                                            }  
                                    label={<b>CELLULES EPITHELIALES</b>}>{candidat.laboratory_result.ecbu.epitheliales}</Descriptions.Item> 
                            }
                            <Descriptions.Item label={<b>PARASITES</b>}>{candidat.laboratory_result.ecbu.parasites}</Descriptions.Item>
                            <Descriptions.Item label={<b>LEVURE</b>}>{candidat.laboratory_result.ecbu.levure}</Descriptions.Item>
                            <Descriptions.Item label={<b>AUTRES</b>}>{candidat.laboratory_result.ecbu.autres!="undefined" && candidat.laboratory_result.ecbu.autres}</Descriptions.Item>
                        </Descriptions>
                        } 
                    </ACol>  
                </ARow>    
                <Divider/>   
                {/*<ARow>
                    <ACol span={8}> 
                        <div style={{textAlign: 'center'}}>
                            <h5>Le Responsable du Laboratoire</h5>
                        </div>
                    </ACol>
                    <ACol span={8}>
                        
                    </ACol> 
                    <ACol span={8}> 
                        
                    </ACol>
                </ARow>
                <Row>
                    <Col style={{float: 'left', width: '46%'}} lg={6} md={6} sm={6}> 
                        
                    </Col>
                    <Col style={{float: 'left', width: '46%'}} className="g-col-6" lg={6} md={6} sm={6}>    
                          
                    </Col>  
                </Row>
                <br/><br/><br/><br/><br/>  
                */}
                    <br/><br/>
                </div>
            </Container>
            <br/><br/>
        </>
    )
})

export default LaboratorySheet;