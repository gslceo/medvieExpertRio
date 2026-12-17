<?php

use App\Http\Controllers\api\CompanyController;
use App\Http\Controllers\api\CustomerController;
use App\Http\Controllers\api\LaboController;
use App\Http\Controllers\api\PlatformNotificationController;
use App\Models\PlatformNotification;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API! 
| 
*/

//USER ROUTES    

Route::post('/login', 'App\Http\Controllers\api\UserController@login')->name('user.login'); //OK
Route::post('/logout', 'App\Http\Controllers\api\UserController@logout')->name('user.logout'); //OK
Route::post('/updateuser/{id}', 'App\Http\Controllers\api\UserController@updateProfile')->name('user.update'); //OK
Route::post('/confirmusermobile/{id}', 'App\Http\Controllers\api\UserController@confirmMobile')->name('user.confirm'); //OK

Route::post('/adduserphoto/{id}', 'App\Http\Controllers\api\UserController@addUserPhoto')->name('user.addphoto'); //OK
Route::post('/changeuserpassword', 'App\Http\Controllers\api\UserController@changeUserPassword')->name('user.reset');

Route::post('/changeuserpassword/{id}', 'App\Http\Controllers\api\UserController@changeUserPassword')->name('user.changepwd'); //OK
Route::get('/getuser/{id}/{aid}', 'App\Http\Controllers\api\UserController@getUser')->name('user.get'); //OK
Route::post('/createuser/{aid}', 'App\Http\Controllers\api\UserController@add')->name('user.add');  //OK  
Route::post('/edituser/{aid}', 'App\Http\Controllers\api\UserController@edit')->name('user.edit');  //OK  
Route::get('/getplatformusers/{aid}', 'App\Http\Controllers\api\UserController@getPlatformUsers');
Route::post('/deleteuser/{id}/{aid}', 'App\Http\Controllers\api\UserController@deleteUser')->name('user.deleteuser'); //OK
Route::post('/activateuser/{id}/{aid}', 'App\Http\Controllers\api\UserController@activateUser'); //OK 
Route::post('/deactivateuser/{id}/{aid}', 'App\Http\Controllers\api\UserController@deactivateUser'); //OK 
Route::post('/authenticateuser', 'App\Http\Controllers\api\UserController@authenticate'); //OK 
Route::post('/witchuserstatus', 'App\Http\Controllers\api\UserController@switchUserStatus');
Route::get('/getdailycash/{id}', 'App\Http\Controllers\api\UserController@getDailyCash');

//COMPANY 
 
Route::post('/addcompany', [CompanyController::class,'add']);
Route::post('/editcompany', [CompanyController::class ,'edit']);
Route::post('/sendbulksms', [CompanyController::class ,'sendSms']);  
Route::get('/getreceiptcount/{cid}/{st}/{uid}', [CompanyController::class ,'getReceiptCount']); 
Route::get('/getcompany/{id}', [CompanyController::class , 'get']); 
Route::get('/getcompanylist', [CompanyController::class , 'getAll']); 
Route::get("/getplanningcompanies/{id}", [CompanyController::class , 'getPlanningCompanies']);
Route::get("/getcompanyvalist/{id}/{cid}", [CompanyController::class ,'getCompanyVaList']);


//DEPARTMENT
Route::post('/adddepartment', 'App\Http\Controllers\api\DepartmentController@add');
Route::get('/getdepartment/{id}', 'App\Http\Controllers\api\DepartmentController@get');
Route::get('/getdepartments', 'App\Http\Controllers\api\DepartmentController@getAll');
Route::post('/editdepartment', 'App\Http\Controllers\api\DepartmentController@edit');
Route::get('/getservicetree', 'App\Http\Controllers\api\DepartmentController@getServiceTree');


//SERVICE
Route::post('/addservice', 'App\Http\Controllers\api\ServiceController@add');
Route::get('/getservice/{id}', 'App\Http\Controllers\api\ServiceController@get');
Route::get('/getservices', 'App\Http\Controllers\api\ServiceController@getAll');
Route::post('/editservice', 'App\Http\Controllers\api\ServiceController@edit');


