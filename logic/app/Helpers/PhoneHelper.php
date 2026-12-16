<?php

namespace App\Helpers ;

class PhoneHelper {
    public function getWellFormated($mobile, $ind){
        // Remove spaces, dashes, parentheses
        $number = preg_replace('/[\s\-\(\)]/', '', $mobile);

        // Remove leading +
        $number = ltrim($mobile, '+');

        // Remove leading 00
        if (str_starts_with($mobile, '00')) {
            $number = substr($mobile, 2);
        }

        // If starts with country code, keep local part
        if (str_starts_with($mobile, $ind)) {
            $number = substr($mobile, strlen($ind));
        }
        // Remove leading 0 (local format)
        $number = ltrim($mobile, '0');
        // Final MSISDN format
        return $ind . $mobile;
    } 
}