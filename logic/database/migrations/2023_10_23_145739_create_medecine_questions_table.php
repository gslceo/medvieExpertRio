<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

use function Ramsey\Uuid\v1;

class CreateMedecineQuestionsTable extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('medecine_questions', function (Blueprint $table) {
        $table->id();
        $table->timestamps();
        
        $table->integer("form_type")->default((0)); //d 

        //1. Antécédents familiaux
        $table->integer("has_heart_disease_high_bp")->nullable();
         $table->integer("has_epilepsy")->nullable(); //d
         $table->integer("has_glaucom")->nullable(); //d
         $table->integer("has_diabete")->nullable(); //d
         $table->integer("has_cancer_blood_disease")->nullable(); //d
         $table->integer("has_hereditary_disease")->nullable(); //d
         $table->integer("has_breath_disease")->nullable(); //d
         $table->text("precisions_ant_family")->nullable(); //d
        
        //2. Antécédents médicaux

         $table->integer("has_frequent_headach")->nullable(); //d
         $table->integer("has_dizziness")->nullable(); //d
         $table->integer("has_trauma")->nullable(); //d
         $table->integer("has_med_epilepsy")->nullable(); //d
         $table->integer("has_mental_trouble")->nullable(); //d
         $table->integer("has_heart_trouble")->nullable(); //d
         $table->integer("has_hyper_ta")->nullable(); //d
         $table->integer("has_asthma")->nullable(); //d
         $table->integer("has_tb_pneumonia")->nullable(); //d
         $table->integer("has_orl_trouble")->nullable(); //d
         $table->integer("has_speak_trouble")->nullable(); //d
         $table->integer("has_tumor_cancer")->nullable(); //d
         $table->integer("has_skin_trouble")->nullable(); //d
         $table->integer("has_bone_disease")->nullable(); //d
         $table->integer("has_kidney_stones")->nullable(); //d
         $table->integer("has_prostate_trouble")->nullable(); //d
         $table->integer("is_pregnant")->nullable(); //d
         $table->string("pregnancy_age")->nullable();
         $table->integer("has_teeth_problem")->nullable();
         $table->integer("has_auto_immune_disorders")->nullable();
         $table->integer("has_organ_transplant")->nullable();
         $table->integer("used_entertainment_drugs")->nullable();
         $table->integer("has_blood_coagulation_disorders")->nullable();
         $table->integer("is_exposed_true")->nullable();
         $table->integer("is_exposed_true_delay")->nullable();
         $table->string("is_exposed_true_protection")->nullable();
         $table->integer("has_organ_translpant")->nullable();
         $table->string("pregnancy_complications")->nullable();
         $table->integer("has_gastro_inflammation")->nullable(); //d
         $table->integer("has_gastro_trouble")->nullable(); //d
         $table->integer("has_rectal_bleed")->nullable(); //d 
         $table->integer("has_med_diabete")->nullable(); //d
         $table->integer("has_thyroid_disease")->nullable(); //d
         $table->integer("has_blood_diseases")->nullable(); //d
         $table->integer("has_sti")->nullable(); //d
         $table->text("ant_med_others")->nullable(); //d

         $table->integer("has_allergy")->nullable(); //d
         $table->integer("has_been_hospitalized")->nullable(); //d
         $table->integer("has_done_surgery")->nullable(); //d
         $table->integer("has_tropical_disease")->nullable(); //d
         $table->integer("has_eye_trouble")->nullable(); //d
         $table->integer("has_med_cancer_tumor")->nullable(); //d
         $table->integer("is_workspace_harmful")->nullable(); //d
         $table->integer("has_weight_loss")->nullable(); //d
         $table->text("precisions_ant_med")->nullable(); //d

        //3. Histoire sociale
         $table->integer("is_alcoholic")->nullable();//d
         $table->integer("use_intertainment_drugs")->nullable(); //d
         $table->integer("do_sport_hobbies")->nullable();//d
         $table->integer("smokes_tobacco")->nullable(); //d
         $table->integer("alcohol_frequency")->nullable(); //d
         $table->string("alcohol_quantity")->nullable(); //d
         $table->string("cigaret_quantity_day")->nullable(); //d
         $table->integer("sport_type_frequency")->nullable(); //d
         $table->text("comment_social")->nullable(); //d

        //4. Bilan psychologique
         $table->integer("has_advise_work_avoid")->nullable(); //d
         $table->integer("has_nervous_trouble")->nullable(); //d
         $table->integer("has_nervous_trouble_no_reason")->nullable(); //d
         $table->integer("has_attend_psycho_specialist")->nullable(); //d
         $table->integer("is_acrophobic_claustrophobic")->nullable(); //d
         $table->integer("has_aknowledge_work_incapacity")->nullable(); //d
         $table->integer("has_aknowledge_tasks_security_requirement")->nullable(); //d
         $table->integer("has_attempt_suicide")->nullable(); //d
         $table->integer("has_frequent_depression")->nullable(); //d
         $table->integer("has_transmitted_thinkings")->nullable(); //d
         $table->integer("has_super_powers")->nullable(); //d
         $table->integer("has_frequent_irritation")->nullable();  //d
         $table->integer("has_frequent_nervous_nocontrol")->nullable();  //d
         $table->integer("is_known_quarrelsome")->nullable(); //d
         $table->integer("has_frequent_hustle_nervous")->nullable();  //d
         $table->text("precisions_psycho")->nullable(); //d

         //4. Bilan psychologique nouveau

          $table->integer("cant_stop_worry")->nullable();
          $table->integer("spend_more_time_home_job")->nullable();
          $table->integer("sleepless_thinking")->nullable();
          $table->integer("is_often_down")->nullable();
          $table->integer("sleepless_thinking")->nullable();
          $table->integer("cant_concentrate_task")->nullable();
          $table->integer("has_nervous_trouble")->nullable();
          $table->integer("do_people_say_worry")->nullable();
          $table->integer("has_muscle_underpressure")->nullable();
          $table->integer("cant_sit_without_move")->nullable();
          $table->integer("hands_sweat")->nullable();
          $table->integer("has_no_more_pleasure")->nullable();
          $table->integer("sleepless_at_night")->nullable();
          $table->integer("appetite_change")->nullable();
          $table->integer("cant_concentrate")->nullable();
          $table->integer("is_more_worry")->nullable();
          $table->integer("cant_relax")->nullable();
          $table->integer("cant_handle_daily")->nullable();
          $table->integer("cant_be_friend")->nullable();
          $table->integer("is_pessimistic")->nullable();
          $table->integer("feel_lonely")->nullable();

          //Epworth
         $table->integer("epworth_sat_reading")->nullable();
         $table->integer("epworth_watch_tv")->nullable();
         $table->integer("epworth_sat_inactive")->nullable();
         $table->integer("epworth_car_passenger")->nullable();
         $table->integer("epworth_lay_rest_day")->nullable();
         $table->integer("epworth_sat_talk")->nullable();
         $table->integer("epworth_sat_quite_no_alcohol")->nullable();
         $table->integer("epworth_car_traffic")->nullable();
         $table->integer("epworth_others")->nullable();

        // 5. Respiration/tuberculose
         $table->integer("has_frequent_morning_cough")->nullable(); //dd
         $table->integer("has_frequent_day_night_cough")->nullable();  //d
         $table->integer("has_frequent_mucositis_day_night")->nullable();  //d
         $table->integer("has_spit_blood")->nullable();  //d
         $table->integer("feel_chest_tighten")->nullable();  //d
         $table->integer("is_bothered_shortness_breath")->nullable(); //d
         $table->integer("has_day_worse_shortness_breath")->nullable(); //d
         $table->integer("has_chest_whistle")->nullable(); //d
         $table->integer("has_last_three_years_chest_disease")->nullable(); //d
         $table->integer("has_chest_injury_surgery")->nullable(); //d
         $table->integer("has_heart_disease_tb")->nullable(); //d
         $table->integer("has_bronchitis_pneumonia_pleurisy")->nullable(); //d
         $table->integer("has_pulmonary_tb_asthma")->nullable(); //d
         $table->text("precisions_tb")->nullable(); //d

        //6. Traitement médicamenteux
         $table->integer("current_medication_type_dosage")->nullable(); //d
         $table->integer("allergy_food")->nullable(); //d
         $table->integer("allergy_drug")->nullable();  //d
         $table->integer("chemical_products")->nullable();  //d
         $table->integer("allergy_others")->nullable();  //d

        //QUESTIONNAIRE SUR LA SANTÉ AU TRAVAIL 
         $table->integer("has_exposed_chemical")->nullable(); //d
         $table->string("chemical_exposition_delay")->nullable();  //d
         $table->integer("used_chemical_protection")->nullable();  //d
         $table->integer("has_exposed_noise")->nullable(); //d
         $table->string("has_exposed_noise_delay")->nullable(); //d
         $table->integer("has_exposed_noise_protection")->nullable(); //d
         $table->integer("has_exposed_vibrations")->nullable(); //d
         $table->string("has_exposed_vibrations_delay")->nullable(); //d
         $table->integer("has_exposed_vibrations_protection")->nullable(); //d  
         $table->integer("has_exposed_radioactivity")->nullable(); //d
         $table->string("has_exposed_radioactivity_delay")->nullable(); //d
         $table->integer("has_exposed_radioactivity_protections")->nullable(); //d
         $table->integer("has_exposed_asbestos_dust")->nullable(); //d
         $table->string("has_exposed_asbestos_dust_delay")->nullable();  //d
         $table->integer("has_exposed_asbestos_dust_protection")->nullable(); //d
         $table->integer("has_exposed_lead")->nullable(); //d
         $table->string("has_exposed_lead_delay")->nullable(); //d
         $table->integer("has_exposed_lead_protection")->nullable(); //d
         $table->integer("has_exposed_other_dust")->nullable(); //d
         $table->string("has_exposed_other_dust_delay")->nullable(); //d
         $table->integer("has_exposed_other_dust_protection")->nullable(); //d
         $table->integer("hazards_protection")->nullable(); //d
         $table->integer("has_last_year_absent_count")->nullable(); //d
         $table->integer("has_last_year_absent_reason")->nullable(); //d
         $table->integer("has_last_year_absent")->nullable(); //d
         $table->integer("has_work_injury_inquiry_compensation")->nullable(); //d
         $table->integer("work_injury_reason")->nullable(); //d
         $table->integer("work_injury_treatment")->nullable(); //d
         $table->integer("work_injury_stills")->nullable(); //d
         $table->integer("work_injury_stills_manifestation")->nullable(); //d
         $table->integer("has_work_heavy_engin")->nullable(); //d
         $table->integer("has_work_lifting_bending")->nullable(); //d
         $table->integer("has_work_surface_light")->nullable(); //d
         $table->integer("has_work_offshore")->nullable(); //d
         $table->integer("electrolytes")->nullable(); //d
         $table->integer("is_bilirubin_normal")->nullable(); //d
         $table->integer("is_crp_normal")->nullable(); //d
         $table->integer("has_work_stand_long")->nullable(); //d
         $table->integer("has_work_drive_passengers")->nullable(); //d
         $table->integer("has_work_office")->nullable(); //d
         $table->integer("has_work_confined")->nullable(); //d
         $table->integer("has_work_height")->nullable(); //d
         $table->integer("has_work_wildlife")->nullable(); //d
         $table->integer("has_work_sea")->nullable(); //d
         $table->integer("has_work_underground")->nullable(); //d
         $table->integer("has_work_high_temperature")->nullable(); //d

        //EXAMEN MÉDICAL
         $table->integer("height")->nullable(); //d
         $table->integer("weight")->nullable(); //d
         $table->integer("imc")->nullable();  //d
         $table->integer("temperature")->nullable(); //d
         $table->integer("orl_normal")->nullable();  //d

         $table->integer("eye_normal")->nullable(); //d
         $table->integer("teeth_mouth_normal")->nullable(); //d
         $table->integer("breathe_normal")->nullable(); //d
         $table->integer("cardiovascular_normal")->nullable(); //d
         $table->integer("abdomen_normal")->nullable(); //d
         $table->integer("musculoskeletal_normal")->nullable(); //d
         $table->integer("ends_normal")->nullable(); //d
         $table->integer("genitourinary_normal")->nullable(); //d
         $table->integer("comment_clinical_observation")->nullable(); //d
         $table->integer("arterial_pressure")->nullable(); //d
         $table->integer("arterial_pressure_confirmation")->nullable(); //d 
         $table->integer("spo2")->nullable(); //d 
         $table->integer("breathe_frequency")->nullable(); //d
         $table->integer("cardiac_frequency")->nullable(); //d
         $table->integer("heartbeat")->nullable(); //d

         $table->integer("is_skin_normal")->nullable();
         $table->integer("hand_arm_face_skin_infected")->nullable();
         $table->integer("boil_stye_septic_finger")->nullable();
         $table->integer("lymph_node")->nullable();
         $table->integer("head_neck")->nullable(); 

         $table->integer("eye_flow")->nullable();
         $table->integer("nose_normal")->nullable();
         $table->integer("throat_normal")->nullable();
         $table->integer("teeth_mouth_normal")->nullable();
         $table->integer("hernia_sites")->nullable();
         $table->integer("neurological_examination")->nullable();
         $table->integer("reflex")->nullable();
         $table->integer("muscular_strength")->nullable();
         $table->integer("sensitivity")->nullable();
         $table->integer("romberg_test")->nullable();

          //LABO
         $table->string("glucose")->nullable();
         $table->string("blood")->nullable();
         $table->string("bilirubine")->nullable();
         $table->string("leucocytes")->nullable();
         $table->string("cetone")->nullable();
         $table->string("proteine")->nullable();

         $table->integer("blood_formula_normal")->nullable();
         $table->integer("glycemy_normal")->nullable();
         $table->integer("uree_normal")->nullable();
         $table->integer("creatine_normal")->nullable();
         $table->integer("serology_ha_normal")->nullable();
         $table->integer("serology_hb_normal")->nullable();
         $table->integer("selle_normal")->nullable();
         $table->integer("idr_normal")->nullable();
         $table->integer("cholesterol_normal")->nullable();
         $table->integer("triglyceride_normal")->nullable();
         $table->integer("alat_asat_normal")->nullable();
         $table->integer("gamma_gt_normal")->nullable();

        //DRUG
         $table->integer("amphetamine_positive")->nullable();
         $table->integer("benzodiazepine_positive")->nullable();
         $table->integer("cannabinoide_positive")->nullable();
         $table->integer("opiace_positive")->nullable();
         $table->integer("cocain_positive")->nullable();

        //IM
         $table->integer("rest_ecg_normal")->nullable();
         $table->integer("effort_ecg_normal")->nullable();
         $table->integer("radio_normal")->nullable();

        //VISION
         $table->integer("chrome_vision_normal")->nullable();
         $table->string("woglass_right_far")->nullable();
         $table->string("woglass_right_near")->nullable();
         $table->string("wglass_right")->nullable();
         $table->integer("visual_area_normal")->nullable();
         $table->string("woglass_left_far")->nullable();
         $table->string("woglass_left_near")->nullable();
         $table->string("wglass_left")->nullable();

         $table->string("cvf_measured")->nullable();
         $table->string("vems_one_measured")->nullable();
         $table->string("vems_percent_measured")->nullable();
         $table->string("cvf_forecasted")->nullable();
         $table->string("vems_one_forecasted")->nullable();
         $table->string("vems_percent_forcasted")->nullable();
         $table->string("cvf_percent_forcasted")->nullable();
         $table->string("vems_one_percent_forcasted")->nullable();
         $table->string("vems_percent_percent_forcasted")->nullable();
         $table->string("comments_spiro")->nullable();

         $table->integer("left_ear_normal")->nullable();
         $table->integer("left_ear_comment")->nullable();
         $table->integer("right_ear_normal")->nullable();
         $table->string("right_ear_comments")->nullable();
         $table->string("ipa")->nullable();

         $table->integer("immuned_yf")->nullable();
         $table->dateTime("immuned_yf_date")->nullable();
         $table->string("immuned_yf_comments")->nullable();
         $table->integer("immuned_ha")->nullable();
         $table->dateTime("immuned_ha_date")->nullable();
         $table->string("immuned_ha_comments")->nullable();
         $table->integer("immuned_hb")->nullable();
         $table->dateTime("immuned_hb_date")->nullable();
         $table->string("immuned_hb_comments")->nullable();
         $table->integer("immuned_typhoid")->nullable();
         $table->dateTime("immuned_typhoid_date")->nullable();
         $table->string("immuned_typhoid_comments")->nullable();
         $table->integer("immuned_meningite")->nullable();
         $table->dateTime("immuned_meningite_date")->nullable();
         $table->string("immuned_meningite_comments")->nullable();
         $table->integer("immuned_diph")->nullable();
         $table->dateTime("immuned_diph_date")->nullable();
         $table->string("immuned_diph_comments")->nullable();
         $table->integer("immuned_teta")->nullable();
         $table->dateTime("immuned_teta_date")->nullable();
         $table->string("immuned_teta_comments")->nullable();
         $table->integer("immuned_covid")->nullable();
         $table->dateTime("immuned_covid_date")->nullable();
         $table->string("immuned_covid_comments")->nullable();
         $table->integer("immuned_polio")->nullable();
         $table->dateTime("immuned_polio_date")->nullable();
         $table->string("immuned_polio_comments")->nullable();
         $table->integer("immuned_menin")->nullable();
         $table->dateTime("immuned_menin_date")->nullable();
         $table->string("immuned_menin_comments")->nullable();
         $table->integer("immuned_rage")->nullable();
         $table->dateTime("immuned_rage_date")->nullable(); 
         $table->string("immuned_rage_comments")->nullable();

         $table->string("impression_cognitif")->nullable();
         $table->string("impression_comportement");
         $table->string("impression_social");
         
         $table->string("signature");
         $table->string("signaturenv")->nullable();

        $table->string('file')->nullable(); 
        $table->integer('user_id');  
        $table->bigInteger('customer_id');
        }); 
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('medecine_questions');
    }
}