//CUSTOMER                 
Route::post('/addcustomer/{uid}', 'App\Http\Controllers\api\CustomerController@create'); //OK    
Route::post('/editcustomer', 'App\Http\Controllers\api\CustomerController@update'); //OK     
Route::get('/getcurrentdaycustomers/{uid}', 'App\Http\Controllers\api\CustomerController@getCurrentDayCustomers');
Route::post('/getcustomersforbilling', 'App\Http\Controllers\api\CustomerController@getCustomersForBilling');
Route::post('/getcustomersummary', 'App\Http\Controllers\api\CustomerController@getCustomerSummary'); 
Route::post('signconsent', [CustomerController::class, 'signConsent']); 
        //CARD ACCESS
Route::post('/initcardaccess', [CustomerController::class, 'initCardAccess']);
Route::post('/accesscustomerfile' , [CustomerController::class, 'accessCustomerFile']);     
 
Route::get('/getcurrentdayqueue/{uid}', 'App\Http\Controllers\api\CustomerController@getCurrentDayQueue');
Route::get('/getcurrentdaysampled/{uid}', 'App\Http\Controllers\api\CustomerController@getCurrentDaySampled');
Route::post('/setcustomersampled', 'App\Http\Controllers\api\CustomerController@setCustomerSampled'); 

Route::get('/getcurrentmonthcustomers/{uid}', 'App\Http\Controllers\api\CustomerController@getCurrentMonthCustomers');
Route::get('/getcustomer/{id}/{uid}', 'App\Http\Controllers\api\CustomerController@getCustomer');
Route::get('/getcustomerresult/{id}', 'App\Http\Controllers\api\CustomerController@getCustomerResult');
Route::get('/getcustomerbyid/{id}/{uid}', 'App\Http\Controllers\api\CustomerController@getCustomerById'); 
Route::get('getlabohistory/{from}/{to}/{uid}', 'App\Http\Controllers\api\CustomerController@getLaboHistory');

Route::get('/getcustomermedicalcheck/{cid}', 'App\Http\Controllers\api\CustomerController@getCustomerMedicalCheck'); 

Route::post('/getmedicalqueue', 'App\Http\Controllers\api\CustomerController@getMedicalQueue');
Route::post('/getlaboqueue', 'App\Http\Controllers\api\CustomerController@getLaboQueue');
Route::post('/getimqueue', 'App\Http\Controllers\api\CustomerController@getImQueue');
Route::post('/getecgqueue', 'App\Http\Controllers\api\CustomerController@getEcgQueue');
Route::post('/getvisioqueue', 'App\Http\Controllers\api\CustomerController@getVisioQueue');
Route::post('/getaudioqueue', 'App\Http\Controllers\api\CustomerController@getAudioQueue');
Route::post('/getdrugqueue', 'App\Http\Controllers\api\CustomerController@getDrugQueue');
Route::post('/getvaccinqueue', 'App\Http\Controllers\api\CustomerController@getVaccinQueue');
Route::post('/getspiroqueue', 'App\Http\Controllers\api\CustomerController@getSpiroQueue');
Route::post('/getcompanycostumers', 'App\Http\Controllers\api\CustomerController@getByCompany');
Route::post('/getpartnerscandidates', 'App\Http\Controllers\api\CustomerController@getPartnersCandidates'); 
Route::get('/getrecordhistory/{cid}/{uid}', 'App\Http\Controllers\api\CustomerController@getRecordHistory');    
Route::post('/getperiodiccompanycostumers', 'App\Http\Controllers\api\CustomerController@getPeriodicByCompany');
Route::post('/getcustomersfromfilters', 'App\Http\Controllers\api\CustomerController@getFromFilters');
Route::post('getconclusioncustomers', 'App\Http\Controllers\api\CustomerController@getConclusionCustomers');  
Route::post("/getcompanycerts", 'App\Http\Controllers\api\CustomerController@getCertsByCompany'); 
Route::post('/getvalidatedcompanycostumers', 'App\Http\Controllers\api\CustomerController@getValidatedByCompany'); 
Route::post("/terminateprocess", 'App\Http\Controllers\api\CustomerController@terminate');
Route::post("/unterminateprocess", 'App\Http\Controllers\api\CustomerController@unterminate');
Route::post("/forwardprocess", 'App\Http\Controllers\api\CustomerController@forward'); 
Route::post("/getcustomerfromcode", 'App\Http\Controllers\api\CustomerController@getFromCode'); 
Route::post("/redirectcandicate", 'App\Http\Controllers\api\CustomerController@redirectCandidate');  
Route::post("/setidfile", 'App\Http\Controllers\api\CustomerController@setIdFile');  
Route::post('/importcustomers', 'App\Http\Controllers\api\CustomerController@import');


