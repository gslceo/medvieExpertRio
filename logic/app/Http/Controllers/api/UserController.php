<?php

namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Rules\CheckMobile;
use App\Models\User;
use App\Helpers\PhoneHelper;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use App\Models\HealthInstitution;
use Session;

use App\Helpers\Osms;
use App\Models\Bill;
use Illuminate\Support\Carbon;

class UserController extends Controller
{
    protected $dataResponse;
    private $apiToken;
    public function __construct()
    {
        $this->apiToken = uniqid(base64_encode(Str::random(60)));
    }
    public function login(Request $request)
    {
        //$u = User::find(6);
        //$u->password = Hash::make('bonjour19');
        //$u->save();
        $validator = Validator::make($request->all(), [
            "mobile" => "required",
            "password" => "required"
        ]);
        if (!$validator->fails()) {
            $credentials = $request->only("mobile", "password");
            $ph = new PhoneHelper();
            $mobile = $ph->getWellFormated($request->input('mobile'), '224');
            if (Auth::attempt(['mobile' => $mobile, 'password' => $request->input('password'), 'status' => 1])) {
                Auth::logoutOtherDevices($request->input('password'));
                if (Auth::user()->status == 0) {
                    return response()->json(['status' => 500, 'message' => 'Votre compte est bloqué']);
                }
                return response()->json(['status' => 200, 'user' => Auth::user()]);
            } else {
                return response()->json(['status' => 500, 'message' => "Nom d'utilisateur ou mot de passe incorrecte"]);
            }
        } else {
            return response()->json(['status' => 501, 'message' => "Nom d'utilisateur ou mot de passe incorrecte"]);
        }
    }
    public function authenticate(Request $r)
    {
        if (Auth::check()) {
            if (Auth::user()->id == $r->input('id')) {
                return response()->json(['authenticated' => true, 'user' => Auth::user()]);
            } else {
                return response()->json(['authenticated' => false]);
            }
        } else {
            return response()->json(['authenticated' => false]);
        }
    }
    public function logout(Request $request)
    {
        //Session::flush();
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return response()->json(['status' => '200']);
    }
    public function add(Request $r, $aid)
    {
        $rq = User::where('id', $aid);
        $user = $rq->first();
        if (!$rq->exists() and !($user->role == 9 or $user->role == 901 or $user->role == 9011))
            return response()->json(['status' => 400, 'message' => "Aucune autorisation"]);
        $phoneHelper = new PhoneHelper();
        $validator = Validator::make($r->all(), [
            'firstname' => 'required|max:64',
            'lastname' => 'required|max:64',
            "company_id" => "required",
            'mobile' => ['required', new CheckMobile()],
            'password' => 'required|min:8|max:128',
            'role' => ['required'],
        ]);
        if ($validator->fails())
            return response()->json(['status' => 501, 'message' => 'Donnée invalide! ']);
        $mobile = $phoneHelper->getWellFormated($r->input('mobile'), '224');
        $newUser = User::create([
            'firstname' => $r->input('firstname'),
            'lastname' => $r->input('lastname'),
            "company_id" => $r->input("company_id"),
            'mobile' => $mobile,
            'role' => $r->input('role'),
            'password' => Hash::make($r->input('password')),
        ]);
        if ($newUser == null)
            return response()->json(['status' => 400, 'message' => "Echec de l'operation"]);
        return response()->json(['status' => 200, 'user' => $newUser,  'message' => 'Opération réussie !']);
    }
    public function edit(Request $r, $aid)
    {
        $rq = User::where('id', $aid);
        $user = $rq->first();
        if (!$rq->exists() and !($user->role == 9 or $user->role == 901 or $user->role == 9011))
            return response()->json(['status' => 400, 'message' => "Aucune autorisation"]);
        $validator = Validator::make($r->all(), [
            "id" => "required",
            'firstname' => 'required|max:64',
            'lastname' => 'required|max:64',
            "company_id" => "required",
            'role' => ['required'],
        ]);
        if ($validator->fails())
            return response()->json(['status' => 501, 'message' => 'Donnée invalide! ']);
        User::where("id", $r->input("id"))->update([
            'firstname' => $r->input('firstname'),
            'lastname' => $r->input('lastname'),
            "company_id" => $r->input("company_id"),
            'role' => $r->input('role'), 
        ]);
        return response()->json(['status' => 200,  'message' => 'Opération réussie !']);
    }
    public function getPlatformUsers($aid)
    {
        $requestor = User::find($aid);
        $users = User::orderBy('id', 'desc')->get();
        return response()->json(['status' => 200, 'users' => $users]);
    }
    public function updateProfile(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'firstname' => 'max:64',
            'lastname' => 'max:64',
            'email' => 'email'
        ]);
        if (!$validator->fails()) {
            $userdata = $request->all();
            $user = User::find($id);
            if ($user) {
                foreach ($userdata as $k => $v) {
                    if (!empty($v))
                        $user->$k = $v;
                }
                $user->save();
                return response()->json(["status" => "200", "message" => "Votre profil à été mis à jour !", "user" => $user]);
            } else {
                return response()->json(["status" => "500", "message" => "Erreur : Utilisateur introuvable !"]);
            }
        } else {
            return response()->json(["status" => "501", "message" => "Erreur Formulaire <br/> " . $validator->errors()]);
        }
    }
    public function getUser($id, $aid)
    {
        sleep(3);
        if (!(Auth::user()->id = $aid))
            return response()->json(['status' => 600, 'message' => 'Accès interdit']);
        $user = User::find($id);
        if ($user) {
            return response()->json(['status' => 200, 'message' => 'ok', 'user' => $user]);
        } else {
            return response()->json(['status' => 500, 'message' => 'Utilisateur introuvable']);
        }
    }
    public function changeUserPassword(Request $r)
    {
        if (!Auth::check() || Auth::user()->id != $r->input('aid'))
            return response()->json(['status' => 600, 'message' => 'Accès interdit']);
        $validator = Validator::make($r->all(), [
            'oldpassword' => 'required|min:8',
            'newpassword' => 'required|min:8|confirmed',
        ]);
        if ($validator->fails())
            return response()->json(['status' => 300, 'message' => 'Erreur de validation des données']);

        if (!Hash::check($r->input('oldpassword'), Auth::user()->password) and Auth::user()->role != 901)
            return response()->json(['status' => 301, 'message' => 'Mot de passe initial incorrecte']);
 
        $user = User::find($r->input('aid'));
        $user->password = Hash::make($r->input('newpassword'));
        $user->last_password_change = Carbon::now();
        $user->save();
        return response()->json(['status' => 200, 'message' => 'Le mot de passe à été modifié']);
    }
    public function addUserPhoto(Request $request, $id)
    {
        $user = User::find($id);
        if (!$user) {
            return response()->json(['status' => '500', 'message' => 'Utilisateur invalides']);
        }
        $validator = Validator::make($request->all(), [
            'avatar' => ['required'],
            'avatar.*' => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048'
        ]);
        if ($validator->fails())
            return response()->json(['status' => '501', 'message' => 'Données invalides']);

        if ($request->file()) {  //FILE UPLOAD CODE
            $path = $request->file('avatar')->store('public/avatars');
            if ($path == null)
                return response()->json(['status' => '502', 'message' => 'Impossible de sauvegarder l\'image ' . $path]);

            $user->avatar = $path;
            $user->save();
            return response()->json(['status' => '200', 'message' => 'Logo enregistré avec succès']);
        } else {
            return response()->json(['status' => '504', 'message' => 'Aucun fichier']);
        }
    }
    public function deleteAvatar($id)
    {
        $user = User::find($id);
        if ($user) {
            Storage::delete($user->avatar);
            $user->avatar = null;
            $user->save();
            return response()->json(['status' => '200', 'message' => 'Deleted']);
        } else {
            return response()->json(['status' => '500', 'message' => 'Not Deleted']);
        }
    }
    public function deleteUser(Request $r, $uid, $aid)
    {
        $rq = User::where('id', $aid)->where('role', 8)->orWhere('role', 9)->orWhere('role', 10);
        if ($rq->exists()) {
            $du = User::where('id', $uid)->where('role', '<', 10);
            if ($du->exists()) {
                $du->delete();
                return response()->json(['status' => 200, 'message' => 'Utilisateur supprimé']);
            } else {
                return response()->json(['status' => 404, 'message' => 'Utilisateur introuvable']);
            }
        } else {
            return response()->json(['status' => 400, 'message' => 'Permission non autorisée']);
        }
    }
    public function switchUserStatus(Request $r)
    {
        if (!Auth::check() or Auth::user()->id != $r->input('aid'))
            return response()->json(['status' => 600, 'message' => 'Accès interdit']);
        if (Auth::user()->role != 901)
            return response()->json(['status' => 601, 'message' => 'Utilisateur non autorisé']);
        $usr = User::find($r->input('uid'));
        if ($usr == null)
            return response()->json(['status' => 400, 'message' => 'Utilisateur introuvable']);
        $usr->status =  $r->input('current') == 1 ? 0 : 1;
        $usr->save();
        $message = $usr->status == 1 ? 'Utilisateur activé' : 'Utilisateur bloqué';
        return response()->json(['status' => 200, 'message' => $message]);
    }
    public function getDailyCash($id = 0)
    {
        global $totalCash;
        $totalCash = 0;
        if ($id == 0) {
            if (!(Auth::check()))
                return response()->json(['status' => 300, 'message' => "Utilisateur non autorisé"]);
            $totalCash = Bill::where('created_at', '>', Carbon::now()->startOfDay())->where('created_at', "<", Carbon::now()->endOfDay())->sum("paid_amount");
        } else {
            if (!(Auth::check() and Auth::user()->id == $id))
                return response()->json(['status' => 300, 'message' => "Utilisateur non autorisé"]);
            $totalCash = Bill::where('user_id', $id)->where('created_at', '>', Carbon::now()->startOfDay())->where('created_at', "<", Carbon::now()->endOfDay())->sum("paid_amount");
        }
        return response()->json(['status' => 200, 'totalCash' => $totalCash]);
    }
    public function getUserWeeklyCash($id, $from, $to)
    {
        $totalCash = 0;
        if ($id == 0) {
            if (!(Auth::check()))
                return response()->json(['status' => 300, 'message' => "Utilisateur non autorisé"]);
            if ($from == 0) {
            } else {
            }
        } else {
            if (!(Auth::check() and Auth::user()->id == $id))
                return response()->json(['status' => 300, 'message' => "Utilisateur non autorisé"]);
        }
    }
    public function getUserMonthlyCash($id, $from, $to)
    {
        $totalCash = 0;
        if ($id == 0) {
            if (!(Auth::check()))
                return response()->json(['status' => 300, 'message' => "Utilisateur non autorisé"]);
            if ($from == 0) {
            } else {
            }
        } else {
            if (!(Auth::check() and Auth::user()->id == $id))
                return response()->json(['status' => 300, 'message' => "Utilisateur non autorisé"]);
        }
    }
}
