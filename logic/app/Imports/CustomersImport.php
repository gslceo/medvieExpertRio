<?php

namespace App\Imports;

use App\Models\Customer;
use App\Models\Company;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\SkipsOnFailure;
use Maatwebsite\Excel\Concerns\SkipsFailures;
use Illuminate\Support\Carbon;

class CustomersImport implements ToModel, WithHeadingRow, SkipsOnFailure
{
    use SkipsFailures;

    private Company $company;
    private int $userId;
    public int $successCount = 0;
    public array $errors = [];

    private array $aliases = [
        'name'                 => ['nom_complet', 'nom_complete', 'nom', 'fullname'],
        'birthdate'            => ['date_de_naissance', 'date_naissance', 'naissance', 'dob'],
        'nationality'          => ['nationalite', 'nation', 'pays'],
        'matricule'            => ['matricule', 'mat'],
        'job'                  => ['emploi_poste', 'emploiposte', 'emploi', 'poste', 'profession', 'metier'],
        'category'             => ['categorie', 'category', 'cat'],
        'sub_category'         => ['sous_categorie', 'souscategorie', 'sub_category'],
        'reason'               => ['motif', 'reason', 'raison'],
        'address'              => ['adresse_complete', 'adressecomplete', 'adresse', 'address'],
        'mobile_first'         => ['telephone_mobile', 'telephonemobile', 'mobile', 'telephone', 'tel', 'mobile_first'],
        'mobile_second'        => ['telephone_mobile_residentiel', 'telephonemobileresidentiel', 'telephone_residentiel', 'mobile_second'],
        'idnumber'             => ['num_passeport_carte_id', 'num_passeportcarte_id', 'num_passeportcarteid', 'num_passeport', 'passeport', 'carte_id', 'idnumber', 'num_id'],
        'idnumber_expire_date' => ['date_dexpiration_passeport', 'datedexpirationpasseport', 'date_expiration_passeport', 'expiration_passeport'],
        'email'                => ['e_mail', 'email', 'mail', 'courriel'],
        'sos_person_name'      => ['personne_a_contacter', 'personneacontacter', 'nom_personne_a_contacter', 'contact_nom', 'sos_nom'],
        'sos_person_mobile'    => ['contact_de_la_personne_a_contacter', 'contactdelapersonneacontacter', 'contact_personne_a_contacter', 'contact_urgence', 'sos_mobile'],
        'sos_person_email'     => ['e_mail_de_la_personne_a_contacter', 'emaildelapersonneacontacter', 'email_personne_a_contacter', 'sos_email'],
        'link'                 => ['lien_externe', 'lienexterne', 'lien', 'link'],
    ];

    public function __construct(Company $company, int $userId)
    {
        $this->company = $company;
        $this->userId  = $userId;
    }

    public function model(array $row)
    {
        $row = $this->normalizeRow($row);
        $line = $this->successCount + count($this->errors) + 2;

        $required = ['name','mobile_first','birthdate','nationality','matricule','job','category','reason','address','idnumber','idnumber_expire_date','sos_person_name','sos_person_mobile'];
        foreach ($required as $req) {
            $val = $row[$req] ?? null;
            if ($val === null || $val === '') {
                $this->errors[] = "Ligne $line : champ « $req » manquant";
                return null;
            }
        }

        $existing = Customer::where('mobile_first', $row['mobile_first'])->first();
        if ($existing) {
            $this->errors[] = "Ligne $line : candidat DÉJÀ ENREGISTRÉ — {$existing->name} (dossier {$existing->candidate_code}, tél {$existing->mobile_first})";
            return null;
        }

        $birthdate = $this->parseDate($row['birthdate']);
        if (!$birthdate) {
            $this->errors[] = "Ligne $line : date de naissance invalide ({$row['birthdate']})";
            return null;
        }
        $expire = $this->parseDate($row['idnumber_expire_date']);
        if (!$expire) {
            $this->errors[] = "Ligne $line : date d'expiration invalide ({$row['idnumber_expire_date']})";
            return null;
        }

        $n_ext = Customer::where('company_id', $this->company->id)->count() + 1;
        $ccode = "MV/" . $this->company->short_name . "/" . $n_ext;
        while (Customer::where('candidate_code', $ccode)->exists()) {
            $n_ext++;
            $ccode = "MV/" . $this->company->short_name . "/" . $n_ext;
        }

        $this->successCount++;

        return new Customer([
            'name'                 => $row['name'],
            'matricule'            => $row['matricule'],
            'birthdate'            => $birthdate,
            'nationality'          => $row['nationality'],
            'company_id'           => $this->company->id,
            'job'                  => $row['job'],
            'reason'               => $this->parseReason($row['reason']),
            'address'              => $row['address'],
            'category'             => $this->parseCategory($row['category']),
            'sub_category'         => $row['sub_category'] ?? null,
            'mobile_first'         => $row['mobile_first'],
            'mobile_second'        => $row['mobile_second'] ?? '',
            'idnumber'             => $row['idnumber'],
            'idnumber_expire_date' => $expire,
            'email'                => $row['email'] ?? '',
            'sos_person_name'      => $row['sos_person_name'],
            'sos_person_mobile'    => $row['sos_person_mobile'],
            'sos_person_email'     => $row['sos_person_email'] ?? '',
            'link'                 => $row['link'] ?? null,
            'candidate_code'       => $ccode,
            'user_id'              => $this->userId,
            'status'               => 0,
            // Valeurs par défaut pour les colonnes NOT NULL non fournies par l'Excel
            'gender'               => 'N/A',
            'sign_consent'         => 0,
        ]);
    }

    private function normalizeRow(array $row): array
    {
        $normalized = [];
        foreach ($row as $k => $v) {
            $normalized[$this->normalizeKey($k)] = is_string($v) ? trim($v) : $v;
        }
        $out = [];
        foreach ($this->aliases as $field => $possibleKeys) {
            $out[$field] = null;
            foreach ($possibleKeys as $key) {
                if (isset($normalized[$key]) && $normalized[$key] !== '' && $normalized[$key] !== null) {
                    $out[$field] = $normalized[$key];
                    break;
                }
            }
        }
        return $out;
    }

    private function normalizeKey($k): string
    {
        $k = @iconv('UTF-8', 'ASCII//TRANSLIT', (string)$k);
        $k = preg_replace('/[^a-zA-Z0-9]+/', '_', $k);
        return strtolower(trim($k, '_'));
    }

    private function parseDate($val)
    {
        if ($val instanceof \DateTime) return Carbon::instance($val);
        if (is_numeric($val)) {
            try {
                return Carbon::instance(\PhpOffice\PhpSpreadsheet\Shared\Date::excelToDateTimeObject($val));
            } catch (\Exception $e) {}
        }
        foreach (['d/m/Y', 'Y-m-d', 'd-m-Y', 'm/d/Y'] as $fmt) {
            try { return Carbon::createFromFormat($fmt, $val); } catch (\Exception $e) {}
        }
        return null;
    }

    private function parseCategory($val)
    {
        if (is_numeric($val)) return (int)$val;
        $v = strtolower(trim((string)$val));
        if (str_contains($v, 'conv')) return 1;
        return 0;
    }

    private function parseReason($val)
    {
        if (is_numeric($val)) return (int)$val;
        $v = strtolower(trim((string)$val));
        if (str_contains($v, 'annuel')) return 0;
        if (str_contains($v, 'embauche')) return 1;
        if (str_contains($v, 'permis')) return 2;
        if (str_contains($v, 'journal')) return 3;
        return 0;
    }
}