//MEDICAL_QUESTIONS 
Route::post('/setmedicalcheck', 'App\Http\Controllers\api\MedecineQuestionsController@setMedicalCheck');
Route::post('/editmedicalcheck', 'App\Http\Controllers\api\MedecineQuestionsController@editMedicalCheck');
Route::get('/getmedicalcheck/{mid}/{uid}', 'App\Http\Controllers\api\MedecineQuestionsController@getMedicalCheck');
Route::get('/getmedicalchecks/{pid}/{uid}', 'App\Http\Controllers\api\MedecineQuestionsController@getMedicalChecks');
Route::post("/setchecksignature", 'App\Http\Controllers\api\MedecineQuestionsController@setSignature'); //sign only tell true
Route::post("/setchecksignaturenv", 'App\Http\Controllers\api\MedecineQuestionsController@setSignatureNv'); //no vaccin

//QUEUE  
Route::get('/getdailyqueue/{did}', 'App\Http\Controllers\api\QueueItemController@getDailyQueue');


//LABORATORY     
Route::post('/setlabodata', 'App\Http\Controllers\api\LaboController@setLaboData');
Route::post('/setbiochimie', 'App\Http\Controllers\api\LaboController@setBiochimie');
Route::post('/sethemato', 'App\Http\Controllers\api\LaboController@setHemato');
Route::post('/setcopro', 'App\Http\Controllers\api\LaboController@setCopro'); 
Route::post('/seturine', 'App\Http\Controllers\api\LaboController@setUrine');
Route::post('/setionogramme', 'App\Http\Controllers\api\LaboController@setIonogramme');
Route::post('/setbloodparasitology', 'App\Http\Controllers\api\LaboController@setBloodParasitology');   
Route::post('/setserologie', 'App\Http\Controllers\api\LaboController@setSerologie');   
Route::post('/setparasitologie', 'App\Http\Controllers\api\LaboController@setParasitologie');
Route::post('/setecbu', 'App\Http\Controllers\api\LaboController@setEcbu');
Route::post('/sethemostase', 'App\Http\Controllers\api\LaboController@setHemostase'); 
Route::get('/getnextlabosample/{uid}', 'App\Http\Controllers\api\LaboController@getSample'); 
Route::post('/makelabosample', 'App\Http\Controllers\api\LaboController@makeSample'); 
Route::post("/validateresultset", [LaboController::class, 'validateResultSet']);
Route::post("/invalidateresultset", [LaboController::class, 'invalidateResultSet']);    


//IM ROUTES
Route::post('/setimdata', 'App\Http\Controllers\api\ImController@setImData');
Route::post('/makeimsample', 'App\Http\Controllers\api\ImController@makeSample');  

//AUDIO ROUTE
Route::post('/setaudiodata', 'App\Http\Controllers\api\AudioTestController@setAudioData');

//VISIO ROUTE
Route::post('/setvisiodata', 'App\Http\Controllers\api\VisioTestController@setVisioData');

//DRUG ROUTE
Route::post('/setdrugdata', 'App\Http\Controllers\api\DrugTestController@setDrugData');

//VACCIN ROUTE
Route::post('/setvaccindata', 'App\Http\Controllers\api\VaccinProcessController@setVaccinData');
Route::post('/addvaccin', 'App\Http\Controllers\api\VaccinProcessController@addVaccin');
Route::post('/editvaccin', 'App\Http\Controllers\api\VaccinProcessController@editVaccin');

