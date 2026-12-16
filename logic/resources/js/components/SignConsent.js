import React, { useState, useEffect, useRef } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Space, Button, Tabs, Image} from "antd";
import Moment from "react-moment";
import SignatureCanvas from "react-signature-canvas";
import {ArrowClockwise, XCircle} from "react-bootstrap-icons";

const SignConsent = ({ set_sign, candidat = null, ro = false, company = null}) => {
    const [signatureImage, setSignatureImage] = useState(null);
    const [isDataLoading, setIsDataLoading] = useState(false); 
    const signatureCanvasRef = useRef(null);

    const clearSignature = () => {
        signatureCanvasRef.current.clear();
        setSignatureImage("");
    }; 
    const saveSignature = () => {
        setSignatureImage(
            signatureCanvasRef.current.getTrimmedCanvas().toDataURL("image/png")
        );
        set_sign(
            signatureCanvasRef.current.getTrimmedCanvas().toDataURL("image/png")
        );
        console.log(signatureImage) ;
    }; 
    const sendSignature = () => {
        if (signatureImage == "" || signatureImage == null) {
            notification.error({
                message: "Erreur",
                description: "Singature introuvable",
            });
            return;
        }
    };
    const tabsItem = [
        {
            key: 1,
            label: <b>FR</b>,
            children: 
                <>
                    <Container>
                    {((candidat && candidat.company && candidat.company.protocole == "rio") || (company && company.protocole == "rio")) && 
                    <Row> 
                        <Col lg={12} md={12}>
                            <div   
                                className="pad cool-radius"
                                style={{
                                    background: "#FFFFFF", 
                                    padding: "10px",
                                }}
                            >
                            <div>
                                <h4>
                                    <b>AVIS DE CONFIDENTIALITÉ :</b>
                                </h4>
                                <p>
                                    Simfer S.A., membre du groupe Rio Tinto,
                                    s'engage à protéger la santé et la sécurité
                                    de notre main-d'œuvre et des visiteurs de 
                                    nos exploitations en Guinée. L'approbation
                                    médicale est obligatoire avant de travailler
                                    pour le projet Simandou. 
                                </p>
                                <p>
                                    L'évaluation médicale remplie doit être
                                    soumise à simfermedicalteam@riotinto.com
                                    pour approbation. Une évaluation approuvée
                                    est valable 12 mois.
                                </p>
                                <p>
                                    Les données personnelles demandées sur ce
                                    formulaire (vos données personnelles)
                                    comprennent des informations de santé 
                                    détaillées vous concernant qui sont
                                    nécessaires aux fins suivantes :
                                </p>
                                • Déterminer si vous êtes apte à travailler sur
                                le projet Simandou ;<br />
                                • Vous prodiguer les soins médicaux appropriés
                                si nécessaire ;<br />
                                • s'assurer que vous avez reçu tous les vaccins
                                obligatoires ;<br />
                                • S'assurer que vous avez été informé et qu'on
                                vous a proposé les vaccins vivement recommandés{" "}
                                <br />
                                <p>
                                    La raison pour laquelle nous recueillons ces
                                    informations de santé tient au fait que
                                    travailler sur le projet Simandou pose des
                                    risques sanitaires importants. Il s'agit
                                    entre autres de l'accès limité aux
                                    installations et prestations médicales, des
                                    retards lors des évacuations médicales et de
                                    diverses maladies infectieuses et à
                                    transmission vectorielle.
                                </p>
                                <p>
                                    Vos données personnelles seront traitées par
                                    l'équipe médicale Simfer du projet Simandou.
                                    Si des anomalies médicales sont constatées
                                    sur votre formulaire d'évaluation, l'équipe
                                    médicale de Simfer est susceptible de
                                    partager vos données personnelles avec un
                                    médecin externe engagé pour fournir des
                                    prestations à Rio Tinto. Vos données
                                    personnelles ne seront partagées avec
                                    personne d'autre, sauf s'il faut vous
                                    administrer un traitement médical urgent ou
                                    vous évacuer en raison d'un problème médical
                                    grave. Dans de telles circonstances, il peut
                                    s'avérer nécessaire de partager vos données
                                    personnelles avec l'équipe sanitaire de Rio
                                    Tinto ou autres professionnels de la santé
                                    fournissant des prestations à Rio
                                    <p>
                                        Tinto tels qu'International SOS, ou
                                        votre assureur (en ne communiquant
                                        systématiquement que le strict
                                        nécessaire).
                                    </p>
                                    Rio Tinto s'appuie sur ses intérêts
                                    légitimes pour traiter ces données
                                    personnelles vous concernant, et plus
                                    particulièrement sur son intérêt à assurer
                                    la santé et la sécurité au travail. Vos
                                    données personnelles seront conservées
                                    conformément aux exigences légales en
                                    matière de conservation des dossiers
                                    médicaux.
                                </p>
                                <p>
                                    En vertu de la norme de confidentialité des
                                    données de Rio Tinto (disponible à l'adresse
                                    https://www.riotinto.com/sustainability/policies),
                                    vous disposez de droits en matière de
                                    confidentialité des données, notamment du
                                    droit de consultation ou rectification des
                                    fiches contenant vos données personnelles,
                                    et d'être renseigné sur le traitement des
                                    données. Pour exercer les droits de la
                                    personne concernée énoncés dans la norme de
                                    confidentialité des données, veuillez
                                    contacter Simfermedicalteam@riotinto.com ou
                                    envoyer un courriel à askE&C@riotinto.com.
                                </p>
                                <p>
                                    <b>Attestation et consentement :</b> je
                                    confirme avoir lu le présent avis de
                                    confidentialité et consentir au traitement
                                    de mes données personnelles (dont mes
                                    informations de santé) comme exposé
                                    ci-dessus. Je comprends également que le
                                    traitement de mes données personnelles (dont
                                    mes informations de santé) peut être
                                    effectué si nécessaire afin de respecter les
                                    obligations légales de Rio Tinto, et que
                                    lorsque le traitement de mes données
                                    personnelles (dont mes informations de
                                    santé) se fonde sur mon consentement, je
                                    peux révoquer ce consentement en informant
                                    Simfermedicalteam@riotinto.com.
                                </p>
                            </div>
                            </div>
                    </Col>
                </Row>}
                <br />
                <div
                    className="pad cool-radius"
                    style={{ background: "#CDD6E0", padding: "10px" }}
                >
                    <Row>
                        <Col lg={3} md={3}>
                            <Space direction="vertical">
                                <h5>
                                    <b></b>
                                </h5>
                            </Space> 
                        </Col> 
                        <Col lg={5} md={5}>
                            <Space direction="vertical">
                                <h5>
                                    <b>SIGNATURE</b> 
                                </h5>
                                {(ro == false && candidat == null) ?   
                                                <div className="sign_zone">
                                                    <SignatureCanvas  
                                                        penColor="#585650"
                                                        ref={signatureCanvasRef}   
                                                        canvasProps={{
                                                            width: 240,
                                                            height: 180,
                                                            border: "1px solid #E78174", 
                                                            className: "sigCanvas",
                                                        }}
                                                        onEnd={() => {
                                                            setSignatureImage(signatureCanvasRef.current.getTrimmedCanvas().toDataURL("image/png"));
                                                            set_sign(signatureCanvasRef.current.getTrimmedCanvas().toDataURL("image/png"));
                                                            console.log(signatureImage) ;
                                                        }}
                                                    />
                                                </div> 
                                            : 
                                                <> 
                                                    <Image style={{cursor: "pointer"}} preview={false}  src={candidat.sign_consent} width="100%"/>
                                                </> 
                                    }
                                <div style={{ textAlign: "center" }}>
                                    <Space direction="horizontal">
                                        {ro == false && 
                                        <Button
                                            type="link"
                                            onClick={clearSignature}
                                        >
                                            <ArrowClockwise size={28}/>
                                        </Button> }
                                    </Space>
                                </div>
                            </Space>
                        </Col>
                        <Col lg={4} md={4}>
                            <Space direction="vertical">
                                <h5>
                                    <b>DATE</b>
                                </h5>
                                <Moment format="DD/MM/YYYY"
                                />
                            </Space>
                        </Col>
                    </Row>
                </div>
            </Container>
                </>   
        },
        {
            key: 2,
            label: <b>EN</b>,
            children:  
                <>
                    <Container>
                        <Row>
                            <Col lg={12} md={12}>
                                <div  
                                    className="pad cool-radius"
                                    style={{
                                        background: "#FFFFFF", 
                                        padding: "10px",
                                        height: "480px",
                                        overflow: ro == true ?  "" : "scroll",
                                    }}
                                > 
                                <div>
                                    <h4>
                                        <b>PRIVACY NOTICE :</b>
                                    </h4>
                                    <p>
                                        Simfer SA is a member of the Rio Tinto Group and is committed to protecting the health and safety of our workforce. Medical assessment and approval is required prior to travelling to Guinea for the Simandou Project
                                    </p>
                                    <p>
                                    The medical assessment must be conducted at an approved Clinic and results submitted to the Simfer Medical Team at simfermedicalteam@riotinto.com for review and approval.
                                    </p>
                                    <p>
                                    The personal data requested on this form (your personal data) includes detailed health information about you and is required for the purposes of
                                    </p>
                                    • determining if you are fit for travel to Guinea and work on Simandou project.<br />
                                    • providing you with appropriate medical care if needed whilst you are in Guinea.<br />
                                    • ensuring you have all the mandatory vaccinations.<br/>
                                    • ensuring you have been advised and offered the highly recommended vaccinations.
                                    • ensuring you have been advised that malaria chemoprophylaxis is highly recommended.
                                    <br />
                                    <p>
                                        The purpose of requiring this information is because working in Guinea poses significant health risks. This includes limited access to medical facilities and services, exposure to a range of vector borne and infectious diseases, and delays in medical evacuation should it be required. These factors may impact your health and especially if you have a pre-existing medical condition
                                    </p>
                                    <p>
                                        Your personal data will be processed by the Simfer Medical Team for the Simandou Project. If there are medical abnormalities noticed on your assessment form, the Simfer Medical Team may share your personal data with an external doctor engaged to provide services to Rio Tinto. Your personal data will not be shared with anyone else unless you require urgentmedicaltreatmentand/orneedtobeevacuatedbecauseyouhaveaseriousmedicalproblem. Insuchcircumstances your personal data may need to be shared with the Rio Tinto Health team or other health professionals providing services to Rio Tinto such as International SOS, or your insurance provider (on a strictly 'need to know' basis).
                                    </p>
                                    <p>
                                        Rio Tinto relies on its legitimate interests to process this personal data relating to you, and specifically its interest in ensuring workplace health and safety. If you are a Rio Tinto employee based in a country where your consent is needed in order to collect your personal data or your health information or both, Rio Tinto relies on your consent to do so. Your personal data will be retained for the period that you are assigned to the Simandou project, after which time it will be archived for a two- year period and then securely deleted.
                                    </p>
                                    <p>
                                        Under the Rio Tinto Data Privacy Standard (available from https://www.riotinto.com/sustainability/policies) you have data privacy rights, including the right to seek access to or rectification of records containing your personal data and to be provided with information data processing. To exercise data subject rights described in the Data Privacy Standard, please contact Simfermedicalteam@riotinto.com or email askE&C@riotinto.com.
                                    </p>
                                    <p>
                                        <b>Acknowledgement and Consent:</b> I confirm that I have read this Privacy Notice and that I agree to the processing of my personal data (including my health information) as described above. I also understand that processing of my personal data (including my health information) may be undertaken where necessary to comply with Rio Tinto’s legal obligations and that where processing of my personal data (including my health information) is based on my consent, I can withdraw that consent by notifying Simfermedicalteam@riotinto.com
                                    </p>
                                </div>
                                </div>
                        </Col>
                    </Row>
                    <br />
                    <div
                        className="pad cool-radius"
                        style={{ background: "#CDD6E0", padding: "10px" }}
                    >
                        <Row>
                            <Col lg={3} md={3}>
                                <Space direction="vertical">
                                    <h5>
                                        <b></b>
                                    </h5>
                                </Space> 
                            </Col> 
                            <Col lg={5} md={5}>
                                <Space direction="vertical">
                                    <h5>
                                        <b>SIGNATURE</b> 
                                    </h5>
                                        {(ro == false && candidat == null) ?   
                                                <div className="sign_zone">
                                                    <SignatureCanvas  
                                                        penColor="#585650"
                                                        ref={signatureCanvasRef}   
                                                        canvasProps={{
                                                            width: 240,
                                                            height: 180,
                                                            border: "1px solid #E78174", 
                                                            className: "sigCanvas",
                                                        }}
                                                        onEnd={() => {
                                                            setSignatureImage(signatureCanvasRef.current.getTrimmedCanvas().toDataURL("image/png"));
                                                            set_sign(signatureCanvasRef.current.getTrimmedCanvas().toDataURL("image/png"));
                                                            console.log(signatureImage) ;
                                                        }}
                                                    />
                                                </div> 
                                            : 
                                                <>
                                                    <Image style={{cursor: "pointer"}} preview={false}  src={candidat.sign_consent} width="100%"/>
                                                </> 
                                    }
                                    <div style={{ textAlign: "center" }}>
                                        <Space direction="horizontal">
                                            {ro == false && 
                                            <Button
                                                type="link" 
                                                onClick={clearSignature}
                                            >
                                                <ArrowClockwise size={28}/>
                                            </Button> }
                                        </Space>
                                    </div>
                                </Space>
                            </Col>
                            <Col lg={4} md={4}>
                                <Space direction="vertical">
                                    <h5>
                                        <b>DATE</b>
                                    </h5>
                                    <Moment format="DD/MM/YYYY"
                                    />
                                </Space>
                            </Col>
                        </Row> 
                    </div>
                </Container>
                </>    
        }
    ];
    return (
        <>
            <Tabs items={tabsItem} animate/> 
        </>
    );
};
export default SignConsent;
