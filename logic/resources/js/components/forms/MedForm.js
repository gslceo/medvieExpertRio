import React, { useState, useEffect } from "react";
import {
    Form, Input, Button, DatePicker, Space, InputNumber,
    Radio,
    Checkbox,
    Divider,
    Alert,
    Upload,
    Tabs,
    Image,
    Modal,
    notification, 
} from "antd"; 
import { Container, Row, Col, Table } from "react-bootstrap";
import Common from "../includes/Common"; 
import moment from "moment";
import {
    Upload as UploadIcon,
    PersonLock,
    CardChecklist,
} from "react-bootstrap-icons";
import Moment from "react-moment"; 
import SignaturePad from "../SignaturePad";
import SignaturePadNoVaccin from "../SignaturePadNoVaccin";
import dayjs from "dayjs";

const CheckboxGroup = Checkbox.Group; 
const { TextArea } = Input; 

const MedForm = ({ candidat, formType = null, readOnly=0, handler }) => {
    const [errorMessage, setErrorMessage] = useState("");
    const [isFormProcessing, setIsFormProcessing] = useState(false);
    const [form] = Form.useForm();
    const [file, setFile] = useState(null);
    const [showSignaturePad, setShowSignaturePad] = useState(false);
    const [showNoVaccinSignaturePad, setShowNoVaccinSignaturePad] = useState(false); 
    const [signatureIm, setSignatureIm] = useState(candidat.medecine_questions!=null ? candidat.medecine_questions.signature : null);  
    const [signatureNoVaccin, setSignatureNoVaccin] = useState(candidat.medecine_questions!=null ? candidat.medecine_questions.signaturenv : null);  
    
    const [height, setHeight] = useState((candidat.medecine_questions) ? candidat.medecine_questions.height : 0);
    const [weight, setWeight] = useState((candidat.medecine_questions) ? candidat.medecine_questions.weight : 0) ;
 
    const onHeightChange = (v) => {
        setHeight(v); 
        let imc = weight/Math.pow(v*0.01, 2)
        form.setFieldsValue({imc: imc});
    } 
    const onWeightChange = (v) => {
        setWeight(v); 
        let imc = v/Math.pow(height*0.01, 2) ; 
        form.setFieldsValue({imc: imc});  
    } 
    const onFinish = (values) => { 
        setErrorMessage(""); 
        setIsFormProcessing(true); 

        let formData = new FormData();
        formData.append("form_type", formType);   

        //1. Antécédents familiaux
         formData.append("has_heart_disease_high_bp", values.has_heart_disease_high_bp);
         formData.append("has_epilepsy", values.has_epilepsy); 
         formData.append("has_glaucom", values.has_glaucom);
         formData.append("has_diabete", values.has_diabete); 
         formData.append("has_cancer_blood_disease", values.has_cancer_blood_disease);
         formData.append("has_hereditary_disease", values.has_hereditary_disease);
         formData.append("has_breath_disease", values.has_breath_disease);
         formData.append("precisions_ant_family", values.precisions_ant_family);
         
        //2. Antécédents médicaux

         formData.append("has_frequent_headach", values.has_frequent_headach);
         formData.append("has_dizziness", values.has_dizziness);
         formData.append("has_trauma", values.has_trauma);
         formData.append("has_med_epilepsy", values.has_med_epilepsy);
         formData.append("has_mental_trouble", values.has_mental_trouble);
         formData.append("has_heart_trouble", values.has_heart_trouble);
         formData.append("has_hyper_ta", values.has_hyper_ta);
         formData.append("has_asthma", values.has_asthma);
         formData.append("has_tb_pneumonia", values.has_tb_pneumonia);
         formData.append("has_orl_trouble", values.has_orl_trouble);
         formData.append("has_speak_trouble", values.has_speak_trouble);
         formData.append("has_tumor_cancer", values.has_tumor_cancer);
         formData.append("has_skin_trouble", values.has_skin_trouble);
         formData.append("has_bone_disease", values.has_bone_disease);
         formData.append("has_kidney_stones", values.has_kidney_stones);
         formData.append("has_prostate_trouble", values.has_prostate_trouble);
         formData.append("is_pregnant", values.is_pregnant); 
         formData.append("has_gastro_inflammation", values.has_gastro_inflammation);
         formData.append("has_gastro_trouble", values.has_gastro_trouble);
         formData.append("has_rectal_bleed", values.has_rectal_bleed);
         formData.append("has_med_diabete", values.has_med_diabete);
         formData.append("has_thyroid_disease", values.has_thyroid_disease);
         formData.append("has_blood_diseases", values.has_blood_diseases);
         formData.append("has_sti", values.has_sti); 
         formData.append("ant_med_others", values.ant_med_others); 

         formData.append("has_allergy", values.has_allergy);
         formData.append("has_been_hospitalized", values.has_been_hospitalized);
         formData.append("has_done_surgery", values.has_done_surgery);
         formData.append("has_tropical_disease", values.has_tropical_disease);
         formData.append("has_eye_trouble", values.has_eye_trouble);
         formData.append("has_med_cancer_tumor", values.has_med_cancer_tumor); 
         formData.append("is_workspace_harmful", values.is_workspace_harmful);
         formData.append("has_weight_loss", values.has_weight_loss);
         formData.append("precisions_ant_med", values.precisions_ant_med);

        //3. Histoire sociale
         formData.append("is_alcoholic", values.is_alcoholic); 
         formData.append("use_intertainment_drugs", values.use_intertainment_drugs); 
         formData.append("do_sport_hobbies", values.do_sport_hobbies);
         formData.append("smokes_tobacco", values.smokes_tobacco);
         formData.append("alcohol_frequency", values.alcohol_frequency);
         formData.append("alcohol_quantity", values.alcohol_quantity);
         formData.append("cigaret_quantity_day", values.cigaret_quantity_day);
         formData.append("sport_type_frequency", values.sport_type_frequency);
         formData.append("comment_social", values.comment_social);

        //4. Bilan psychologique
         formData.append('has_advise_work_avoid', values.has_advise_work_avoid);
         formData.append("has_attend_psycho_specialist", values.has_attend_psycho_specialist);
         formData.append("is_acrophobic_claustrophobic", values.is_acrophobic_claustrophobic);
         formData.append("has_aknowledge_work_incapacity", values.has_aknowledge_work_incapacity);
         formData.append("has_aknowledge_tasks_security_requirement", values.has_aknowledge_tasks_security_requirement);
         formData.append("has_attempt_suicide", values.has_attempt_suicide);
         formData.append("has_frequent_depression", values.has_frequent_depression);
         formData.append("has_transmitted_thinkings", values.has_transmitted_thinkings);
         formData.append("has_super_powers", values.has_super_powers); 
         formData.append("has_frequent_irritation", values.has_frequent_irritation);
         formData.append("has_frequent_nervous_nocontrol", values.has_frequent_nervous_nocontrol);
         formData.append("is_known_quarrelsome", values.is_known_quarrelsome); 
         formData.append("has_frequent_hustle_nervous", values.has_frequent_hustle_nervous);   
 
        // NEW PSYCO SCREEN

         formData.append("cant_stop_worry", values.cant_stop_worry); 
         formData.append("spend_more_time_home_job", values.spend_more_time_home_job);
         formData.append("is_often_down", values.is_often_down);
         formData.append("sleepless_thinking", values.sleepless_thinking);
         formData.append("cant_concentrate_task", values.cant_concentrate_task);
         formData.append("has_nervous_trouble", values.has_nervous_trouble);
         formData.append("has_nervous_trouble_no_reason", values.has_nervous_trouble_no_reason);
         formData.append("do_people_say_worry", values.do_people_say_worry);
         formData.append("has_muscle_underpressure", values.has_muscle_underpressure);
         formData.append("cant_sit_without_move", values.cant_sit_without_move);
         formData.append("hands_sweat", values.hands_sweat);
         formData.append("has_no_more_pleasure", values.has_no_more_pleasure);
         formData.append("sleepless_at_night", values.sleepless_at_night);
         formData.append("appetite_change", values.appetite_change);
         formData.append("cant_concentrate", values.cant_concentrate);
         formData.append("is_more_worry", values.is_more_worry);
         formData.append("cant_relax", values.cant_relax);
         formData.append("cant_handle_daily", values.cant_handle_daily);
         formData.append("cant_be_friend", values.cant_be_friend);
         formData.append("is_pessimistic", values.is_pessimistic);
         formData.append("feel_lonely", values.feel_lonely);

         formData.append("precisions_psycho", values.precisions_psycho);


        // 5. Respiration/tuberculose
         formData.append("has_frequent_morning_cough", values.has_frequent_morning_cough);
         formData.append("has_frequent_day_night_cough", values.has_frequent_day_night_cough);
         formData.append("has_frequent_mucositis_day_night", values.has_frequent_mucositis_day_night);
         formData.append("has_spit_blood", values.has_spit_blood);
         formData.append("feel_chest_tighten", values.feel_chest_tighten);
         formData.append("is_bothered_shortness_breath", values.is_bothered_shortness_breath);
         formData.append("has_day_worse_shortness_breath", values.has_day_worse_shortness_breath);
         formData.append("has_chest_whistle", values.has_chest_whistle);
         formData.append("has_last_three_years_chest_disease", values.has_last_three_years_chest_disease);
         formData.append("has_chest_injury_surgery", values.has_chest_injury_surgery);
         formData.append("has_heart_disease_tb", values.has_heart_disease_tb);
         formData.append("has_bronchitis_pneumonia_pleurisy", values.has_bronchitis_pneumonia_pleurisy);
         formData.append("has_pulmonary_tb_asthma", values.has_pulmonary_tb_asthma);
         formData.append("precisions_tb", values.precisions_tb);

        //6. 7. Traitement médicamenteux
         formData.append("current_medication_type_dosage", values.current_medication_type_dosage);
         formData.append("allergy_food", values.allergy_food); 
         formData.append("allergy_drug", values.allergy_drug); 
         formData.append("chemical_products", values.chemical_products);
         formData.append("allergy_others", values.allergy_others);

        //New Epworth
         formData.append("epworth_sat_reading", values.epworth_sat_reading);
         formData.append("epworth_watch_tv", values.epworth_watch_tv);
         formData.append("epworth_sat_inactive", values.epworth_sat_inactive);
         formData.append("epworth_car_passenger", values.epworth_car_passenger);
         formData.append("epworth_lay_rest_day", values.epworth_lay_rest_day);
         formData.append("epworth_sat_talk", values.epworth_sat_talk);
         formData.append("epworth_sat_quite_no_alcohol", values.epworth_sat_quite_no_alcohol);
         formData.append("epworth_car_traffic", values.epworth_car_traffic);
         formData.append("epworth_others", values.epworth_others);

        //QUESTIONNAIRE SUR LA SANTÉ AU TRAVAIL 
         formData.append("has_exposed_chemical", values.has_exposed_chemical);
         formData.append("chemical_exposition_delay", values.chemical_exposition_delay);
         formData.append("used_chemical_protection", values.used_chemical_protection);
         formData.append("has_exposed_noise", values.has_exposed_noise);
         formData.append("has_exposed_noise_delay", values.has_exposed_noise_delay);
         formData.append("has_exposed_noise_protection", values.has_exposed_noise_protection);
         formData.append("has_exposed_vibrations", values.has_exposed_vibrations);
         formData.append("has_exposed_vibrations_delay", values.has_exposed_vibrations_delay);
         formData.append("has_exposed_vibrations_protection", values.has_exposed_vibrations_protection);
         formData.append("has_exposed_radioactivity", values.has_exposed_radioactivity);
         formData.append("has_exposed_radioactivity_delay", values.has_exposed_radioactivity_delay);
         formData.append("has_exposed_radioactivity_protections", values.has_exposed_radioactivity_protections);
         formData.append("has_exposed_asbestos_dust", values.has_exposed_asbestos_dust);
         formData.append("has_exposed_asbestos_dust_delay", values.has_exposed_asbestos_dust_delay);
         formData.append("has_exposed_asbestos_dust_protection", values.has_exposed_asbestos_dust_protection);
         formData.append("has_exposed_lead", values.has_exposed_lead);
         formData.append("has_exposed_lead_delay", values.has_exposed_lead_delay);
         formData.append("has_exposed_lead_protection", values.has_exposed_lead_protection);
         formData.append("has_exposed_other_dust", values.has_exposed_other_dust);
         formData.append("has_exposed_other_dust_delay", values.has_exposed_other_dust_delay);
         formData.append("has_exposed_other_dust_protection", values.has_exposed_other_dust_protection);
         formData.append("has_last_year_absent_count", values.has_last_year_absent_count); 
         formData.append("has_last_year_absent_reason", values.has_last_year_absent_reason); 
         formData.append("has_last_year_absent", values.has_last_year_absent);
         formData.append("has_work_injury_inquiry_compensation", values.has_work_injury_inquiry_compensation);
         formData.append("work_injury_reason", values.work_injury_reason); 
         formData.append("work_injury_treatment", values.work_injury_treatment); 
         formData.append("work_injury_stills", values.work_injury_stills);
         formData.append("work_injury_stills_manifestation", values.work_injury_stills_manifestation);
         formData.append("has_work_heavy_engin", values.has_work_heavy_engin);
         formData.append("has_work_lifting_bending", values.has_work_lifting_bending);
         formData.append("has_work_surface_light", values.has_work_surface_light);
         formData.append("has_work_stand_long", values.has_work_stand_long);
         formData.append("has_work_drive_passengers", values.has_work_drive_passengers);
         formData.append("has_work_office", values.has_work_office);
         formData.append("has_work_confined", values.has_work_confined);
         formData.append("has_work_height", values.has_work_height);
         formData.append("has_work_wildlife", values.has_work_wildlife);
         formData.append("has_work_sea", values.has_work_sea);
         formData.append("has_work_underground", values.has_work_underground);
         formData.append("has_work_high_temperature", values.has_work_high_temperature);

        //EXAMEN MÉDICAL PHYSIQUE
         formData.append("height", values.height);
         formData.append("weight", values.weight);
         formData.append("imc", values.imc);
         formData.append("temperature", values.temperature);

         formData.append("is_skin_normal", values.is_skin_normal);
         formData.append("hand_arm_face_skin_infected", values.hand_arm_face_skin_infected);
         formData.append("boil_stye_septic_finger", values.boil_stye_septic_finger);
         formData.append("lymph_node", values.lymph_node);
         formData.append("head_neck", values.head_neck);
         formData.append("eye_normal", values.eye_normal);

         formData.append("eye_flow", values.eye_flow);
         formData.append("nose_normal", values.nose_normal);
         formData.append("throat_normal", values.throat_normal);
         formData.append("teeth_mouth_normal", values.teeth_mouth_normal);
         formData.append("breathe_normal", values.breathe_normal);
         formData.append("cardiovascular_normal", values.cardiovascular_normal);
         formData.append("abdomen_normal", values.abdomen_normal);
         formData.append("hernia_sites", values.hernia_sites);
         formData.append("genitourinary_normal", values.genitourinary_normal);
         formData.append("ends_normal", values.ends_normal);
         formData.append("musculoskeletal_normal", values.musculoskeletal_normal);
         formData.append("neurological_examination", values.neurological_examination);
         formData.append("reflex", values.reflex);
         formData.append("muscular_strength", values.muscular_strength);
         formData.append("sensitivity", values.sensitivity);
         formData.append("romberg_test", values.romberg_test);
         formData.append("comment_clinical_observation", values.comment_clinical_observation);

         formData.append("impression_cognitif", values.impression_cognitif);
         formData.append("impression_comportement", values.impression_comportement);
         formData.append("impression_social", values.impression_social);

        // orl_normal", values.orl_normal);
        
         formData.append("arterial_pressure", values.arterial_pressure);
         formData.append("arterial_pressure_confirmation", values.arterial_pressure_confirmation);  
         formData.append("spo2", values.spo2); 
         formData.append("breathe_frequency", values.breathe_frequency);
         formData.append("cardiac_frequency", values.cardiac_frequency);
         formData.append("heartbeat", values.heartbeat);

        //LABO
        /* glucose", values.glucose);
         blood", values.blood);
         bilirubine", values.bilirubine);
         leucocytes", values.leucocytes);
         cetone", values.cetone);
         proteine", values.proteine);

         blood_formula_normal", values.blood_formula_normal);
         glycemy_normal", values.glycemy_normal);
         uree_normal", values.uree_normal);
         creatine_normal", values.creatine_normal);
         serology_ha_normal", values.serology_ha_normal);
         serology_hb_normal", values.serology_hb_normal);
         selle_normal", values.selle_normal);
         idr_normal", values.idr_normal);
         cholesterol_normal", values.cholesterol_normal);
         triglyceride_normal", values.triglyceride_normal);
         alat_asat_normal", values.alat_asat_normal);
         gamma_gt_normal", values.gamma_gt_normal);

        //DRUG
         amphetamine_positive", values.amphetamine_positive);
         benzodiazepine_positive", values.benzodiazepine_positive);
         cannabinoide_positive", values.cannabinoide_positive);
         opiace_positive", values.opiace_positive);
         cocain_positive", values.cocain_positive);

        //IM
         rest_ecg_normal", values.rest_ecg_normal);
         effort_ecg_normal", values.effort_ecg_normal);
         radio_normal", values.radio_normal);

        //VISION
         chrome_vision_normal", values.chrome_vision_normal);
         woglass_right_far", values.woglass_right_far);
         woglass_right_near", values.woglass_right_near);
         wglass_right", values.wglass_right);
         visual_area_normal", values.visual_area_normal);
         woglass_left_far", values.woglass_left_far);
         woglass_left_near", values.woglass_left_near);
         wglass_left", values.wglass_left);

         cvf_measured", values.cvf_measured);
         vems_one_measured", values.vems_one_measured);
         vems_percent_measured", values.vems_percent_measured);
         cvf_forecasted", values.cvf_forecasted);
         vems_one_forecasted", values.vems_one_forecasted);
         vems_percent_forcasted", values.vems_percent_forcasted);
         cvf_percent_forcasted", values.cvf_percent_forcasted);
         vems_one_percent_forcasted", values.vems_one_percent_forcasted);
         vems_percent_percent_forcasted", values.vems_percent_percent_forcasted);
         comments_spiro", values.comments_spiro);

         left_ear_normal", values.left_ear_normal);
         left_ear_comment", values.left_ear_comment);
         right_ear_normal", values.right_ear_normal);
         right_ear_comments", values.right_ear_comments);
         ipa", values.ipa);

         immuned_yf", values.immuned_yf);
         immuned_yf_date", values.immuned_yf_date);
         immuned_yf_comments", values.immuned_yf_comments);
         immuned_ha", values.immuned_ha);
         immuned_ha_date", values.immuned_ha_date);
         immuned_ha_comments", values.immuned_ha_comments);
         immuned_hb", values.immuned_hb);
         immuned_hb_date", values.immuned_hb_date);
         immuned_hb_comments", values.immuned_hb_comments);
         immuned_typhoid", values.immuned_typhoid) ; 
         immuned_typhoid_date", values.immuned_typhoid_date);
         immuned_typhoid_comments", values.immuned_typhoid_comments);
         immuned_meningite", values.immuned_meningite);
         immuned_meningite_date", values.immuned_meningite_date);
         immuned_meningite_comments", values.immuned_meningite_comments);
         immuned_diph", values.immuned_diph);
         immuned_diph_date", values.immuned_diph_date);
         immuned_diph_comments", values.immuned_diph_comments);
         immuned_teta", values.immuned_teta);
         immuned_teta_date", values.immuned_teta_date);
         immuned_teta_comments", values.immuned_teta_comments);
         immuned_covid", values.immuned_covid);
         immuned_covid_date", values.immuned_covid_date);
         immuned_covid_comments", values.immuned_covid_comments);
         immuned_polio", values.immuned_polio);
         immuned_polio_date", values.immuned_polio_date);
         immuned_polio_comments", values.immuned_polio_comments);
         immuned_menin", values.immuned_menin);
         immuned_menin_date", values.immuned_menin_date);
         immuned_menin_comments", values.immuned_menin_comments);
         immuned_rage", values.immuned_rage);
         immuned_rage_date", values.immuned_rage_date); 
         immuned_rage_comments", values.immuned_rage_comments);
    */
         formData.append("user_id", Common.currentUser.id);
         formData.append("customer_id", candidat.id);

        axios
            .post(Common.baseApiUrl + "setmedicalcheck", formData)
            .then((response) => { 
                if (response.data.status == 200) {
                    handler();
                } else {
                    notification.error({message: "Erreur", description: response.data.message});
                }
            })
            .catch((error) => {
                notification.error({message: "Erreur", description:"Une erreur est survenue "+error.toString()});
            })
            .finally(() => {
                setIsFormProcessing(false);
            });
    };
    useEffect(() => {
        if (candidat.medecine_questions_id != null) {
            form.setFieldsValue({
                has_heart_disease_high_bp: candidat.medecine_questions.has_heart_disease_high_bp,
                has_epilepsy: candidat.medecine_questions.has_epilepsy, 
                has_glaucom: candidat.medecine_questions.has_glaucom,
                has_diabete: candidat.medecine_questions.has_diabete,
                has_cancer_blood_disease: candidat.medecine_questions.has_cancer_blood_disease,
                has_hereditary_disease: candidat.medecine_questions.has_hereditary_disease,
                has_breath_disease: candidat.medecine_questions.has_breath_disease,
                precisions_ant_family: candidat.medecine_questions.precisions_ant_family,
                
                has_frequent_headach: candidat.medecine_questions.has_frequent_headach,
                has_dizziness: candidat.medecine_questions.has_dizziness,
                has_trauma: candidat.medecine_questions.has_trauma,

                has_med_epilepsy: candidat.medecine_questions.has_med_epilepsy,
                has_mental_trouble: candidat.medecine_questions.has_mental_trouble,
                has_heart_trouble: candidat.medecine_questions.has_heart_trouble,
                has_hyper_ta: candidat.medecine_questions.has_hyper_ta,
                has_asthma: candidat.medecine_questions.has_asthma,
                has_tb_pneumonia: candidat.medecine_questions.has_tb_pneumonia,
                has_orl_trouble: candidat.medecine_questions.has_orl_trouble,
                has_speak_trouble: candidat.medecine_questions.has_speak_trouble,
                has_tumor_cancer: candidat.medecine_questions.has_tumor_cancer,
                has_skin_trouble: candidat.medecine_questions.has_skin_trouble,
                has_bone_disease: candidat.medecine_questions.has_bone_disease,
                has_kidney_stones: candidat.medecine_questions.has_kidney_stones,
                has_prostate_trouble: candidat.medecine_questions.has_prostate_trouble,
                is_pregnant: candidat.medecine_questions.is_pregnant,
                has_gastro_inflammation: candidat.medecine_questions.has_gastro_inflammation,
                has_gastro_trouble: candidat.medecine_questions.has_gastro_trouble,
                has_rectal_bleed: candidat.medecine_questions.has_rectal_bleed,
                has_med_diabete: candidat.medecine_questions.has_med_diabete,
                has_thyroid_disease: candidat.medecine_questions.has_thyroid_disease,
                has_blood_diseases: candidat.medecine_questions.has_blood_diseases,
                has_sti: candidat.medecine_questions.has_sti,
                ant_med_others: candidat.medecine_questions.ant_med_others,
                
                has_allergy: candidat.medecine_questions.has_allergy,
                has_been_hospitalized: candidat.medecine_questions.has_been_hospitalized,
                has_done_surgery: candidat.medecine_questions.has_done_surgery,
                has_tropical_disease: candidat.medecine_questions.has_tropical_disease,
                has_eye_trouble: candidat.medecine_questions.has_eye_trouble,
                has_med_cancer_tumor: candidat.medecine_questions.has_med_cancer_tumor,
                is_workspace_harmful: candidat.medecine_questions.is_workspace_harmful,
                has_weight_loss: candidat.medecine_questions.has_weight_loss,
                precisions_ant_med: candidat.medecine_questions.precisions_ant_med,

                is_alcoholic: candidat.medecine_questions.is_alcoholic,
                use_intertainment_drugs: candidat.medecine_questions.use_intertainment_drugs,
                do_sport_hobbies: candidat.medecine_questions.do_sport_hobbies,
                smokes_tobacco: candidat.medecine_questions.smokes_tobacco,
                alcohol_frequency: candidat.medecine_questions.alcohol_frequency,
                alcohol_quantity: candidat.medecine_questions.alcohol_quantity,
                cigaret_quantity_day: candidat.medecine_questions.cigaret_quantity_day,
                sport_type_frequency: candidat.medecine_questions.sport_type_frequency,
                comment_social: candidat.medecine_questions.comment_social,

                //OLD PSYCHO CREEN
                has_advise_work_avoid: candidat.medecine_questions.has_advise_work_avoid,
                has_nervous_trouble: candidat.medecine_questions.has_nervous_trouble,
                has_nervous_trouble_no_reason: candidat.medecine_questions.has_nervous_trouble_no_reason,
                has_attend_psycho_specialist: candidat.medecine_questions.has_attend_psycho_specialist,
                is_acrophobic_claustrophobic: candidat.medecine_questions.is_acrophobic_claustrophobic,
                has_aknowledge_work_incapacity: candidat.medecine_questions.has_aknowledge_work_incapacity,
                has_aknowledge_tasks_security_requirement: candidat.medecine_questions.has_aknowledge_tasks_security_requirement,
                has_attempt_suicide: candidat.medecine_questions.has_attempt_suicide,
                has_frequent_depression: candidat.medecine_questions.has_frequent_depression,
                has_transmitted_thinkings: candidat.medecine_questions.has_transmitted_thinkings,
                has_super_powers: candidat.medecine_questions.has_super_powers,
                has_frequent_irritation: candidat.medecine_questions.has_frequent_irritation,           
                has_frequent_nervous_nocontrol: candidat.medecine_questions.has_frequent_nervous_nocontrol,           
                is_known_quarrelsome: candidat.medecine_questions.is_known_quarrelsome,           
                has_frequent_hustle_nervous: candidat.medecine_questions.has_frequent_hustle_nervous,           
                precisions_psycho: candidat.medecine_questions.precisions_psycho,
                
                // NEW PSYCO SCREEN

                 cant_stop_worry: candidat.medecine_questions.cant_stop_worry,
                 spend_more_time_home_job: candidat.medecine_questions.spend_more_time_home_job,
                 sleepless_thinking: candidat.medecine_questions.sleepless_thinking,
                 is_often_down: candidat.medecine_questions.is_often_down,
                 sleepless_thinking: candidat.medecine_questions.sleepless_thinking,
                 cant_concentrate_task: candidat.medecine_questions.cant_concentrate_task,
                 has_nervous_trouble: candidat.medecine_questions.has_nervous_trouble,
                 has_nervous_trouble_no_reason: candidat.medecine_questions.has_nervous_trouble_no_reason,
                 do_people_say_worry: candidat.medecine_questions.do_people_say_worry,
                 has_muscle_underpressure: candidat.medecine_questions.has_muscle_underpressure,
                 cant_sit_without_move: candidat.medecine_questions.cant_sit_without_move,
                 hands_sweat: candidat.medecine_questions.hands_sweat,
                 has_no_more_pleasure: candidat.medecine_questions.has_no_more_pleasure,
                 sleepless_at_night: candidat.medecine_questions.sleepless_at_night,
                 appetite_change: candidat.medecine_questions.appetite_change,
                 cant_concentrate: candidat.medecine_questions.cant_concentrate,
                 is_more_worry: candidat.medecine_questions.is_more_worry,
                 cant_relax: candidat.medecine_questions.cant_relax,
                 cant_handle_daily: candidat.medecine_questions.cant_handle_daily,
                 cant_be_friend: candidat.medecine_questions.cant_be_friend,
                 is_pessimistic: candidat.medecine_questions.is_pessimistic,
                 feel_lonely: candidat.medecine_questions.feel_lonely,
                 precisions_psycho: candidat.medecine_questions.precisions_psycho,
        
                        //New Epworth
                 epworth_sat_reading: candidat.medecine_questions.epworth_sat_reading,
                 epworth_watch_tv: candidat.medecine_questions.epworth_watch_tv,
                 epworth_sat_inactive: candidat.medecine_questions.epworth_sat_inactive,
                 epworth_car_passenger: candidat.medecine_questions.epworth_car_passenger,
                 epworth_lay_rest_day: candidat.medecine_questions.epworth_lay_rest_day,
                 epworth_sat_talk: candidat.medecine_questions.epworth_sat_talk,
                 epworth_sat_quite_no_alcohol: candidat.medecine_questions.epworth_sat_quite_no_alcohol,
                 epworth_car_traffic: candidat.medecine_questions.epworth_car_traffic,
                 epworth_others: candidat.medecine_questions.epworth_others,

                has_frequent_morning_cough: candidat.medecine_questions.has_frequent_morning_cough,           
                has_frequent_day_night_cough: candidat.medecine_questions.has_frequent_day_night_cough,           
                has_frequent_mucositis_day_night: candidat.medecine_questions.has_frequent_mucositis_day_night,           
                has_spit_blood: candidat.medecine_questions.has_spit_blood,
                feel_chest_tighten: candidat.medecine_questions.feel_chest_tighten,
                is_bothered_shortness_breath: candidat.medecine_questions.is_bothered_shortness_breath,
                has_day_worse_shortness_breath: candidat.medecine_questions.has_day_worse_shortness_breath,
                has_chest_whistle: candidat.medecine_questions.has_chest_whistle,
                has_last_three_years_chest_disease: candidat.medecine_questions.has_last_three_years_chest_disease,
                has_chest_injury_surgery: candidat.medecine_questions.has_chest_injury_surgery,
                has_heart_disease_tb: candidat.medecine_questions.has_heart_disease_tb,
                has_bronchitis_pneumonia_pleurisy: candidat.medecine_questions.has_bronchitis_pneumonia_pleurisy,
                has_pulmonary_tb_asthma: candidat.medecine_questions.has_pulmonary_tb_asthma,
                precisions_tb: candidat.medecine_questions.precisions_tb,


                current_medication_type_dosage: candidat.medecine_questions.current_medication_type_dosage,
                allergy_food: candidat.medecine_questions.allergy_food,           
                allergy_drug: candidat.medecine_questions.allergy_drug,           
                chemical_products: candidat.medecine_questions.chemical_products,           
                allergy_others: candidat.medecine_questions.allergy_others,    

                has_exposed_chemical: candidat.medecine_questions.has_exposed_chemical,           
                chemical_exposition_delay: candidat.medecine_questions.chemical_exposition_delay,           
                used_chemical_protection: candidat.medecine_questions.used_chemical_protection,           
                has_exposed_noise: candidat.medecine_questions.has_exposed_noise,
                has_exposed_noise_delay: candidat.medecine_questions.has_exposed_noise_delay,
                has_exposed_noise_protection: candidat.medecine_questions.has_exposed_noise_protection,
                has_exposed_vibrations: candidat.medecine_questions.has_exposed_vibrations,
                has_exposed_vibrations_delay: candidat.medecine_questions.has_exposed_vibrations_delay,
                has_exposed_vibrations_protection: candidat.medecine_questions.has_exposed_vibrations_protection,
                has_exposed_radioactivity: candidat.medecine_questions.has_exposed_radioactivity,
                has_exposed_radioactivity_delay: candidat.medecine_questions.has_exposed_radioactivity_delay,
                has_exposed_radioactivity_protections: candidat.medecine_questions.has_exposed_radioactivity_protections,
                has_exposed_asbestos_dust: candidat.medecine_questions.has_exposed_asbestos_dust,
                has_exposed_asbestos_dust_delay: candidat.medecine_questions.has_exposed_asbestos_dust_delay,
                has_exposed_asbestos_dust_protection: candidat.medecine_questions.has_exposed_asbestos_dust_protection,
                has_exposed_lead: candidat.medecine_questions.has_exposed_lead,
                has_exposed_lead_delay: candidat.medecine_questions.has_exposed_lead_delay,
                has_exposed_lead_protection: candidat.medecine_questions.has_exposed_lead_protection,
                has_exposed_other_dust: candidat.medecine_questions.has_exposed_other_dust,
                has_exposed_other_dust_delay: candidat.medecine_questions.has_exposed_other_dust_delay,
                has_exposed_other_dust_protection: candidat.medecine_questions.has_exposed_other_dust_protection,
                has_last_year_absent_count: candidat.medecine_questions.has_last_year_absent_count,
                has_last_year_absent_reason: candidat.medecine_questions.has_last_year_absent_reason,
                has_last_year_absent: candidat.medecine_questions.has_last_year_absent,
                has_work_injury_inquiry_compensation: candidat.medecine_questions.has_work_injury_inquiry_compensation,
                work_injury_reason: candidat.medecine_questions.work_injury_reason,
                work_injury_treatment: candidat.medecine_questions.work_injury_treatment,
                work_injury_stills: candidat.medecine_questions.work_injury_stills,
                work_injury_stills_manifestation: candidat.medecine_questions.work_injury_stills_manifestation,
                has_work_heavy_engin: candidat.medecine_questions.has_work_heavy_engin,
                has_work_lifting_bending: candidat.medecine_questions.has_work_lifting_bending,
                has_work_surface_light: candidat.medecine_questions.has_work_surface_light,
                has_work_stand_long: candidat.medecine_questions.has_work_stand_long,
                has_work_drive_passengers: candidat.medecine_questions.has_work_drive_passengers,
                has_work_office: candidat.medecine_questions.has_work_office,
                has_work_confined: candidat.medecine_questions.has_work_confined,
                has_work_height: candidat.medecine_questions.has_work_height,
                has_work_wildlife: candidat.medecine_questions.has_work_wildlife,
                has_work_sea: candidat.medecine_questions.has_work_sea,           
                has_work_underground: candidat.medecine_questions.has_work_underground,           
                has_work_high_temperature: candidat.medecine_questions.has_work_high_temperature, 

                //EXAMEN MÉDICAL PHYSIQUE
                 height: candidat.medecine_questions.height,
                 weight: candidat.medecine_questions.weight,
                 imc: candidat.medecine_questions.imc,
                 temperature: candidat.medecine_questions.temperature,

                 is_skin_normal: candidat.medecine_questions.is_skin_normal,
                 hand_arm_face_skin_infected: candidat.medecine_questions.hand_arm_face_skin_infected,
                 boil_stye_septic_finger: candidat.medecine_questions.boil_stye_septic_finger,
                 lymph_node: candidat.medecine_questions.lymph_node,
                 head_neck: candidat.medecine_questions.head_neck,
                 eye_normal: candidat.medecine_questions.eye_normal,

                 eye_flow: candidat.medecine_questions.eye_flow,
                 nose_normal: candidat.medecine_questions.nose_normal,
                 throat_normal: candidat.medecine_questions.throat_normal,
                 teeth_mouth_normal: candidat.medecine_questions.teeth_mouth_normal,
                 breathe_normal: candidat.medecine_questions.breathe_normal,
                 cardiovascular_normal: candidat.medecine_questions.cardiovascular_normal,
                 abdomen_normal: candidat.medecine_questions.abdomen_normal,
                 hernia_sites: candidat.medecine_questions.hernia_sites,
                 genitourinary_normal: candidat.medecine_questions.genitourinary_normal, 
                 ends_normal: candidat.medecine_questions.ends_normal, 
                 musculoskeletal_normal: candidat.medecine_questions.musculoskeletal_normal, 
                 neurological_examination: candidat.medecine_questions.neurological_examination, 
                 reflex: candidat.medecine_questions.reflex, 
                 muscular_strength: candidat.medecine_questions.muscular_strength,  
                 sensitivity: candidat.medecine_questions.sensitivity, 
                 romberg_test: candidat.medecine_questions.romberg_test,  
                 comment_clinical_observation: candidat.medecine_questions.comment_clinical_observation, 

                 
        
                 arterial_pressure: candidat.medecine_questions.arterial_pressure,
                 arterial_pressure_confirmation: candidat.medecine_questions.arterial_pressure_confirmation,
                 spo2: candidat.medecine_questions.spo2,
                 breathe_frequency: candidat.medecine_questions.breathe_frequency,
                 cardiac_frequency: candidat.medecine_questions.cardiac_frequency,
                 heartbeat: candidat.medecine_questions.heartbeat,

                impression_cognitif: candidat.medecine_questions.impression_cognitif,
                impression_comportement : candidat.medecine_questions.impression_comportement,
                impression_social : candidat.medecine_questions.impression_social, 

                //LABO
                glucose  : candidat.medecine_questions.glucose,
                blood  : candidat.medecine_questions.blood,
                bilirubine  : candidat.medecine_questions.bilirubine,
                leucocytes  : candidat.medecine_questions.leucocytes,
                cetone  : candidat.medecine_questions.cetone,
                proteine  : candidat.medecine_questions.proteine,

                blood_formula_normal  : candidat.medecine_questions.blood_formula_normal,
                glycemy_normal  : candidat.medecine_questions.glycemy_normal,
                uree_normal  : candidat.medecine_questions.uree_normal,
                creatine_normal  : candidat.medecine_questions.creatine_normal,
                serology_ha_normal  : candidat.medecine_questions.serology_ha_normal,
                serology_hb_normal  : candidat.medecine_questions.serology_hb_normal,
                selle_normal  : candidat.medecine_questions.selle_normal,
                idr_normal  : candidat.medecine_questions.idr_normal,
                cholesterol_normal  : candidat.medecine_questions.cholesterol_normal,
                triglyceride_normal  : candidat.medecine_questions.triglyceride_normal,
                alat_asat_normal  : candidat.medecine_questions.alat_asat_normal,
                gamma_gt_normal  : candidat.medecine_questions.gamma_gt_normal,

                //DRUG
                amphetamine_positive  : candidat.medecine_questions.amphetamine_positive,
                benzodiazepine_positive  : candidat.medecine_questions.benzodiazepine_positive,
                cannabinoide_positive  : candidat.medecine_questions.cannabinoide_positive,
                opiace_positive  : candidat.medecine_questions.opiace_positive,
                cocain_positive  : candidat.medecine_questions.cocain_positive,

                //IM
                rest_ecg_normal  : candidat.medecine_questions.rest_ecg_normal,
                effort_ecg_normal  : candidat.medecine_questions.effort_ecg_normal,
                radio_normal  : candidat.medecine_questions.radio_normal,

                //VISION
                chrome_vision_normal  : candidat.medecine_questions.chrome_vision_normal,
                woglass_right_far  : candidat.medecine_questions.woglass_right_far,
                woglass_right_near  : candidat.medecine_questions.woglass_right_near,
                wglass_right  : candidat.medecine_questions.wglass_right,
                visual_area_normal  : candidat.medecine_questions.visual_area_normal,
                woglass_left_far  : candidat.medecine_questions.woglass_left_far,
                woglass_left_near  : candidat.medecine_questions.woglass_left_near,
                wglass_left  : candidat.medecine_questions.wglass_left,

                cvf_measured  : candidat.medecine_questions.cvf_measured,
                vems_one_measured  : candidat.medecine_questions.vems_one_measured,
                vems_percent_measured  : candidat.medecine_questions.vems_percent_measured,
                cvf_forecasted  : candidat.medecine_questions.cvf_forecasted,
                vems_one_forecasted  : candidat.medecine_questions.vems_one_forecasted,
                vems_percent_forcasted  : candidat.medecine_questions.vems_percent_forcasted,
                cvf_percent_forcasted  : candidat.medecine_questions.cvf_percent_forcasted,
                vems_one_percent_forcasted  : candidat.medecine_questions.vems_one_percent_forcasted,
                vems_percent_percent_forcasted  : candidat.medecine_questions.vems_percent_percent_forcasted,
                comments_spiro  : candidat.medecine_questions.comments_spiro,

                left_ear_normal  : candidat.medecine_questions.left_ear_normal,
                left_ear_comment  : candidat.medecine_questions.left_ear_comment,
                right_ear_normal  : candidat.medecine_questions.right_ear_normal,
                right_ear_comments  : candidat.medecine_questions.right_ear_comments,
                ipa  : candidat.medecine_questions.ipa,

                immuned_yf  : candidat.medecine_questions.immuned_yf,
                immuned_yf_date  : candidat.medecine_questions.immuned_yf_date != null && dayjs(candidat.medecine_questions.immuned_yf_date),
                immuned_yf_comments  : candidat.medecine_questions.immuned_yf_comments, 
                immuned_ha  : candidat.medecine_questions.immuned_ha,
                immuned_ha_date  : candidat.medecine_questions.immuned_ha_date != null && dayjs(candidat.medecine_questions.immuned_ha_date),
                immuned_ha_comments  : candidat.medecine_questions.immuned_ha_comments, 
                immuned_hb  : candidat.medecine_questions.immuned_hb,
                immuned_hb_date  : candidat.medecine_questions.immuned_hb_date != null && dayjs(candidat.medecine_questions.immuned_hb_date),  
                immuned_hb_comments  : candidat.medecine_questions.immuned_hb_comments,
                immuned_typhoid  : candidat.medecine_questions.immuned_typhoid, 
                immuned_typhoid_date  : candidat.medecine_questions.immuned_typhoid_date != null && dayjs(candidat.medecine_questions.immuned_typhoid_date),
                immuned_typhoid_comments  : candidat.medecine_questions.immuned_typhoid_comments, 
                immuned_meningite  : candidat.medecine_questions.immuned_meningite, 
                immuned_meningite_date  : candidat.medecine_questions.immuned_meningite_date != null && dayjs(candidat.medecine_questions.immuned_meningite_date),
                immuned_meningite_comments  : candidat.medecine_questions.immuned_meningite_comments,
                immuned_diph  : candidat.medecine_questions.immuned_diph,
                immuned_diph_date  : candidat.medecine_questions.immuned_diph_date != null && dayjs(candidat.medecine_questions.immuned_diph_date), 
                immuned_diph_comments  : candidat.medecine_questions.immuned_diph_comments,
                immuned_teta  : candidat.medecine_questions.immuned_teta,
                immuned_teta_date  : candidat.medecine_questions.immuned_teta_date != null && dayjs(candidat.medecine_questions.immuned_teta_date),
                immuned_teta_comments  : candidat.medecine_questions.immuned_teta_comments, 
                immuned_covid  : candidat.medecine_questions.immuned_covid,
                immuned_covid_date  : candidat.medecine_questions.immuned_covid_date != null && dayjs(candidat.medecine_questions.immuned_covid_date),
                immuned_covid_comments  : candidat.medecine_questions.immuned_covid_comments,
                immuned_polio  : candidat.medecine_questions.immuned_polio,
                immuned_polio_date  : candidat.medecine_questions.immuned_polio_date != null && dayjs(candidat.medecine_questions.immuned_polio_date),
                immuned_polio_comments  : candidat.medecine_questions.immuned_polio_comments,
                immuned_menin  : candidat.medecine_questions.immuned_menin,
                immuned_menin_date  : candidat.medecine_questions.immuned_menin_date != null && dayjs(candidat.medecine_questions.immuned_menin_date),
                immuned_menin_comments  : candidat.medecine_questions.immuned_menin_comments,
                immuned_rage  : candidat.medecine_questions.immuned_rage,  
                immuned_rage_date  : candidat.medecine_questions.immuned_rage_date != null && dayjs(candidat.medecine_questions.immuned_rage_date),
                immuned_rage_comments  : candidat.medecine_questions.immuned_rage_comments,
            }); 
        } else {
            form.setFieldsValue({
                has_heart_disease_high_bp: 0,
                has_epilepsy: 0,
                has_glaucom: 0,
                has_diabete: 0,
                has_cancer_blood_disease: 0,
                has_hereditary_disease: 0,
                has_breath_disease: 0,
                precisions_ant_family: "",
                
                has_frequent_headach: 0,
                has_dizziness: 0, 
                has_trauma: 0,
                has_med_epilepsy: 0,
                has_mental_trouble: 0,
                has_heart_trouble: 0,
                has_hyper_ta: 0,
                has_asthma : 0,
                has_tb_pneumonia: 0,
                has_orl_trouble: 0,
                has_speak_trouble: 0,
                has_tumor_cancer: 0,
                has_skin_trouble: 0,
                has_bone_disease: 0,
                has_kidney_stones: 0,
                has_prostate_trouble: 0,
                is_pregnant: 0,
                has_gastro_inflammation: 0,
                has_gastro_trouble: 0,
                has_rectal_bleed: 0,
                has_med_diabete: 0,
                has_thyroid_disease: 0,
                has_blood_diseases: 0,
                has_sti: 0,
                ant_med_others: "",
                
                has_allergy: 0,
                has_been_hospitalized: 0,
                has_done_surgery: 0,
                has_tropical_disease: 0,
                has_eye_trouble: 0,
                has_med_cancer_tumor: 0,
                is_workspace_harmful: 0,
                has_weight_loss: 0,
                precisions_ant_med: "",

                is_alcoholic: 0,
                use_intertainment_drugs: 0,
                do_sport_hobbies: 1,
                smokes_tobacco: 0,
                alcohol_frequency: "",
                alcohol_quantity: "",
                cigaret_quantity_day: "",
                sport_type_frequency: "",
                comment_social: "",

                //old psycho
                has_advise_work_avoid: 0,
                has_nervous_trouble: 0, 
                has_attend_psycho_specialist: 0,
                is_acrophobic_claustrophobic: 0,
                has_aknowledge_work_incapacity: 0, 
                has_aknowledge_tasks_security_requirement: 1,
                has_attempt_suicide: 0,  
                has_frequent_depression: 0,
                has_transmitted_thinkings: 0,
                has_super_powers: 0, 
                has_frequent_irritation: 0,           
                has_frequent_nervous_nocontrol: 0,           
                is_known_quarrelsome: 0,            
                has_frequent_hustle_nervous: 0,           
                precisions_psycho: "", 

                //NEW PSYCO SCREEN
                cant_stop_worry: 0,
                spend_more_time_home_job: 0,
                sleepless_thinking: 0,
                is_often_down: 0,
                sleepless_thinking: 0,
                cant_concentrate_task: 0,
                has_nervous_trouble: 0, 
                has_nervous_trouble_no_reason: 0,
                do_people_say_worry: 0, 
                has_muscle_underpressure: 0,
                cant_sit_without_move: 0,
                hands_sweat: 0, 
                has_no_more_pleasure: 0,
                sleepless_at_night: 0,
                appetite_change: 0,
                cant_concentrate: 0,
                is_more_worry: 0,
                cant_relax: 0,
                cant_handle_daily: 0,
                cant_be_friend: 0,
                is_pessimistic: 0,
                feel_lonely: 0,
                precisions_psycho: '',
       
                       //New Epworth
                epworth_sat_reading: 0,
                epworth_watch_tv: 0,
                epworth_sat_inactive: 0,
                epworth_car_passenger: 0,
                epworth_lay_rest_day: 0, 
                epworth_sat_talk: 0,
                epworth_sat_quite_no_alcohol: 0,
                epworth_car_traffic: 0,
                epworth_others: 0,
                
                
                has_frequent_morning_cough: 0,           
                has_frequent_day_night_cough: 0,           
                has_frequent_mucositis_day_night: 0,           
                has_spit_blood: 0,
                feel_chest_tighten: 0,
                is_bothered_shortness_breath: 0,
                has_day_worse_shortness_breath: 0,
                has_chest_whistle: 0,
                has_last_three_years_chest_disease: 0,
                has_chest_injury_surgery: 0,
                has_heart_disease_tb: 0,
                has_bronchitis_pneumonia_pleurisy: 0,
                has_pulmonary_tb_asthma: 0,
                precisions_tb: "",


                current_medication_type_dosage: "",
                allergy_food: "",           
                allergy_drug: "",           
                chemical_products: "",           
                allergy_others: "",    

                has_exposed_chemical: 0,           
                chemical_exposition_delay: "",           
                used_chemical_protection: 0,           
                has_exposed_noise: 0,
                has_exposed_noise_delay:"",
                has_exposed_noise_protection: 0,
                has_exposed_vibrations: 0,
                has_exposed_vibrations_delay: "",
                has_exposed_vibrations_protection: 0,
                has_exposed_radioactivity: 0,
                has_exposed_radioactivity_delay: "",
                has_exposed_radioactivity_protections: 0,
                has_exposed_asbestos_dust: 0,
                has_exposed_asbestos_dust_delay: "",
                has_exposed_asbestos_dust_protection: 0,
                has_exposed_lead: 0,
                has_exposed_lead_delay: "",
                has_exposed_lead_protection: 0,
                has_exposed_other_dust: 0,
                has_exposed_other_dust_delay: "",
                has_exposed_other_dust_protection: 0,
                has_last_year_absent_count: 0,
                has_last_year_absent_reason: "",
                has_last_year_absent: 0,
                has_work_injury_inquiry_compensation: 0,
                work_injury_reason: "",
                work_injury_treatment: "",
                work_injury_stills: 0,
                work_injury_stills_manifestation:"",
                has_work_heavy_engin: 0,
                has_work_lifting_bending: 0,
                has_work_surface_light: 0,
                has_work_stand_long: 0,
                has_work_drive_passengers: 0,
                has_work_office: 0,
                has_work_confined: 0,
                has_work_height: 0,
                has_work_wildlife: 0,
                has_work_sea: 0,           
                has_work_underground: 0,           
                has_work_high_temperature: 0, 

                //EXAMEN MÉDICAL PHYSIQUE
                height: 0,
                weight: 0,
                imc: 0,
                temperature: 0,

                is_skin_normal: 1,
                hand_arm_face_skin_infected: 1,
                boil_stye_septic_finger: 1,
                lymph_node: 1,
                head_neck: 1,
                eye_normal: 1,

                eye_flow: 1,
                nose_normal: 1,
                throat_normal: 1, 
                teeth_mouth_normal: 1,
                breathe_normal: 1,
                cardiovascular_normal: 1,
                abdomen_normal: 1,
                hernia_sites: 1,
                genitourinary_normal: 1,
                ends_normal: 1,
                musculoskeletal_normal: 1,
                neurological_examination: 1,
                reflex: 1,
                muscular_strength: 1,
                sensitivity: 1,
                romberg_test: 1,
                comment_clinical_observation: '',
       
                arterial_pressure: 0,
                arterial_pressure_confirmation: 0,
                spo2: 0,
                breathe_frequency: 0,
                cardiac_frequency: 0,
                heartbeat: 0,

                glucose  :  "",
                blood  :  "",
                bilirubine  :  "",
                leucocytes  :  "",
                cetone  :  "",
                proteine  :  "",

                blood_formula_normal  :  1,
                glycemy_normal  :  1,
                uree_normal  :  1,
                creatine_normal  :  1,
                serology_ha_normal  :  1,
                serology_hb_normal  :  1,
                selle_normal  :  1,
                idr_normal  :  1,
                cholesterol_normal  :  1,
                triglyceride_normal  :  1,
                alat_asat_normal  :  1,
                gamma_gt_normal  :  1,

                impression_cognitif: '',
                impression_comportement: '', 
                impression_social: '',

                //DRUG
                amphetamine_positive  :  0,
                benzodiazepine_positive  :  0,
                cannabinoide_positive  :  0,
                opiace_positive  :  0,
                cocain_positive  :  0,

                //IM
                rest_ecg_normal  :  1,
                effort_ecg_normal  :  1,
                radio_normal  :  1,

                //VISION
                chrome_vision_normal  :  1,
                woglass_right_far  :  "",
                woglass_right_near  :  "",
                wglass_right  :  "",
                visual_area_normal  :  1,
                woglass_left_far  :  "",
                woglass_left_near  :  "",
                wglass_left  :  "",

                cvf_measured  :  "",
                vems_one_measured  :  "",
                vems_percent_measured  :  "",
                cvf_forecasted  :  "",
                vems_one_forecasted  :  "",
                vems_percent_forcasted  :  "",
                cvf_percent_forcasted  :  "",
                vems_one_percent_forcasted  :  "",
                vems_percent_percent_forcasted  :  "",
                comments_spiro  :  "",
 
                left_ear_normal  :  1, 
                left_ear_comment  :  1,
                right_ear_normal  :  1,
                right_ear_comments  :  "",
                ipa  :  "",

                immuned_yf  :  0,
                immuned_yf_comments  :  "",
                immuned_ha  :  0,
                immuned_ha_comments  :  "",
                immuned_hb  :  0,
                immuned_hb_comments  :  "",
                immuned_typhoid  :  0, 
                immuned_typhoid_comments  :  "",
                immuned_meningite  :  0,
                immuned_meningite_comments  :  "",
                immuned_diph  :  0,
                immuned_diph_comments  :  "",
                immuned_teta  :  0,
                immuned_teta_comments  :  "",
                immuned_covid  :  0,
                immuned_covid_comments  :  "",
                immuned_polio  :  0,
                immuned_polio_comments  :  "",
                immuned_menin  :  0,
                immuned_menin_comments  :  "",
                immuned_rage  :  0,
                immuned_rage_comments  :  "",
            });
        }
    }, []);
 
    const tabItems = [
        {
            label: (
                <b>
                    <CardChecklist size={23} /> QUESTIONNAIRE 
                </b>
            ),
            key: 2,
            children: (
                <> 
                    <Container>
                        <div className="consultation-print">
                        {/*<Row>
                            <Col> 
                                 {candidat.company.protocole == "rio" ?
                                    <div>
                                        {candidat.category == 'B1' && 
                                            <div className="consultation-header">
                                                <img src="/drawables/b1h.png" alt="Header" />
                                            </div>
                                        }
                                        {candidat.category == 'B2' && 
                                            <div className="consultation-header">
                                                <img src="/drawables/b2h.png" alt="Header" />
                                            </div>
                                        }
                                        {candidat.category == 'B3' && 
                                            <div className="consultation-header">
                                                <img src="/drawables/b3h.png" alt="Header" />
                                            </div>
                                        }
                                        {candidat.category == 'B4' && 
                                            <div className="consultation-header">
                                                <img src="/drawables/b4h.png" alt="Header" />
                                            </div>
                                        }
                                        {candidat.category == 'A1' && 
                                            <div className="consultation-header">
                                                <img src="/drawables/a1h.png" alt="Header" />
                                            </div>
                                        }
                                        {candidat.category == 'A2' && 
                                            <div className="consultation-header">
                                                <img src="/drawables/a2h.png" alt="Header" />
                                            </div>
                                        }
                                        {candidat.category == 'B5' && 
                                            <div className="consultation-header">
                                                <img src="/drawables/b5h.png" alt="Header" />
                                            </div>
                                        }
                                    </div>
                                    :
                                    <Image preview={false} src="/drawables/mvl.png" width="220px"/>
                                }
                            </Col> 
                        </Row>*/}  
                        <br/>
                        <div className="print-content">  
                        <Row>    
                            <Col>  
                                <h5>
                                    <b>1 - RENSEIGNEMENTS PERSONNELS</b>
                                </h5>
                                <Table  size="md" striped bordered hover>
                                    <tbody>
                                        <tr>
                                            <td>Prénoms et nom</td>
                                            <td>{candidat.name}</td>
                                            <td>DDN</td>
                                            <td><Moment date={candidat.birthdate} format="DD/MM/YYYY"/></td>
                                        </tr>
                                        <tr> 
                                            <td>Nationalité</td>
                                            <td colspan={3}>
                                                {candidat.nationality}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Employeur</td>
                                            <td colspan={3}>
                                                {candidat.company.label}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Fonction/poste</td>
                                            <td colspan={3}>
                                                {candidat.job}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Adresse personnelle</td>
                                            <td colspan={3}>
                                                {candidat.address}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>Téléphone</td>
                                            <td colspan={3}>{candidat.mobile_first}</td>
                                        </tr>
                                        <tr>
                                            <td>Numéro de passeport/CI</td>
                                            <td>{candidat.idnumber!='undefined' && candidat.idnumber}</td>
                                            <td>Date de visite</td> 
                                            <td><Moment date={candidat.created_at} format="DD/MM/YYYY"/></td>
                                        </tr>
                                        <tr>
                                            <td>Adresse mail</td>
                                            <td colspan={3}>
                                                {candidat.email!='undefined' && candidat.email} 
                                            </td> 
                                        </tr> 
                                        <tr>
                                            <td>Contact d'urgence</td>   
                                            <td colspan={3}>
                                                <tr>
                                                    <td>Nom</td>
                                                    <td>{candidat.sos_person_name}</td>
                                                </tr>
                                                <tr>
                                                    <td>Téléphones</td>
                                                    <td>{candidat.sos_person_mobile}</td>
                                                </tr>
                                                <tr>
                                                    <td>Adresse</td>
                                                    <td>{candidat.address}</td>
                                                </tr>
                                            </td>
                                        </tr>
                                    </tbody>
                                </Table>
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                {errorMessage.length > 0 && (
                                    <Alert
                                        type="error"
                                        message={errorMessage}
                                    /> 
                                )}
                                <br />
                                <Form
                                    form={form}
                                    disabled={readOnly==1}
                                    layout="vertical"
                                    size="small"
                                    onFinish={onFinish} 
                                >
                                    <h5>
                                        <b>QUESTIONS SANITAIRES</b>
                                    </h5>
                                    <Divider />
                                    <b>
                                        À remplir par le demandeur avant
                                        l’examen médical. Répondez sincèrement à
                                        toutes les questions. Si vous répondez
                                        Oui, précisez en détail pour chaque cas
                                        dans le champ des commentaires
                                        ci-dessous.
                                    </b>
                                    <b>
                                        <i>
                                            Avez-vous déjà souffert ou
                                            souffrez-vous actuellement de l'une
                                            des conditions suivantes ?
                                        </i>
                                    </b>
                                    <br />
                                    <Table  size="md" striped bordered hover>
                                        <thead>
                                            <tr> 
                                                <th>
                                                    <h5> 
                                                        <b>1. Antécédents familiaux (parents)</b>
                                                    </h5>
                                                </th>
                                                <th width="15%">Oui/Non</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                        <tr>
                                                <td>Maladie cardiaque ou hypertension artérielle</td>
                                                <td>
                                                <Form.Item
                                                        name="has_heart_disease_high_bp"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "OUI",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "NON",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Épilepsie ou convulsions
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_epilepsy"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Glaucome ou cécité</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_glaucom"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Diabète sucré </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_diabete"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Cancer/hémopathie </td>
                                                <td>
                                                    <Form.Item 
                                                        name="has_cancer_blood_disease"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Maladie
                                                    héréditaire/anomalies
                                                    congénitales
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_hereditary_disease"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Maladies respiratoires
                                                    (pneumonie, pneumoconiose,
                                                    TB, asthme)
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_breath_disease"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Précisez intégralement tous
                                                    les points où vous avez
                                                    coché Oui.
                                                    <Form.Item name="precisions_ant_family">
                                                        <TextArea />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <th>
                                                    <h5>
                                                        <b>
                                                            2. Antécédents médicaux
                                                        </b>
                                                    </h5>
                                                </th>
                                                <th>Oui/Non</th>
                                            </tr>

                                            <tr>
                                                <td colspan={2}>
                                                    <b>
                                                        2.1 Système nerveux
                                                        central
                                                    </b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Céphalées/migraines
                                                    fréquentes ou aiguës
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_frequent_headach"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: 
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Vertiges, étourdissements ou
                                                    titubements
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_dizziness"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Traumatisme crânien,
                                                    commotion cérébrale,
                                                    évanouissement
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_trauma"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Épilepsie ou convulsions
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_med_epilepsy"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Trouble mental ou
                                                    psychologique, phobie
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_mental_trouble"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    <b>
                                                        <b>2.2 Système cardiovasculaire</b>
                                                    </b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Troubles cardiaques, par ex.
                                                    rhumatisme articulaire,
                                                    souffle au cœur,
                                                    essoufflement, palpitations,
                                                    douleurs thoraciques, angine
                                                    de poitrine ou crise
                                                    cardiaque
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_heart_trouble"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Hypertension artérielle,
                                                    cholestérol élevé ou
                                                    troubles circulatoires dont
                                                    accident vasculaire
                                                    cérébral, crampes dans les
                                                    mollets lors d’un exercice
                                                    physique
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_hyper_ta"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    <b>2.3 Appareil respiratoire inférieur</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Asthme, toux chronique, pneumoconiose
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_asthma"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Tuberculose ou pneumonie
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_tb_pneumonia"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    <b>2.4 Appareil respiratoire supérieur</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Troubles oto-rhino-laryngologiques
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_orl_trouble"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Troubles auditifs ou langagiers
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_speak_trouble"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    <b>2.5 Dermatologie et système musculosquelettique</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Tumeurs malignes ou cancer
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_tumor_cancer"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Troubles cutanés (psoriasis, eczéma, acné)
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_skin_trouble"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Maladie musculaire, osseuse,
                                                    articulaire ou dorsale
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_bone_disease"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    <b>2.6 Appareil urinaire et reproducteur</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Calculs rénaux ou infections urinaires
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_kidney_stones"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Problèmes prostatiques/gynécologiques
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_prostate_trouble"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Êtes-vous enceinte ?</td>
                                                <td>
                                                    <Form.Item
                                                        name="is_pregnant"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                   <b>2.7 Organes abdominaux</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Brûlures gastriques, indigestion fréquente
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_gastro_inflammation"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Troubles gastriques, hépatiques ou intestinaux
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_gastro_trouble"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Saignement rectal</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_rectal_bleed"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    <b>2.8 Système endocrinien</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Diabète sucré</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_med_diabete"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Maladie thyroïdienne,
                                                    trouble glandulaire
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_thyroid_disease"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Hémopathies (drépanocytose,
                                                    thalassémie, leucémie,
                                                    hémophilie)
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_blood_diseases"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    <b>2.9 Maladies infectieuses</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Hépatite B et C, VIH/IST
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_sti"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>Autres
                                                <Form.Item name="ant_med_others">
                                                    <TextArea autoSize/>
                                                </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Allergies</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_allergy"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Hospitalisation pour quelque raison que ce soit
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_been_hospitalized"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Toute intervention ou opération chirurgicale
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_done_surgery"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Toute maladie tropicale, par ex. bilharziose ou paludisme
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_tropical_disease"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Problèmes oculaires</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_eye_trouble"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Cancer, excroissance ou
                                                    tumeur de toute nature
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_med_cancer_tumor"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Pensez-vous que votre milieu de travail actuel pourrait nuire à votre santé ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="is_workspace_harmful"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Perte ou prise de poids inexpliquée
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_weight_loss"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Précisez intégralement tous
                                                    les points où vous avez
                                                    coché Oui.
                                                    <Form.Item name="precisions_ant_med">
                                                        <TextArea autoSize />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><b>3. Histoire sociale</b></td>
                                                <td>Oui/Non</td>
                                            </tr>
                                            <tr>
                                                <td>Alcool</td>
                                                <td>
                                                    <Form.Item
                                                        name="is_alcoholic"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Drogues récréatives</td>
                                                <td>
                                                    <Form.Item
                                                        name="use_intertainment_drugs"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Exercice, sport et loisirs
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="do_sport_hobbies"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Tabagisme</td>
                                                <td>
                                                    <Form.Item
                                                        name="smokes_tobacco" 
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Fumeur",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "JAMAIS",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "Ex-fumeur",
                                                                    value: 2,
                                                                }
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Alcool : à quelle fréquence
                                                    consommez-vous de l’alcool ?
                                                    <Form.Item name="alcohol_frequency">
                                                        <Input />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Combien en consommez-vous ?
                                                    <Form.Item name="alcohol_quantity">
                                                        <InputNumber />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Combien de cigarettes fumez-vous par jour ?
                                                    <Form.Item name="cigaret_quantity_day">
                                                        <InputNumber />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Quel type d'exercice
                                                    pratiquez-vous et à quelle
                                                    fréquence ?
                                                    <Form.Item name="sport_type_frequency">
                                                        <Input />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Commentaires
                                                    <Form.Item name="comment_social">
                                                        <TextArea autoSize />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td><b>4. Bilan psychologique</b></td>
                                                <td><b>OUI/NON</b></td>
                                            </tr>
                                            
                                            <tr>
                                                <td>
                                                    Vous a-t-on déjà conseillé
                                                    de ne pas travailler en
                                                    hauteur, par quarts, de nuit
                                                    ou de ne pas faire un
                                                    travail quelconque ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_advise_work_avoid"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            
                                            
                                                <tr>
                                                    <td>
                                                        Avez-vous ou avez-vous déjà
                                                        eu des troubles nerveux ou
                                                        mentaux, par ex. épilepsie,
                                                        étourdissements, vertiges,
                                                        épisodes de faiblesse
                                                        soudaine, anxiété ou
                                                        dépression ?
                                                    </td>
                                                    <td>
                                                        <Form.Item
                                                            name="has_nervous_trouble"
                                                            rules={[
                                                                {
                                                                    required: true,
                                                                    message:
                                                                        "Champs obligatoire",
                                                                },
                                                            ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "Oui",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "Non",
                                                                        value: 0,
                                                                    },
                                                                ]}
                                                            />
                                                        </Form.Item>
                                                    </td>
                                                </tr>
                                            
                                            <tr>
                                                <td>
                                                    Avez-vous déjà été dirigé
                                                    vers un spécialiste, en
                                                    particulier un psychologue
                                                    ou psychiatre ou tout autre
                                                    professionnel de la santé
                                                    pour une évaluation
                                                    médicale, une opinion ou un
                                                    traitement concernant vos
                                                    fonctions mentales ou votre
                                                    état émotionnel ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_attend_psycho_specialist"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                    
                                        
                                            <tr>
                                                <td>
                                                    Êtes-vous acrophobe ou
                                                    claustrophobe ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="is_acrophobic_claustrophobic"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui", 
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr>
                                                <td>
                                                    Vous connaissez-vous
                                                    d'autres problèmes qui
                                                    pourraient nuire à votre
                                                    capacité d'exécuter en toute
                                                    sécurité les tâches prévues
                                                    en travaillant en hauteur ou
                                                    dans des espaces clos ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_aknowledge_work_incapacity"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                    
                                    
                                            <tr>
                                                <td>
                                                    Avez-vous été informé des
                                                    tâches que vous êtes censé
                                                    effectuer et des exigences
                                                    sécuritaires du travail en
                                                    hauteur ou dans des espaces
                                                    clos ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_aknowledge_tasks_security_requirement"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr>
                                                <td>
                                                    Avez-vous déjà tenté de vous
                                                    suicider ou eu des idées
                                                    suicidaires ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_attempt_suicide"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Vous sentez-vous souvent
                                                    triste, déprimé ou désespéré
                                                    ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_frequent_depression"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr>
                                                <td>
                                                    Avez-vous souvent des
                                                    pensées qui ne sont pas les
                                                    vôtres, par ex. message
                                                    divin, diabolique ou de
                                                    mauvais esprits ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_transmitted_thinkings"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
        
                                        
                                            <tr>
                                                <td>
                                                    Vous considérez-vous comme
                                                    ayant des pouvoirs spéciaux,
                                                    par ex. pouvoir voler sans
                                                    ailes ni aide ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_super_powers"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>

                                            <tr>
                                                <td>
                                                    Vous sentez-vous souvent
                                                    irritable, ou ayant
                                                    l’impression que tout est un
                                                    effort ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_frequent_irritation"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
        
                                        
                                            <tr>
                                                <td>
                                                    Vous sentez-vous souvent
                                                    nerveux, ou sans aucun
                                                    contrôle sur vos soucis ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_frequent_nervous_nocontrol"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                        
                                            <tr>
                                                <td>
                                                    Êtes-vous connu comme
                                                    querelleur ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="is_known_quarrelsome"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Vous sentez-vous souvent
                                                    agité ou sur les nerfs ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_frequent_hustle_nervous"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Avez-vous des difficultés à arrêter de vous inquiéter pour quelque chose ?
                                                </td>
                                                <td>
                                                    <Form.Item 
                                                        name="cant_stop_worry"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr>
                                                <td>
                                                    Passez-vous plus de temps à vous occuper de la maison, du travail ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="spend_more_time_home_job"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Avez-vous des difficultés à vous endormir à cause des pensées qui vous viennent en tête ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="sleepless_thinking"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Etes-vous souvent et sans raison à bout de nerfs ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="is_often_down"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Avez-vous des difficultés à vous concentrer sur une tâche ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="cant_concentrate_task"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Vous êtes en colère et tendu sans raison ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_nervous_trouble_no_reason"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Vos amis et votre famille vous disent que vous vous inquiétez sans raison et que vous avez besoin de vous détendre ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="do_people_say_worry"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Ressentez-vous des tensions dans les muscles de votre cou, de votre dos et autour de vos yeux ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_muscle_underpressure"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Avez-vous des difficultés à rester assis sans faire rouler quelque chose dans vos mains, dessiner avec un stylo ou d'autres mouvements répétitifs ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="cant_sit_without_move"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Avez-vous remarqué que vos paumes transpirent occasionnellement, que votre cœur s'emballe ou que votre respiration est courte et superficielle ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="hands_sweat"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <b>
                                                    Encerclez (0-non, 1-plus d'une demi-journée, 2-quelques jours ou 3-tous les jours) sur chaque énoncé ci-dessous :
                                                    </b>
                                                </td>
                                                <td>
                                                    
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Je ne trouve plus de plaisir dans les choses que j'appréciais
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_no_more_pleasure"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                J'ai des difficultés à m'endormir et je me réveille la nuit
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="sleepless_at_night"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Mon appétit a change (je mange trop ou pas assez)
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="appetite_change"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                C'est difficile pour moi de me concentrer
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="cant_concentrate"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Je suis plus inquiet qu'avant
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="is_more_worry"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                J'ai des difficultés à me détendre
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="cant_relax"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                J'ai des difficultés à faire face aux responsabilités quotidiennes
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="cant_handle_daily"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                J'ai des difficultés à me lier d'amitié avec les gens
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="cant_be_friend"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Je suis maussade et rarement optimiste
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="is_pessimistic"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                Je me sens isole et seul
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="feel_lonely"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Précisez intégralement tous
                                                    les points où vous avez
                                                    coché Oui.
                                                    <Form.Item name="precisions_psycho">
                                                        <TextArea autoSize />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <b>5. Respiration/tuberculose</b>
                                                </td>
                                                <td><b>OUI/NON</b></td> 
                                            </tr>
                                            <tr>
                                                <td>
                                                    Toussez-vous habituellement
                                                    dès le matin ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_frequent_morning_cough"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Toussez-vous habituellement
                                                    en journée ou la nuit ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_frequent_day_night_cough"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Avez-vous habituellement des
                                                    remontées de mucosités en
                                                    journée ou la nuit ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_frequent_mucositis_day_night"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Avez-vous déjà craché du
                                                    sang ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_spit_blood"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Sentez-vous parfois votre
                                                    poitrine se serrer, ou votre
                                                    respiration devenir
                                                    difficile ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="feel_chest_tighten"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Êtes-vous gêné par un
                                                    essoufflement quand vous
                                                    vous hâtez sur sol plat ou
                                                    quand vous montez une légère
                                                    pente en marchant ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="is_bothered_shortness_breath"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Votre essoufflement
                                                    empire-t-il un jour
                                                    quelconque ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_day_worse_shortness_breath"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Votre poitrine vous
                                                    semble-t-elle parfois
                                                    siffler ou chuinter ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_chest_whistle"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Au cours des 3 dernières
                                                    années, avez-vous souffert
                                                    d'une maladie de poitrine
                                                    qui vous a éloigné de vos
                                                    fonctions habituelles
                                                    pendant une semaine ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_last_three_years_chest_disease"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Avez-vous déjà subi une
                                                    blessure ou opération
                                                    affectant votre poitrine ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_chest_injury_surgery"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Avez-vous déjà eu des
                                                    problèmes cardiaques ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_heart_disease_tb"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Avez-vous déjà eu bronchite,
                                                    pneumonie ou pleurésie ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_bronchitis_pneumonia_pleurisy"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Avez-vous déjà eu une
                                                    tuberculose pulmonaire, de
                                                    l’asthme ou une autre
                                                    maladie respiratoire ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_pulmonary_tb_asthma"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Précisez intégralement tous
                                                    les points où vous avez
                                                    coché Oui.
                                                    <Form.Item name="precisions_tb">
                                                        <TextArea autoSize />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    <b>6. Traitement médicamenteux</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Veuillez indiquer le type et
                                                    les doses de tous les
                                                    médicaments que vous prenez
                                                    actuellement.
                                                    <Form.Item name="current_medication_type_dosage">
                                                        <TextArea autoSize />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    <b>7. Allergies</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Veuillez indiquer si vous
                                                    avez des allergies 
                                                    <Form.Item name="allergy_food">
                                                        <Input placeholder="Nourriture" />
                                                    </Form.Item>
                                                    <Form.Item name="allergy_drug">
                                                        <Input placeholder="Médicaments" />
                                                    </Form.Item>
                                                    <Form.Item name="chemical_products">
                                                        <Input placeholder="Produits chimiques" />
                                                    </Form.Item>
                                                    <Form.Item name="allergy_others">
                                                        <Input placeholder="Autres" />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    {/*{candidat.category != "0" &&*/}
                                    <>
                                    <h6><b>Échelle de somnolence d'Epworth</b></h6>
                                    <p>
                                        <b>
                                            Dans le tableau ci-dessous, attribuez les scores suivants à la question posée comme suit :
                                        </b>
                                    </p>
                                    <Table>
                                        <tr>
                                            <td>
                                                <b>
                                                    0
                                                </b>
                                            </td>
                                            <td>
                                                <b>
                                                Je ne somnolerai jamais
                                                </b>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <b>
                                                    1
                                                </b>
                                            </td>
                                            <td>
                                                <b>
                                                Légère chance de somnoler
                                                </b>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                <b>
                                                    2
                                                </b>
                                            </td>
                                            <td>
                                                <b>
                                                Risque modéré de somnoler
                                                </b>
                                            </td> 
                                        </tr>
                                        <tr>
                                            <td> 
                                                <b>
                                                    3
                                                </b>
                                            </td>
                                            <td>
                                                <b>
                                                Forte chance de somnoler
                                                </b>
                                            </td>
                                        </tr>
                                    </Table>
                                    <br/><br/>
                                    <h6>
                                        <b>
                                        Quelle est la probabilité que vous vous endormiez dans les situations suivantes ?
                                        </b>
                                    </h6>
                                    </>
                                {/*}*/}
                                    <Table borderless  size="md" striped bordered hover>
                                        <tbody>
                                       
                                            <tr>
                                                <td>
                                                Assis et lisant
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="epworth_sat_reading"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr>
                                                <td>
                                                Regarder la télévision
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="epworth_watch_tv"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr>
                                                <td>
                                                Assis inactif dans un lieu public (par exemple, théâtre ou réunion)
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="epworth_sat_inactive"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr>
                                                <td>
                                                En tant que passager dans la voiture pendant une heure sans interruption
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="epworth_car_passenger"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr>
                                                <td>
                                                S'allonger pour se reposer l'après-midi lorsque les circonstances le permettent
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="epworth_lay_rest_day"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr>
                                                <td>
                                                S'asseoir et parler avec quelqu'un
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="epworth_sat_talk"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr> 
                                                <td>
                                                Assis tranquillement après le déjeuner sans alcool
                                                </td>
                                                <td> 
                                                    <Form.Item
                                                        name="epworth_sat_quite_no_alcohol"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: 
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr> 
                                            <tr>
                                                <td>
                                                Dans une voiture, à l'arrêt quelques minutes dans la circulation
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="epworth_car_traffic"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "O",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "1",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "2",
                                                                    value: 2,
                                                                },
                                                                {
                                                                    label: "3",
                                                                    value: 3,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        
                                            <tr> 
                                                <td>
                                                Autres
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="epworth_others"
                                                    >
                                                        <Input placeholder="Autres"/>
                                                    </Form.Item> 
                                                </td>
                                            </tr>
                                        
                                        </tbody>
                                    </Table>
                                    <h5>
                                        <b>
                                            QUESTIONNAIRE SUR LA SANTÉ AU
                                            TRAVAIL :
                                        </b> 
                                    </h5>
                                    <Divider />
                                    <br />
                                    <i>
                                        Avez-vous occupé un poste où vous avez
                                        été exposé à :
                                    </i>
                                    <Table borderless  size="md" striped bordered hover>
                                        <thead>
                                            <tr>
                                                <th>
                                                    <b>Agent d'exposition</b>
                                                </th>
                                                <th>Oui/Non</th>
                                                <th>
                                                    Date/durée de l'exposition
                                                </th>
                                                <th>Protection utilisée ?</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Produits chimiques</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_exposed_chemical"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="chemical_exposition_delay">
                                                        <Input placeholder="La duree ici" />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="used_chemical_protection">
                                                        <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "Oui",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "Non",
                                                                        value: 0,
                                                                    },
                                                                ]}
                                                            />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={4}><b>Si oui precisez</b></td>
                                            </tr>
                                            <tr>
                                                <td>Bruit</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_exposed_noise"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_noise_delay">
                                                        <Input placeholder="La duree ici" />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_noise_protection">
                                                    <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Vibrations</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_exposed_vibrations"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_vibrations_delay">
                                                        <Input placeholder="Ici la duree" />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_vibrations_protection">
                                                        <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "Oui",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "Non",
                                                                        value: 0,
                                                                    },
                                                                ]}
                                                            />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Radioactivité</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_exposed_radioactivity"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_radioactivity_delay">
                                                        <Input placeholder="Ici la duree" />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_radioactivity_protections">
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Poussière d’amiante</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_exposed_asbestos_dust"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_asbestos_dust_delay">
                                                        <Input placeholder="La duree ici" />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_asbestos_dust_protection">
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                            />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Plomb</td>
                                                <td>
                                                    <Form.Item
                                                        name="has_exposed_lead"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_lead_delay">
                                                        <Input placeholder="La duree ici" />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_lead_protection">
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    Autres poussières (silice,
                                                    charbon, or,diamant)
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_exposed_other_dust"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_other_dust_delay">
                                                        <Input placeholder="La duree ici" />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="has_exposed_other_dust_protection">
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Vous êtes-vous absenté du
                                                    travail au cours de l'année
                                                    dernière ? Dans
                                                    l'affirmative, pour combien
                                                    de temps et pour quels
                                                    motifs ?
                                                    <Form.Item name="has_last_year_absent_count">
                                                        <InputNumber placeholder="Temps absence"/>
                                                    </Form.Item>
                                                    <Form.Item name="has_last_year_absent_reason">
                                                        <Input placeholder="Raison de l'absence"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_last_year_absent"
                                                        rules={[ 
                                                            { 
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr> 
                                            <tr>
                                                <td colspan={3}>
                                                    Avez-vous déjà eu une
                                                    blessure ou maladie
                                                    professionnelle ou une
                                                    demande d’indemnisation en
                                                    tant qu’employé ? Si oui,
                                                    indiquez :
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_injury_inquiry_compensation"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={4}>
                                                    Les causes de la maladie ou
                                                    blessure
                                                    <Form.Item name="work_injury_reason">
                                                        <TextArea autoSize />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={4}>
                                                    Le traitement médical que
                                                    vous avez suivi et/ou
                                                    continuez de suivre
                                                    <Form.Item name="work_injury_treatment">
                                                        <Input />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Continuez-vous de souffrir
                                                    des effets d'une blessure ou
                                                    maladie professionnelle ?
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="work_injury_stills"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={4}>
                                                    Dans l’affirmative, indiquez
                                                    les symptômes que vous
                                                    continuez à ressentir :
                                                    <Form.Item name="work_injury_stills_manifestation">
                                                        <TextArea autoSize />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    La nature de votre travail
                                                    implique-t-elle ce qui suit
                                                    ?
                                                </td>
                                                <td>OUI/NON</td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Conduite d’engins de
                                                    terrassement lourds
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_heavy_engin"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Soulèvement/flexion
                                                    répétitifs
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_lifting_bending"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Travail en surface sur des
                                                    tâches physiques légères
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_surface_light"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Posture debout prolongée
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_stand_long"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Conduite d’un véhicule de
                                                    passagers
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_drive_passengers"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Travail de bureau
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_office"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Espace confiné
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_confined"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Travail en hauteur
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_height"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Contact avec la faune
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_wildlife"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Travailler en mer
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_sea"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Travail souterrain
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_underground"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={3}>
                                                    Travail à haute température
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="has_work_high_temperature"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "Oui",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "Non",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    <br />
                                    <br />
                                    <div
                                        className="pad cool-radius"
                                        style={{
                                            background: "#CDD6E0",
                                            padding: "10px",
                                        }}
                                    >
                                        <Row>
                                            <Col>
                                                <b>
                                                    DÉCLARATION DU DEMANDEUR :
                                                </b>
                                                <p>
                                                    Je déclare par la présente
                                                    qu’à ma connaissance, les
                                                    réponses à toutes les
                                                    questions sont correctes, et
                                                    n’avoir caché aucune
                                                    information concernant ma
                                                    santé passée ou présente.
                                                </p>
                                            </Col>
                                        </Row>
                                        <Row>
                                            <Col lg={4} md={4}>
                                                <Space direction="vertical">
                                                    <h5>
                                                        <b>NOM</b>
                                                    </h5>
                                                    {candidat.name}
                                                </Space>
                                            </Col>
                                            <Col lg={4} md={4}>
                                                <Space direction="vertical">
                                                    <h5>
                                                        <b>SIGNATURE</b>
                                                    </h5>
                                                    {/*((candidat.medecine_questions && candidat.medecine_questions.signature!=null) || (signatureIm!=null && signatureIm!="")) ?
                                                        <Image style={{cursor: "pointer"}} preview={false} onClick={() => {if(readOnly==0) {setShowSignaturePad(true)}}} src={signatureIm} width="100%"/>
                                                        :
                                                        <>
                                                            {readOnly==0 &&
                                                                <Button 
                                                                type="primary"  
                                                                icon={<UploadIcon size={20} />}  
                                                                onClick={() => {setShowSignaturePad(true)}} 
                                                                >
                                                                <b>SIGNER</b> 
                                                                </Button>
                                                            }
                                                        </> 
                                                    */}
                                                    {
                                                        ((candidat && candidat.sign_consent!=null) || (signatureNoVaccin!=null && signatureNoVaccin!="")) &&
                                                            <Image style={{cursor: "pointer"}} preview={false} src={candidat.sign_consent} width="100%"/>
                                                    }
                                                </Space>
                                            </Col>
                                            <Col lg={4} md={4}>
                                                <Space direction="vertical">
                                                    <h5>
                                                        <b>DATE</b>
                                                    </h5>
                                                    <Moment
                                                        date={
                                                            candidat.created_at
                                                        }
                                                        format="DD/MM/YYYY"
                                                    />
                                                </Space>
                                            </Col>
                                        </Row>
                                    </div>
                                    <br />
                                    <br />
                                    <h5>
                                        <b> EXAMEN MÉDICAL</b>
                                    </h5>
                                    <p>
                                        À remplir par le médecin examinateur. Un
                                        examen minutieux de tous les systèmes
                                        est demandé, et toutes les rubriques
                                        doivent être remplies.
                                    </p>
                                    <Table  size="md" striped bordered hover>
                                        <tbody>
                                            <tr>
                                                <td>Taille</td>
                                                <td>
                                                    <Form.Item
                                                        name="height"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: "",
                                                            },
                                                        ]}
                                                    >
                                                        <InputNumber onChange={onHeightChange} addonAfter="CM" />
                                                    </Form.Item>{" "}
                                                </td>
                                                <td>Poids</td>
                                                <td>
                                                    <Form.Item
                                                        name="weight"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: "",
                                                            },
                                                        ]}
                                                    >
                                                        <InputNumber onChange={onWeightChange} addonAfter="Kg" />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>IMC</td>
                                                <td> 
                                                    <Form.Item
                                                        name="imc"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: "", 
                                                            },
                                                        ]}
                                                    >
                                                        <InputNumber decimalSeparator="," precision="2"  addonAfter="Kg/M²" /> 
                                                    </Form.Item>{" "}
                                                </td>
                                                <td>Temperature</td>
                                                <td>
                                                    <Form.Item
                                                        name="temperature"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: "",
                                                            },
                                                        ]}
                                                    > 
                                                        <InputNumber precision="2"  addonAfter="°C" />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Pression artérielle</td>
                                                <td>
                                                    <Form.Item
                                                        name="arterial_pressure"  
                                                        rules={[ {
                                                                required: true,
                                                                message: "",
                                                            }, 
                                                        ]}
                                                    >
                                                        <Input addonAfter="mmHg"/>
                                                    </Form.Item>
                                                </td>
                                                <td>Pression artérielle (confirmation)</td>
                                                <td>
                                                    <Form.Item 
                                                        name="arterial_pressure_confirmation"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: "", 
                                                            }, 
                                                        ]} 
                                                    > 
                                                        <Input addonAfter="mmHg" />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Fréquence respiratoire</td> 
                                                <td>
                                                    <Form.Item
                                                        name="breathe_frequency"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: "",
                                                            },
                                                        ]}
                                                    >
                                                        <InputNumber addonAfter="Cycle/Min" />
                                                    </Form.Item>
                                                </td>
                                                <td>SPO2</td>
                                                <td>
                                                    <Form.Item
                                                        name="spo2"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: "",
                                                            },
                                                        ]}
                                                    >
                                                        <InputNumber addonAfter="%"/> 
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Fréquence cardiaque</td>
                                                <td>
                                                    <Form.Item
                                                        name="cardiac_frequency"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message: "",
                                                            },
                                                        ]}
                                                    >
                                                        <InputNumber addonAfter="BPM" />
                                                    </Form.Item>
                                                </td>
                                                <td>Rythme cardiaque</td>
                                                <td>
                                                    <Form.Item
                                                        name="heartbeat"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "REGULIER",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "IRREGULIER",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    {candidat.category=="0" && 
                                    <Table  size="md" striped bordered hover>
                                        <tbody>
                                            <tr>
                                                <td colspan={2}></td>
                                                <td><b>Normal/Anormal</b></td> 
                                                <td></td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>Yeux</td>
                                                <td>
                                                    <Form.Item
                                                        name="eye_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td rowspan={10}>
                                                    <Image
                                                        src="drawables/body.png"
                                                        width="240px"
                                                    />
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Oreilles, nez et gorge
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="orl_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Dents et bouche
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="teeth_mouth_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>Respiration</td>
                                                <td>
                                                    <Form.Item
                                                        name="breathe_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Cardiovasculaire
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="cardiovascular_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>Abdomen</td>
                                                <td>
                                                    <Form.Item
                                                        name="abdomen_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Musculosquelettique
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="musculoskeletal_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>Extrémités</td>
                                                <td>
                                                    <Form.Item
                                                        name="ends_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Génito-urinaire
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="genitourinary_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Génito-urinaire
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="genitourinary_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={4}>
                                                    Commentaires sur les
                                                    constats cliniques :
                                                    <Form.Item name="comment_clinical_observation">
                                                        <TextArea autoSize />
                                                    </Form.Item>
                                                </td>
                                            </tr> 
                                        </tbody>
                                    </Table>
                                    }
                                    {candidat.category != "0" && 
                                        <Table  size="md" striped bordered hover>
                                            <tr>
                                                <td colspan={2}></td>
                                                <td><b>Normal/Anormal</b></td> 
                                                <td></td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>1. Peau</td>
                                                <td>
                                                    <Form.Item
                                                        name="is_skin_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]} 
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                                <td rowspan={10}>
                                                    <Image
                                                        src="drawables/body.png"
                                                        width="240px"
                                                    />
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Infection cutanée des mains, des bras ou du visage
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="hand_arm_face_skin_infected"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Furoncles, orgelets ou doigt septique
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="boil_stye_septic_finger"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    2. Ganglions lymphatiques
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="lymph_node"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group 
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    3. Tête et cou
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="head_neck"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    4. Yeux
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="eye_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Ecoulement
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="eye_flow"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    5. Nez
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="nose_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                6. Gorge
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="throat_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                7. Dents et bouche
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="teeth_mouth_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                9. Cardiovasculaire
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="cardiovascular_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                10. Abdomen
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="abdomen_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                    Sites herniaires
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="hernia_sites"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                11. Génito-urinaire
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="genitourinary_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                12. Extrémités
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="ends_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                13. Examen fonctionnel de l'appareil locomoteur
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="musculoskeletal_normal"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                14. Examen neurologique
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="neurological_examination"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                Réflexes
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="reflex"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                Force musculaire
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="muscular_strength"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                Sensibilité
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="sensitivity"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={2}>
                                                15. Test Romberg
                                                </td>
                                                <td>
                                                    <Form.Item
                                                        name="romberg_test"
                                                         
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={4}> 
                                                    Commentaires sur les
                                                    constats cliniques :
                                                    <Form.Item name="comment_clinical_observation">
                                                        <TextArea autoSize />
                                                    </Form.Item>
                                                </td>
                                            </tr> 
                                        </Table>
                                    }
                                    <br/>
                                    {candidat.category == "B2" &&  
                                        <Table  size="md" striped bordered hover>
                                            <thead>
                                                <tr>
                                                    <th colspan={2}>
                                                        <b>IMPRESSION MENTALE GENERALE - AUCUN EXAMEN PSYCHIATRE REQUIS</b>
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        Cognitif 
                                                        <Form.Item name="impression_cognitif"> 
                                                            <Input/> 
                                                        </Form.Item>
                                                    </td>    
                                                </tr>
                                                <tr>
                                                    <td>
                                                        Impression comportementale
                                                        <Form.Item name="impression_comportement">
                                                            <Input/>
                                                        </Form.Item> 
                                                    </td>    
                                                </tr>
                                                <tr>
                                                    <td>
                                                        Impression sociale
                                                        <Form.Item name="impression_social">
                                                            <Input/>
                                                        </Form.Item>
                                                    </td>    
                                                </tr>
                                            </tbody>
                                        </Table>
                                    }

                                    {/*<h5><b>5 - ANALYSE EN LABORATOIRE</b></h5>
                                    <div style={{padding: "15px", textAlign: "center", borderRadius: "5px", border: "1px solid #E77C6B"}}>
                                        Veuillez joindre les résultats de tout test s'ils ne figurent pas dans ce formulaire.
                                    </div>
                                    <br/><br/>
                                    <Space direction="horizontal">
                                        <p><h5><b>GROUPE SANGUINS</b></h5><span>Tester si inconnu</span></p>
                                        <div style={{textAlign: 'center', background: "#E7DFDE", minWidth: "180px", padding: "10px", borderRadius: "4px", minHeight: "100px"}}>
                                            {candidat.laboratory_result && candidat.laboratory_result.hemato && <h4>{candidat.laboratory_result.hemato.groupe} {candidat.laboratory_result.hemato.rhesus.toLowerCase().indexOf("neg") > -1 ? "-" : "+"}</h4>}       
                                        </div> 
                                    </Space> 
                                    <br/><br/>
                                    <h5><b>ANALYSE URINAIRE:</b></h5>
                                    <Table  size="md" striped bordered hover>
                                        <thead>
                                            <tr>
                                                <td>Glucose</td>
                                                <td>
                                                    <Form.Item name="glucose">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                                <td>Sang</td>
                                                <td>
                                                    <Form.Item name="blood">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Bilirubine</td>
                                                <td>
                                                    <Form.Item name="bilirubine">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                                <td>Leucocytes</td>
                                                <td>
                                                    <Form.Item name="leucocytes">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Cétone</td>
                                                <td>
                                                    <Form.Item name="cetone">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                                <td>Protéine</td>
                                                <td>
                                                    <Form.Item name="proteine">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        </thead>
                                    </Table>
                                    <h5><b>ANALYSE SANGUINES:</b></h5>
                                    <Table  size="md" striped bordered hover>
                                        <tbody>
                                            <tr>
                                                <td>Numération et formule sanguines</td>
                                                <td>
                                                <Form.Item
                                                        name="blood_formula_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Glycémie à jeun</td>
                                                <td>
                                                    <Form.Item
                                                        name="glycemy_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Urée</td>
                                                <td>
                                                <Form.Item
                                                        name="uree_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Créatinine</td>
                                                <td>
                                                <Form.Item
                                                        name="creatine_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Sérologie Hépatite A</td>
                                                <td>
                                                <Form.Item
                                                        name="serology_ha_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Sérologie de l’hépatite B</td>
                                                <td>
                                                <Form.Item
                                                        name="serology_hb_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Selles (personnel de cuisine seulement)</td>
                                                <td>
                                                <Form.Item
                                                        name="selle_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>IDR Tuberculine (personne de cuisine)</td>
                                                <td>
                                                <Form.Item
                                                        name="idr_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Cholestérol (total, HDL, LDL)</td>
                                                <td>
                                                <Form.Item
                                                        name="cholesterol_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Triglycérides</td>
                                                <td>
                                                <Form.Item
                                                        name="triglyceride_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>ALAT- ASAT</td>
                                                <td>
                                                <Form.Item
                                                        name="alat_asat_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Gamma GT</td>
                                                <td>
                                                <Form.Item
                                                        name="gamma_gt_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ANORMAL",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    <h5><b>DÉPISTAGE URINAIRE DES DROGUES :</b></h5>
                                    <Table  size="md" striped bordered hover>
                                        <tbody>
                                            <tr>
                                                <td>Amphétamines</td>
                                                <td>
                                                <Form.Item
                                                        name="amphetamine_positive"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "POSITIF",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "NEGATIF",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Benzodiazépines</td>
                                                <td>
                                                <Form.Item
                                                        name="benzodiazepine_positive"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "POSITIF",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "NEGATIF",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Cannabinoïdes</td>
                                                <td>
                                                <Form.Item
                                                        name="cannabinoide_positive"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "POSITIF",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "NEGATIF",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Opiacés</td>
                                                <td>
                                                <Form.Item
                                                        name="opiace_positive"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "POSITIF",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "NEGATIF",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item></td> 
                                            </tr>
                                            <tr>
                                                <td>Cocaïne</td>
                                                <td>
                                                <Form.Item
                                                        name="cocain_positive"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button" 
                                                            buttonStyle="solid" 
                                                            options={[
                                                                {
                                                                    label: "POSITIF",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "NEGATIF",
                                                                    value: 0,
                                                                },
                                                            ]}
                                                        />
                                                    </Form.Item> 
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    <br/>
                                    <div style={{padding: "15px", background: "#E7DFDE", borderRadius: "9px 9px 9px 0px"}}>
                                        <h5><b>ECG AU REPOS</b></h5>
                                        <p>Veuillez fixer le câble ECG.</p>
                                        <Form.Item
                                            name="rest_ecg_normal"
                                            label="Constatations"
                                            rules={[
                                                {
                                                    required: true,
                                                    message:
                                                        "Champs obligatoire",
                                                },
                                            ]}
                                            >
                                                <Radio.Group
                                                    optionType="button"
                                                    buttonStyle="solid"
                                                    options={[
                                                        {
                                                            label: "NORMAL",
                                                            value: 1,
                                                        },
                                                        {
                                                            label: "ANORMAL",
                                                            value: 0,
                                                        },
                                                    ]}
                                                />
                                            </Form.Item>
                                            <h5><b>ECG À L’EFFORT (si cliniquement indiqué)</b></h5>
                                            <Form.Item
                                            name="effort_ecg_normal"
                                            label="Constatations"
                                            rules={[
                                                {
                                                    required: true,
                                                    message:
                                                        "Champs obligatoire",
                                                },
                                            ]}
                                            >
                                                <Radio.Group
                                                    optionType="button"
                                                    buttonStyle="solid"
                                                    options={[
                                                        {
                                                            label: "NORMAL",
                                                            value: 1,
                                                        },
                                                        {
                                                            label: "ANORMAL",
                                                            value: 0,
                                                        },
                                                    ]}
                                                />
                                            </Form.Item>
                                    </div>
                                    <h5><b>RADIOGRAPHIE THORACIQUE : veuillez joindre le cliché radiographique</b></h5>
                                    <div style={{padding: "15px", background: "#E7DFDE", borderRadius: "9px 9px 9px 0px"}}>
                                        <Form.Item
                                            name="radio_normal"
                                            label="Constatations"
                                            rules={[
                                                {
                                                    required: true,
                                                    message:
                                                        "Champs obligatoire",
                                                },
                                            ]}
                                            >
                                                <Radio.Group
                                                    optionType="button"
                                                    buttonStyle="solid"
                                                    options={[
                                                        {
                                                            label: "NORMAL",
                                                            value: 1,
                                                        },
                                                        {
                                                            label: "ANORMAL",
                                                            value: 0,
                                                        },
                                                    ]}
                                                />
                                            </Form.Item>
                                    </div>
                                    <br/>
                                    <h5><b>EXAMEN DE LA VISION :</b></h5>
                                    <Table responsive striped bordered hover size="md">
                                        <tbody>
                                            <tr>
                                                <td>Vision:</td>
                                                <td colspan={2} rowspan={0.5}>
                                                    <div><b>SANS LUNETTES</b></div>
                                                </td>
                                                <td>AVEC LUNETTES</td>
                                                <td>
                                                    <Form.Item
                                                    name="chrome_vision_normal"
                                                    label="Vision chromatique"
                                                    rules={[
                                                        {
                                                            required: true,
                                                            message:
                                                                "Champs obligatoire",
                                                        },
                                                    ]}
                                                    >
                                                        <Radio.Group
                                                            optionType="button"
                                                            buttonStyle="solid"
                                                            options={[
                                                                {
                                                                    label: "NORMAL",
                                                                    value: 1,
                                                                },
                                                                {
                                                                    label: "ROUGE/VERT",
                                                                    value: 0,
                                                                },
                                                                {
                                                                    label: "AUTRES",
                                                                    value: 2,
                                                                }
                                                            ]}
                                                        />
                                                    </Form.Item> 
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Droit</td>
                                                <td>
                                                    <Form.Item name="woglass_right_far" label="Éloignée">
                                                        <Input />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="woglass_right_near" label="Rapprochée">
                                                        <Input/>  
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item label=" " name="wglass_right"> 
                                                        <Input/>  
                                                    </Form.Item>
                                                </td>
                                                <td rowspan={2}>
                                                    <Form.Item
                                                        name="visual_area_normal"
                                                        label="Champs visuels"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "NORMAL",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "ANORMAL",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                            </tr>
                                            <tr>
                                            <td>Gauche</td>
                                                <td>
                                                    <Form.Item label="Éloignée" name="woglass_left_far">
                                                        <Input />
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item label="Rapprochée" name="woglass_left_near">
                                                        <Input/>  
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item label=" " name="wglass_left">
                                                        <Input/>  
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr></tr>
                                        </tbody>
                                    </Table>
                                    <br/>
                                    <h5><b>SPIROMÉTRIE : veuillez joindre le rapport complet (tous les 2 ans)</b></h5>
                                    <Table responsive bordered striped>
                                        <thead>
                                            <tr>
                                                <th></th>
                                                <th><b>CVF</b></th>
                                                <th><b>VEMS 1</b></th>
                                                <th><b>VEMS %</b></th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Mesuré</td>
                                                <td>
                                                    <Form.Item name="cvf_measured">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="vems_one_measured">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="vems_percent_measured">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Prévu</td>
                                                <td>
                                                    <Form.Item name="cvf_forecasted">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="vems_one_forecasted">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="vems_percent_forcasted">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>% Prévu</td>
                                                <td>
                                                    <Form.Item name="cvf_percent_forcasted">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                                <td>   
                                                    <Form.Item name="vems_one_percent_forcasted">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="vems_percent_percent_forcasted">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={4}>
                                                    <b>Transmettre si ratio VEMS 1/CVF {">"} 70 %</b>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={4}> 
                                                    <Form.Item label="Commentez en détail toutes les anomalies" name="comments_spiro">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    <br/><br/>
                                    <h5><b>AUDIOMÉTRIE : veuillez joindre l'audiogramme</b></h5>
                                    <Table responsive bordered striped hover>
                                        <thead>
                                            <tr>
                                                <th></th>
                                                <th>Normal/Anormal</th>
                                                <th>Commentaires</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td>Oreille gauche</td>
                                                <td>
                                                    <Form.Item
                                                        name="left_ear_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "NORMAL",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "ANORMAL",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="left_ear_comment">
                                                        <Input/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Oreille droite</td>
                                                <td>
                                                    <Form.Item
                                                        name="right_ear_normal"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "NORMAL",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "ANORMAL",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="right_ear_comments">
                                                        <Input/> 
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>
                                                    <h6><b>IPA :</b></h6>
                                                </td>
                                                <td colspan={2}>
                                                    <Form.Item name="ipa">
                                                        <Input addonAfter="%"/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    <br/><br/>
                                    <h5><b>VACCINATION</b></h5>
                                    <div style={{padding: "15px", background: "#E7DFDE", borderRadius: "9px 9px 9px 0px"}}>
                                            <p>
                                                <b>
                                                    Veuillez indiquer le statut vaccinal du demandeur et tout vaccin administré. Une copie du « carnet de
                                                    vaccinations internationales » ou de la « fiche d’immunisation » doit être jointe à ce formulaire.
                                                </b>
                                            </p>
                                            <p>
                                                Veillez à souligner l’importance des vaccins et à indiquer dans la section des commentaires si le demandeur a
                                                refusé l’un des vaccins.
                                            </p>    
                                    </div>
                                    <br/>
                                    <Table responsive hover striped bordered>
                                        <thead>
                                            <tr>
                                                <th>Vaccin</th>
                                                <th>Immunisé</th>
                                                <th>Date</th>
                                                <th>Commentaire</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr>
                                                <td colspan={4}>Obligatoire : </td>
                                            </tr>
                                            <tr>
                                                <td>Fièvre jaune</td>
                                                <td>
                                                    <Form.Item
                                                        name="immuned_yf"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_yf_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_yf_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Personnel de cuisine</td>
                                                <td colspan={3}></td>
                                            </tr>
                                            <tr>
                                                <td>Hépatite A</td>
                                                <td>
                                                    <Form.Item
                                                        name="immuned_ha"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_ha_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_ha_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Hépatite B</td>
                                                <td>
                                                <Form.Item
                                                        name="immuned_hb"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_hb_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_hb_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Typhoïde</td>
                                                <td>
                                                <Form.Item
                                                        name="immuned_typhoid"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item>            
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_typhoid_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_typhoid_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Méningite</td>
                                                <td>
                                                    <Form.Item
                                                        name="immuned_meningite"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_meningite_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_meningite_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Diphtérie</td>
                                                <td>
                                                    <Form.Item
                                                        name="immuned_diph"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_diph_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_diph_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Tétanos</td>
                                                <td>
                                                    <Form.Item
                                                        name="immuned_teta"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_teta_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_teta_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colspan={4}>Fortement recommandé :</td>
                                            </tr>
                                            <tr>
                                                <td>Covid 19</td>
                                                <td>
                                                <Form.Item
                                                        name="immuned_covid"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_covid_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_covid_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Hépatite A</td>
                                                <td>
                                                    <Form.Item
                                                        name="immuned_ha"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_ha_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_ha_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Hépatite B</td>
                                                <td>
                                                <Form.Item
                                                        name="immuned_hb"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_hb_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_hb_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Tétanos</td>
                                                <td>
                                                    <Form.Item
                                                        name="immuned_teta"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_teta_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_teta_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Polio</td>
                                                <td>
                                                <Form.Item
                                                        name="immuned_polio"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_polio_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td> 
                                                <td>
                                                    <Form.Item name="immuned_polio_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Méningococcie</td>
                                                <td>
                                                <Form.Item
                                                        name="immuned_menin"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>  
                                                <td>
                                                    <Form.Item name="immuned_menin_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_menin_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Diphtérie</td>
                                                <td>
                                                    <Form.Item
                                                        name="immuned_diph"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_diph_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_diph_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                            <tr>
                                                <td>Rage*</td>
                                                <td>
                                                <Form.Item
                                                        name="immuned_rage"
                                                        rules={[
                                                            {
                                                                required: true,
                                                                message:
                                                                    "Champs obligatoire",
                                                            },
                                                        ]}
                                                        >
                                                            <Radio.Group
                                                                optionType="button"
                                                                buttonStyle="solid"
                                                                options={[
                                                                    {
                                                                        label: "OUI",
                                                                        value: 1,
                                                                    },
                                                                    {
                                                                        label: "NON",
                                                                        value: 0,
                                                                    }
                                                                ]}
                                                            />
                                                        </Form.Item> 
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_rage_date">
                                                        <DatePicker placeholder="" format="DD/MM/YYYY"/>
                                                    </Form.Item>
                                                </td>
                                                <td>
                                                    <Form.Item name="immuned_rage_comments">
                                                        <TextArea autoSize/>
                                                    </Form.Item>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                    */}
                                    <div><i>(*) Fortement recommandé aux employés qui pourraient être en contact avec la faune dans le cadre de leur travail.</i></div>
                                    <div style={{padding: "10px", borderRadius: "6px"}}>
                                        <p>Déclaration à signer par l’employé(e) s’il/si elle refuse un vaccin.</p>
                                        <p>
                                            <b>
                                            « Je déclare par la présente avoir refusé l’administration des vaccins susmentionnés, ce après avoir pris connaissance de leur recommandation et eu égard au profil de risque épidémiologique élevé de la Guinée. Ma décision concernant le vaccin a été prise en toute connaissance de cause. »
                                            </b>
                                        </p>
                                        <div style={{borderRadius: "6px", padding: "8px"}}>
                                        <Row>
                                            <Col lg={4} md={4}>
                                                <Space direction="vertical">
                                                    <h5>
                                                        <b>NOM</b>
                                                    </h5>
                                                    {candidat.name}
                                                </Space> 
                                            </Col>
                                            <Col lg={4} md={4}> 
                                                <Space direction="vertical">
                                                    <h5>
                                                        <b>SIGNATURE</b>
                                                    </h5>
                                                    {((candidat.medecine_questions && candidat.medecine_questions.signaturenv!=null) || (signatureNoVaccin!=null && signatureNoVaccin!="")) ?
                                                        <Image style={{cursor: "pointer"}} preview={false} onClick={() => {if(readOnly==0) {setShowNoVaccinSignaturePad(true)}}} src={signatureNoVaccin} width="100%"/>
                                                        :
                                                        <>
                                                        {readOnly==0 && 
                                                            <Button 
                                                                type="primary" 
                                                                icon={<UploadIcon size={20} />} 
                                                                onClick={() => {setShowNoVaccinSignaturePad(true)}}  
                                                                >
                                                                <b>SIGNER</b> 
                                                            </Button>} 
                                                         </>
                                                    }
                                                </Space>
                                            </Col>
                                            <Col lg={4} md={4}>
                                                
                                            </Col>
                                        </Row>
                                        </div>
                                    </div>
                                    {candidat.medecine_questions &&
                                        <div style={{background: "#E7DFDE", padding: "10px", borderRadius: "6px"}}>
                                            <div style={{borderRadius: "6px", padding: "8px", background: "#EEE"}}>
                                            <Row>
                                                <Col lg={4} md={4}>
                                                    <Space direction="vertical">  
                                                        <h5> 
                                                            <b>MEDECIN</b>
                                                        </h5>
                                                       {candidat.medecine_questions.user  && candidat.medecine_questions.user.firstname+" "+candidat.medecine_questions.user.lastname}
                                                    </Space> 
                                                </Col>
                                                <Col lg={4} md={4}> 
                                                    <Space direction="vertical">
                                                        <h5>
                                                            <b>SIGNATURE</b>  
                                                        </h5>
                                                        {(candidat.medecine_questions.user && candidat.medecine_questions.user.signature) &&
                                                            <Image style={{cursor: "pointer"}} preview={false}  src={candidat.medecine_questions.user.signature} width="100%"/>
                                                        }
                                                    </Space>
                                                </Col>
                                                <Col lg={4} md={4}>
                                                    <Space direction="vertical">
                                                    <h5>  
                                                        <b>DATE</b>  
                                                    </h5>
                                                    <Moment 
                                                        date={candidat.created_at}
                                                        format="DD/MM/YYYY"
                                                    />
                                                </Space>
                                                </Col>
                                            </Row>
                                            </div>
                                    </div>
                                    }
                                    <br/>
                                    {readOnly==0 &&
                                    <Form.Item>
                                        <Button
                                            loading={isFormProcessing}
                                            type="primary"
                                            size="large"
                                            htmlType="submit" 
                                        >
                                            <b>SAUVEGARDER</b>
                                        </Button>
                                    </Form.Item>}
                                </Form>
                            </Col>
                        </Row> 
                        </div>
                        </div>
                    </Container>
                </> 
            ),
        },
    ]; 
    return (
        <>
            <Tabs items={tabItems} animated />
            <Modal
                title={<b>SIGNER L'AUTHENTICITE DES REPONSES DONNEES</b>}
                footer={null}   
                width="70%" 
                open={showSignaturePad}
                onCancel={() => {setShowSignaturePad(false)}} 
                destroyOnClose>
                    <SignaturePad s_im={setSignatureIm} form_type={formType} candidat={candidat} handler={() =>{setShowSignaturePad(false); notification.success({message: "Signature enregistrées"})}}/>
                </Modal>  
            <Modal
                title={<b>SIGNER LA DECHARGE</b>}
                footer={null}   
                width="70%" 
                open={showNoVaccinSignaturePad}
                onCancel={() => {setShowNoVaccinSignaturePad(false)}}  
                destroyOnClose> 
                    <SignaturePadNoVaccin s_im={setSignatureNoVaccin} form_type={formType} candidat={candidat} handler={() =>{setShowNoVaccinSignaturePad(false);  notification.success({message: "Signature enregistrées"})}}/>
                </Modal>  
        </>
    );
};
export default MedForm;