//CONCLUSION ROUTES 
Route::post('/addconclusion', 'App\Http\Controllers\api\ConclusionController@addConclusion');
Route::post('/editconclusion', 'App\Http\Controllers\api\ConclusionController@editConclusion'); 
Route::post('/setcertificate', 'App\Http\Controllers\api\ConclusionController@setCertificate');   
Route::post('/setcertificateprinted', 'App\Http\Controllers\api\ConclusionController@setCertificatePrinted');   
Route::post('/deleteloadedcertificate', 'App\Http\Controllers\api\ConclusionController@deleteLoadedCertificate') ; 
Route::post('/sharecertificate', 'App\Http\Controllers\api\ConclusionController@share') ;       
Route::post('/savecertificate', 'App\Http\Controllers\api\ConclusionController@saveCertificate');    
Route::post('/senddailycertificates', 'App\Http\Controllers\api\ConclusionController@bulkSendCertificates');  
Route::get("/gettosendlist/{uid}", 'App\Http\Controllers\api\ConclusionController@getToSendList') ;
Route::get("/getsendreport/{uid}", 'App\Http\Controllers\api\ConclusionController@getSendReport');  


//REPORTS CONTROLLER
//Route::get('/getkeystats/{from}/{to}/{id}', 'App\Http\Controllers\api\ReportController@getKeyStats'); 
//Route::get('/getrevenueperdept/{from}/{to}', 'App\Http\Controllers\api\ReportController@getRevenuePerDept');
//Route::get('/countcheckperspeciality/{from}/{to}', 'App\Http\Controllers\api\ReportController@countCheckPerSpeciality');
//Route::get('/getattendanceperdept/{from}/{to}', 'App\Http\Controllers\api\ReportController@getAttendancePerDept');
//Route::get('/getrevenueevolution', 'App\Http\Controllers\api\ReportController@getRevenueEvolution');


//MAIL ROUTES                             
Route::post('/sendemail', '\App\Http\Controllers\api\MailController@sendEmail'); //OK            


Route::post('/sulogin', '\App\Http\Controllers\api\AdminController@suLogin');
Route::post('/sulogout', '\App\Http\Controllers\api\AdminController@suLogout');


Route::get('/getkeystats/{from}/{to}/{id}', '\App\Http\Controllers\api\ReportsController@getKeyStats'); //OK  
Route::get('/getlaterecords/{id}', '\App\Http\Controllers\api\ReportsController@getLateRecords'); //OK  

//SPIRO ROUTES
Route::post('/setspirodata', '\App\Http\Controllers\api\SpirometrieController@setResult');
Route::get('/getspirodata/{cid}/{uid}', '\App\Http\Controllers\api\SpirometrieController@get'); 

// EMPLOYEE ROUTES
Route::post('/createemployee', "\App\Http\Controllers\api\EmployeeController@create");  
Route::post('/editemployee', "\App\Http\Controllers\api\EmployeeController@edit");  
Route::get('/getemployees/{uid}', "\App\Http\Controllers\api\EmployeeController@getAll");    

//ECG ROUTES
Route::post('/setecg', '\App\Http\Controllers\api\EcgController@setEcg'); 

//APPOINTMENTS  
Route::post('/setappointment', 'App\Http\Controllers\api\AppointmentController@setAppointment');        
Route::get('/getappointments/{uid}', 'App\Http\Controllers\api\AppointmentController@getAll');      
Route::post('/editappointment', 'App\Http\Controllers\api\AppointmentController@editAppointment');       
Route::post('/deleteap', 'App\Http\Controllers\api\AppointmentController@delete');       

//BILL ROUTES 
Route::post("/createbill", "App\Http\Controllers\api\BillController@create");  
Route::get("/getbills/{lim}/{offset}/{uid}", "App\Http\Controllers\api\BillController@getBills");   
Route::get("/getcompaniesmonthlystatement/{id}", "App\Http\Controllers\api\BillController@getCompaniesMonthlyStatement");  

//PLATFORM NOTIFICATION
Route::get('/sendnotifications/{type}', [PlatformNotificationController::class, 'sendNotifications']);