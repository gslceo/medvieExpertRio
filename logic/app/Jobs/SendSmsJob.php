<?php

namespace App\Jobs;

use App\Helpers\Osms;
use App\Helpers\PhoneHelper;
use App\Models\Customer;
use App\Models\PlatformNotification;
use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldBeUnique;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Http;
use phpDocumentor\Reflection\Types\Integer;

class SendSmsJob implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    protected $message;
    protected $customers;
    protected $include_link;

    public $tries = 3;        // retry
    public $timeout = 30;     // seconds
    /**
     * Create a new job instance.
     *
     * @return void
     */
    public function __construct(string $message, Collection $customers, int $include_link) {
        $this->message = $message; 
        $this->customers = $customers;
        $this->include_link = $include_link;
    } 

    /**
     * Execute the job.
     *
     * @return void
     */
    public function handle() {
         /*$smsapiconfig = [
            'clientId' => config('app.clientId'),
            'clientSecret' => config('app.clientSecret'),
        ];
        $osms = new Osms($smsapiconfig);
        $osms->setVerifyPeerSSL(false);
 
        sleep(3);
        
        $tokenResponse = $osms->getTokenFromConsumerKey();
        if (!empty($tokenResponse['access_token'])) {
            Log::error('SMS token error', ['phone' => $this->phone]);
            return;
        }  
        $smsResponse = $osms->sendSMS(
            'tel:+2246240000',
            'tel:+'.$this->phone,
            $this->message,
            'MEDVITALE'
        );
        if (!empty($smsResponse['error'])) { 
            Log::error('SMS send error', [
                'phone' => $this->phone, 
                'error' => $smsResponse['error']
            ]);
        }else{
            Log::info('SMS success', [
                'phone' => $this->phone, 
            ]);
        }*/
        $ph = new PhoneHelper();
        foreach($this->customers as $c) {
            if($this->include_link == 1) {
                PlatformNotification::create([
                    "type" => "sms",
                    "content" => $this->message." https://patient.medvitale.app/#/scanpatientcode/".urlencode($c->candidate_code),
                    "mobile" => $ph->getWellFormated($c->mobile_first, '224'),
                    "email" => '0',
                    "customer_id" => $c->id,
                ]); 
            }else{
                PlatformNotification::create([
                    "type" => "sms",
                    "content" => $this->message,
                    "mobile" => $ph->getWellFormated($c->mobile_first, '224'),
                    "customer_id" => $c->id,
                    "email" => '0', 
                    "customer_id" => $c->id,
                ]);
            }
        }
    }
}
